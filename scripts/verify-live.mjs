// Read-only check of a deployed site against the built output in dist.
// It sends GET requests only and changes nothing. It is not part of
// release:verify. Run it by hand after a deploy:
//   npm run verify:live
//   npm run verify:live -- https://example.org
// For a local server (localhost, 127.0.0.1) it compares status and bytes only,
// because the header, redirect and not-found rules belong to the host. Add
// --full to check those rules on a local server that follows the host rules.
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';

const dist = join(process.cwd(), 'dist');
const args = process.argv.slice(2);
const full = args.includes('--full');
const base = new URL(
  args.find((arg) => !arg.startsWith('--')) ?? 'https://macro-evidence.com',
);
if (!['http:', 'https:'].includes(base.protocol))
  throw new Error('The base URL must use http or https.');
const isLocalHost = ['localhost', '127.0.0.1', '[::1]'].includes(base.hostname);
const local = isLocalHost && !full;
if (!isLocalHost && base.protocol !== 'https:')
  throw new Error('A remote base URL must use https.');

const ATTEMPTS = 2;
const RETRY_DELAY_MS = 2000;
const TIMEOUT_MS = 15000;
const CONCURRENCY = 6;
const NOT_FOUND_PATH = '/verify-live-not-found';

// Media types by file extension. A new extension fails the run until it is
// added here, so a change in the built output is noticed.
const mediaTypes = {
  '.html': ['text/html'],
  '.css': ['text/css'],
  '.js': ['text/javascript', 'application/javascript'],
  '.woff2': ['font/woff2'],
  '.svg': ['image/svg+xml'],
  '.png': ['image/png'],
  '.ico': ['image/x-icon', 'image/vnd.microsoft.icon'],
  '.xml': ['application/xml', 'text/xml'],
  '.txt': ['text/plain'],
  '.webmanifest': ['application/manifest+json', 'application/json'],
};

const failures = [];
const fail = (path, message) => failures.push(`FAIL ${path}: ${message}`);
const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

// Reads public/_headers as copied into dist. A rule is a path pattern line
// followed by indented "Name: value" lines. The star matches any characters.
function parseHeaderRules(text) {
  const rules = [];
  for (const line of text.replaceAll('\r\n', '\n').split('\n')) {
    if (!line.trim() || line.trim().startsWith('#')) continue;
    if (!/^\s/.test(line)) {
      if (line.includes(':'))
        throw new Error(`Unsupported path pattern in _headers: ${line}`);
      const source = line
        .trim()
        .split('*')
        .map((part) => part.replace(/[.+?^${}()|[\]\\]/g, '\\$&'))
        .join('.*');
      rules.push({ pattern: new RegExp(`^${source}$`), headers: [] });
    } else {
      const index = line.indexOf(':');
      if (index < 1 || rules.length === 0)
        throw new Error(`Unreadable line in _headers: ${line}`);
      rules[rules.length - 1].headers.push([
        line.slice(0, index).trim().toLowerCase(),
        line.slice(index + 1).trim(),
      ]);
    }
  }
  return rules;
}

// One GET request. Redirects are read, not followed. A network error or a
// timeout is tried again once.
async function get(path) {
  let lastError;
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    try {
      const response = await fetch(new URL(path, base), {
        method: 'GET',
        redirect: 'manual',
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      return {
        status: response.status,
        headers: response.headers,
        body: Buffer.from(await response.arrayBuffer()),
      };
    } catch (error) {
      lastError = error;
      if (attempt < ATTEMPTS) await sleep(RETRY_DELAY_MS);
    }
  }
  throw new Error(`request failed: ${lastError?.message ?? lastError}`);
}

async function inParallel(items, task) {
  const queue = [...items];
  const workers = Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length > 0) await task(queue.shift());
  });
  await Promise.all(workers);
}

const files = (await walk(dist))
  .map((path) => relative(dist, path).split(sep).join('/'))
  .filter((path) => path !== '_headers')
  .sort();
const rules = parseHeaderRules(await readFile(join(dist, '_headers'), 'utf8'));

// The pages and files to request. Each entry names the request path and the
// built file whose bytes the response must equal.
const targets = [];
for (const file of files) {
  if (file === '404.html') continue;
  if (extname(file) !== '.html') targets.push({ path: `/${file}`, file });
  else if (file === 'index.html') targets.push({ path: '/', file });
  else targets.push({ path: `/${file.slice(0, -'.html'.length)}`, file });
}

let headerChecks = 0;
let redirectChecks = 0;

async function checkTarget({ path, file }) {
  let response;
  try {
    response = await get(path);
  } catch (error) {
    fail(path, error.message);
    return;
  }
  if (response.status !== 200) {
    fail(path, `status ${response.status}, expected 200`);
    return;
  }
  if (sha256(response.body) !== sha256(await readFile(join(dist, file))))
    fail(path, `the bytes differ from dist/${file}`);
  if (local) return;

  const allowed = mediaTypes[extname(file)];
  const type = (response.headers.get('content-type') ?? '')
    .split(';')[0]
    .trim()
    .toLowerCase();
  if (!allowed) fail(path, `no expected media type for ${extname(file)}`);
  else if (!allowed.includes(type))
    fail(path, `Content-Type is "${type}", expected ${allowed.join(' or ')}`);
  if (response.headers.has('set-cookie')) fail(path, 'a Set-Cookie header');
  for (const rule of rules) {
    if (!rule.pattern.test(path)) continue;
    for (const [name, value] of rule.headers) {
      headerChecks += 1;
      const actual = response.headers.get(name);
      if (actual !== value)
        fail(path, `${name} is "${actual ?? 'missing'}", expected "${value}"`);
    }
  }
}

// For a page the host answers /name with the file, and sends /name.html and
// /name/ to /name (html_handling "drop-trailing-slash" in wrangler.jsonc).
async function checkRedirects(path) {
  for (const from of [`${path}.html`, `${path}/`]) {
    redirectChecks += 1;
    try {
      const response = await get(from);
      const location = response.headers.get('location');
      const expected = [path, new URL(path, base).href];
      if (response.status !== 307 || !expected.includes(location ?? ''))
        fail(
          from,
          `status ${response.status} and location "${location ?? 'none'}", expected 307 to ${path}`,
        );
    } catch (error) {
      fail(from, error.message);
    }
  }
}

async function checkNotFound() {
  try {
    const response = await get(NOT_FOUND_PATH);
    if (response.status !== 404)
      fail(NOT_FOUND_PATH, `status ${response.status}, expected 404`);
    else if (
      sha256(response.body) !== sha256(await readFile(join(dist, '404.html')))
    )
      fail(NOT_FOUND_PATH, 'the bytes differ from dist/404.html');
  } catch (error) {
    fail(NOT_FOUND_PATH, error.message);
  }
}

await inParallel(targets, checkTarget);
if (!local) {
  await inParallel(
    targets
      .filter(({ file }) => extname(file) === '.html' && file !== 'index.html')
      .map(({ path }) => path),
    checkRedirects,
  );
  await checkNotFound();
}

if (failures.length > 0) {
  console.error(failures.sort().join('\n'));
  console.error(`LIVE VERIFICATION FAILED: ${failures.length} problem(s)`);
  process.exit(1);
}
console.log(
  `LIVE VERIFICATION PASSED for ${base.origin}: ${targets.length} responses compared with dist` +
    (local
      ? ' (local server: headers, redirects and the not-found page not checked)'
      : `, ${headerChecks} header checks, ${redirectChecks} redirect checks, the not-found page`),
);
