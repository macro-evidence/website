import { readdir, readFile, stat } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';

// Checks the relative links of the repository Markdown files. A relative link
// must name a file or folder that exists, and a link to a heading must name a
// heading that exists in the target file. Documents in src/content/docs use
// website addresses, not file paths; verify-dist checks those after the build.
// Addresses with a scheme (https:, mailto:) are not checked here.

const root = process.cwd();
const skippedDirectories = new Set([
  'node_modules',
  'dist',
  '.astro',
  '.git',
  '.wrangler',
  '.vscode',
  '.idea',
]);
const publishedDocuments = join(root, 'src', 'content', 'docs');

async function markdownFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (skippedDirectories.has(entry.name)) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (path === publishedDocuments) continue;
      out.push(...(await markdownFiles(path)));
    } else if (entry.name.endsWith('.md')) out.push(path);
  }
  return out;
}

// Lines outside fenced code blocks, with inline code spans removed.
function proseLines(text) {
  let fence = null;
  const lines = [];
  for (const [index, line] of text.split(/\r?\n/).entries()) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
    if (marker) {
      if (fence === null) fence = marker[0];
      else if (marker[0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    lines.push({ number: index + 1, text: line.replace(/`[^`]*`/g, '') });
  }
  return lines;
}

// The anchor that GitHub gives a heading: lowercase, markup removed, only
// letters, numbers, spaces, hyphens and underscores kept, spaces to hyphens.
function slug(heading) {
  return heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*`]/g, '')
    .trim()
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc} -]/gu, '')
    .replace(/ /g, '-');
}

const anchorCache = new Map();
async function anchorsOf(path) {
  if (anchorCache.has(path)) return anchorCache.get(path);
  const seen = new Map();
  const anchors = new Set();
  let fence = null;
  for (const line of (await readFile(path, 'utf8')).split(/\r?\n/)) {
    const marker = line.match(/^ {0,3}(`{3,}|~{3,})/)?.[1];
    if (marker) {
      if (fence === null) fence = marker[0];
      else if (marker[0] === fence) fence = null;
      continue;
    }
    if (fence !== null) continue;
    const heading = line.match(/^ {0,3}#{1,6}[ \t]+(.*?)(?:[ \t]+#+)?[ \t]*$/);
    if (!heading) continue;
    const base = slug(heading[1]);
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    anchors.add(count === 0 ? base : `${base}-${count}`);
  }
  anchorCache.set(path, anchors);
  return anchors;
}

async function exists(path) {
  try {
    await stat(path);
    return true;
  } catch {
    return false;
  }
}

const inlineLink = /\]\(\s*<?([^)\s>]*)>?(?:\s+(?:"[^"]*"|'[^']*'))?\s*\)/g;
const referenceDefinition = /^ {0,3}\[[^\]]+\]:\s*<?(\S+?)>?(?:\s+.*)?$/;
const hasScheme = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
const imageTag = /<(?:img|source)\b[^>]*>/gi;
const imageAttribute = /(?<![\w-])(src|srcset)\s*=\s*(?:"([^"]*)"|'([^']*)')/gi;

// The paths in the src and srcset attributes of the img and source elements
// on one line. The README uses these elements to show the lockup, and the
// attributes of one element must be on one line. A srcset holds addresses
// with optional descriptors, separated by commas.
function imageTargets(line) {
  const targets = [];
  for (const [tag] of line.matchAll(imageTag)) {
    for (const match of tag.matchAll(imageAttribute)) {
      const value = (match[2] ?? match[3]).trim();
      if (match[1].toLowerCase() === 'src' || value === '') {
        targets.push(value);
        continue;
      }
      for (const candidate of value.split(','))
        targets.push(candidate.trim().split(/\s+/)[0]);
    }
  }
  return targets;
}

const problems = [];
let linkCount = 0;
const files = (await markdownFiles(root)).sort();
for (const file of files) {
  const label = relative(root, file).replaceAll('\\', '/');
  const text = await readFile(file, 'utf8');
  for (const { number, text: line } of proseLines(text)) {
    const targets = [...line.matchAll(inlineLink)].map((match) => match[1]);
    const definition = line.match(referenceDefinition);
    if (definition) targets.push(definition[1]);
    targets.push(...imageTargets(line));
    for (const target of targets) {
      if (hasScheme.test(target)) continue;
      linkCount += 1;
      const where = `${label}:${number} ${target}`;
      if (target === '') {
        problems.push(`${where}: the link has an empty target.`);
        continue;
      }
      if (target.startsWith('/')) {
        problems.push(
          `${where}: the link starts with "/". Use a relative path or an https:// address.`,
        );
        continue;
      }
      const [rawPath, ...rest] = target.split('#');
      const fragment = rest.join('#');
      let decodedPath;
      try {
        decodedPath = decodeURIComponent(rawPath.split('?')[0]);
      } catch {
        problems.push(`${where}: the link is not a valid address.`);
        continue;
      }
      const targetPath =
        decodedPath === '' ? file : resolve(dirname(file), decodedPath);
      const fromRoot = relative(root, targetPath);
      if (fromRoot.startsWith('..')) {
        problems.push(`${where}: the link leaves the repository.`);
        continue;
      }
      if (!(await exists(targetPath))) {
        problems.push(`${where}: no file or folder at that path.`);
        continue;
      }
      if (fragment !== '' && targetPath.endsWith('.md')) {
        const anchors = await anchorsOf(targetPath);
        if (!anchors.has(fragment))
          problems.push(
            `${where}: no heading with the anchor #${fragment} in ${fromRoot.replaceAll('\\', '/')}.`,
          );
      }
    }
  }
}

if (problems.length > 0) {
  throw new Error(`Broken relative links:\n${problems.join('\n')}`);
}
console.log(
  `Relative links verified: ${linkCount} links in ${files.length} Markdown files.`,
);
