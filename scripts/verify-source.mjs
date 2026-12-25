import { execFileSync } from 'node:child_process';
import { readdir, readFile, stat } from 'node:fs/promises';
import { parse as parseJsonc, printParseErrorCode } from 'jsonc-parser';
import { basename, extname, join, relative } from 'node:path';

const root = process.cwd();
const src = join(root, 'src');
const publicDir = join(root, 'public');

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (
      [
        'node_modules',
        'dist',
        '.astro',
        '.git',
        '.wrangler',
        '.vscode',
        '.idea',
      ].includes(entry.name)
    )
      continue;

    if (entry.name === 'commit_message.txt') continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else out.push(path);
  }
  return out;
}

async function mustExist(path, label = relative(root, path)) {
  try {
    await stat(path);
  } catch {
    throw new Error(`Missing required repository file: ${label}`);
  }
}

const requiredFiles = [
  'README.md',
  'BRAND_ASSETS.md',
  'CHANGELOG.md',
  'LICENSING.md',
  'NOTICE',
  'THIRD_PARTY_NOTICES.md',
  'LICENSE',
  'LICENSE-CC-BY-SA-4.0',
  'LICENSE-CC-BY-3.0',
  '.npmrc',
  '.nvmrc',
  '.github/workflows/verification.yml',
  'astro.config.mjs',
  'package.json',
  'package-lock.json',
  'eslint.config.mjs',
  'prettier.config.mjs',
  '.markdownlint.jsonc',
  'wrangler.jsonc',
  'public/_headers',
  'public/robots.txt',
  'public/llms.txt',
  'public/theme.js',
  'public/.well-known/security.txt',
  'scripts/copy-license-files.mjs',
  'scripts/verify-toolchain.mjs',
  'scripts/verify-source.mjs',
  'scripts/verify-links.mjs',
  'scripts/verify-assets.mjs',
  'scripts/verify-dist.mjs',
  'scripts/verify-live.mjs',
  'src/content.config.ts',
  'src/content/docs/governance/organization-charter.md',
  'src/content/docs/governance/decision-making.md',
  'src/content/docs/governance/documentation-standards.md',
  'src/content/docs/code-of-conduct.md',
  'src/content/docs/community-spaces.md',
  'src/content/docs/contribute/guide.md',
  'src/content/docs/legal/contributor-agreements/index.md',
  'src/content/docs/legal/contributor-agreements/icla.md',
  'src/content/docs/legal/contributor-agreements/ecla.md',
  'src/content/docs/legal/contributor-agreements/process.md',
  'src/content/docs/legal/contributor-agreements/privacy.md',
  'src/content/docs/legal/contributor-agreements/third-party-material.md',
  'src/content/docs/legal/contributor-agreements/github-enforcement.md',
  'src/content/docs/legal/contributor-agreements/provenance-and-customization.md',
  'src/components/DocumentStatus.astro',
  'src/pages/[...slug].astro',
  'scripts/markdown-plugins.mjs',
  'scripts/markdown-plugins.test.mjs',
  'src/layouts/Layout.astro',
  'src/components/Header.astro',
  'src/components/Footer.astro',
  'src/components/ThemeControl.astro',
  'src/components/PublicRecordCard.astro',
  'src/pages/governance/index.astro',
  'src/pages/governance/decisions/index.astro',
  'src/content/docs/governance/decisions/0001-evidence-paced-roadmap-and-shared-foundation-growth.md',
  'src/content/docs/governance/decisions/0002-license-governance-content-under-cc-by-sa-4-0.md',
  'src/content/docs/governance/decisions/0003-license-github-community-infrastructure-under-cc-by-sa-4-0.md',
  'src/content/docs/governance/decisions/0004-adopt-tailored-contributor-covenant-3-0.md',
  'src/content/docs/governance/decisions/0005-establish-organization-wide-contribution-governance.md',
  'src/content/docs/governance/decisions/0006-preserve-licensing-flexibility-through-contributor-agreements.md',
  'src/content/docs/governance/decisions/0007-keep-content-signals-intentionally-unspecified.md',
  'src/content/docs/governance/decisions/0008-establish-mdd-as-an-organization-level-sibling-reference-layer.md',
  'src/content/docs/governance/decisions/0009-adopt-a-harmony-based-contributor-rights-system.md',
  'src/content/docs/governance/decisions/0010-preserve-cc-by-sa-default-with-explicit-legal-form-exceptions.md',
  'src/content/docs/governance/decisions/0011-use-mixed-licensing-for-github-community-content-and-executable-automation.md',
  'src/content/docs/governance/decisions/0012-define-github-contributor-rights-enforcement-architecture.md',
  'src/content/docs/governance/decisions/0013-consolidate-governance-publication-into-the-website-repository.md',
  'src/content/docs/governance/decisions/0014-author-normative-documents-as-markdown-in-the-website-repository.md',
  'src/content/docs/governance/decisions/0015-publish-the-code-of-conduct-in-full-only-on-the-website.md',
  'src/pages/security.astro',
  'src/pages/licensing.astro',
  'src/styles/global.css',
  'src/styles/fonts.css',
  'decisions/README.md',
  'guides/README.md',
  'guides/website-development.md',
  'guides/authoring-documents.md',
  'guides/release-and-deployment.md',
];
for (const path of requiredFiles) await mustExist(join(root, path), path);

// NOTICE names the project and the holder in two lines. The first line is the
// project name. The second line is "Copyright", the year and the holder.
const noticeLines = (await readFile(join(root, 'NOTICE'), 'utf8'))
  .split(/\r?\n/)
  .filter((line, index, all) => index < all.length - 1 || line !== '');
if (
  noticeLines.length !== 2 ||
  noticeLines[0] !== 'Macro Evidence Website' ||
  !/^Copyright \d{4} Macro Evidence$/.test(noticeLines[1])
)
  throw new Error(
    'NOTICE must hold two lines: "Macro Evidence Website" and "Copyright <year> Macro Evidence".',
  );

const repoFiles = await walk(root);
const sourceFiles = repoFiles.filter(
  (path) => path.startsWith(`${src}/`) || path.startsWith(`${src}\\`),
);
const sourceTexts = await Promise.all(
  sourceFiles
    .filter((path) =>
      ['.astro', '.css', '.ts', '.js', '.mjs'].includes(
        extname(path).toLowerCase(),
      ),
    )
    .map(async (path) => ({ path, text: await readFile(path, 'utf8') })),
);
const sourceText = sourceTexts
  .map(({ path, text }) => `${relative(root, path)}\n${text}`)
  .join('\n');

const forbiddenSource = [
  ['form markup', /<form\b/i],
  ['iframe/embed', /<(iframe|embed)\b/i],
  ['inline style attribute', /\sstyle=["']/i],
  ['service worker', /serviceWorker|service-worker|navigator\.serviceWorker/i],
  [
    'remote font origin',
    /fonts\.googleapis\.com|fonts\.gstatic\.com|rsms\.me\/inter\/inter\.css|cdn\.jsdelivr\.net\/fontsource/i,
  ],
  [
    'known browser analytics beacon',
    /cloudflareinsights|beacon\.min\.js|google-analytics|googletagmanager|plausible|segment\.com/i,
  ],
  ['new-window default', /target=["']_blank["']/i],
  ['insecure external link', /href=["']http:\/\//i],
];
for (const [label, pattern] of forbiddenSource) {
  if (pattern.test(sourceText))
    throw new Error(`Forbidden source pattern found: ${label}`);
}

// Governance, policy and legal documents are canonical on the website
// (Governance decision 0013). Records that another repository owns stay there.
// GitHub-destination disclosure is a visitor-facing editorial/interface
// requirement; verification does not encode ordinary link-label wording as
// repository policy.

// Persistent browser state is intentionally limited to the first-party theme helper.
for (const { path, text } of sourceTexts) {
  if (relative(root, path).replaceAll('\\', '/') === 'public/theme.js')
    continue;
  if (/\blocalStorage\b|\bsessionStorage\b|document\.cookie/i.test(text)) {
    throw new Error(
      `Unexpected browser persistence API in ${relative(root, path)}`,
    );
  }
}

const themeJs = await readFile(join(publicDir, 'theme.js'), 'utf8');
for (const forbidden of [
  ['network fetch', /\bfetch\s*\(/],
  ['XHR', /XMLHttpRequest/],
  ['sendBeacon', /sendBeacon/],
  ['cookie', /document\.cookie/],
  ['session storage', /sessionStorage/],
]) {
  if (forbidden[1].test(themeJs))
    throw new Error(`Theme helper must not use ${forbidden[0]}.`);
}
if (!themeJs.includes("const key = 'macro-evidence-theme'"))
  throw new Error('Theme helper preference key changed unexpectedly.');
if (
  !themeJs.includes('localStorage.getItem(key)') ||
  !themeJs.includes('localStorage.setItem(key, preference)')
) {
  throw new Error(
    'Theme helper must use only the documented first-party preference key.',
  );
}

const layout = await readFile(join(src, 'layouts', 'Layout.astro'), 'utf8');
if (!layout.includes('<script is:inline src="/theme.js"></script>'))
  throw new Error(
    'Layout must load the first-party theme helper from /theme.js.',
  );
if (/src=["']https?:\/\//i.test(layout))
  throw new Error(
    'Layout must not load third-party scripts or assets directly.',
  );
if (
  !layout.includes(
    "import interVariable from '@fontsource-variable/inter/files/inter-latin-opsz-normal.woff2?url';",
  )
) {
  throw new Error(
    'Layout must import the exact-pinned Inter variable font asset for preload.',
  );
}
const fontPreloadTag = layout.match(
  /<link\b[^>]*href=\{interVariable\}[^>]*>/i,
)?.[0];
if (
  !fontPreloadTag ||
  !/\brel="preload"/i.test(fontPreloadTag) ||
  !/\bas="font"/i.test(fontPreloadTag) ||
  !/\btype="font\/woff2"/i.test(fontPreloadTag) ||
  !/\bcrossorigin="anonymous"/i.test(fontPreloadTag)
) {
  throw new Error('Layout must preload the first-party Inter webfont.');
}
if (!layout.includes('itemtype="https://schema.org/WebSite"'))
  throw new Error(
    'Homepage WebSite structured-data implementation is missing.',
  );
if (!layout.includes('<link rel="describedby" href="/llms.txt" />'))
  throw new Error(
    'Layout must advertise the first-party /llms.txt discovery index.',
  );
for (const required of [
  'itemid="https://macro-evidence.com/#website"',
  '<link itemprop="url" href="https://macro-evidence.com/" />',
  '<meta itemprop="name" content="Macro Evidence" />',
]) {
  if (!layout.includes(required))
    throw new Error(
      `Homepage WebSite microdata constraint missing: ${required}`,
    );
}
const footer = await readFile(join(src, 'components', 'Footer.astro'), 'utf8');
if (!footer.includes('itemtype="https://schema.org/Organization"'))
  throw new Error(
    'Organization structured-data implementation is missing from the footer.',
  );
for (const required of [
  'itemid="https://macro-evidence.com/#organization"',
  '<meta itemprop="name" content="Macro Evidence" />',
  'content="Macro Evidence is a software organization building open macroeconomic data infrastructure."',
  '<link itemprop="url" href="https://macro-evidence.com/" />',
  'href="https://macro-evidence.com/web-app-icon-512x512.png"',
  'href="https://github.com/macro-evidence"',
  'href="https://www.linkedin.com/company/macro-evidence"',
  'href="https://www.youtube.com/@macro-evidence"',
  'href="https://bsky.app/profile/macro-evidence.com"',
  'href="https://www.crunchbase.com/organization/macro-evidence"',
]) {
  if (!footer.includes(required))
    throw new Error(`Organization microdata constraint missing: ${required}`);
}
if (!footer.includes("href: '/licensing'"))
  throw new Error('Footer must expose the first-party /licensing route.');
for (const required of [
  'const firstPublicationYear = 2026;',
  'new Date().getUTCFullYear()',
  '`${firstPublicationYear}–${buildYear}`',
]) {
  if (!footer.includes(required))
    throw new Error(`Footer copyright-year constraint missing: ${required}`);
}
if (!footer.includes('pathname === href || pathname.startsWith(`${href}/`)')) {
  throw new Error(
    'Footer current-route behavior must include nested first-party routes.',
  );
}
const header = await readFile(join(src, 'components', 'Header.astro'), 'utf8');
if (!header.includes('pathname === href || pathname.startsWith(`${href}/`)')) {
  throw new Error(
    'Header current-route behavior must include nested first-party routes.',
  );
}
const recordCard = await readFile(
  join(src, 'components', 'PublicRecordCard.astro'),
  'utf8',
);
if (/<a\s+class="record-card"/i.test(recordCard))
  throw new Error('PublicRecordCard must not wrap the full card in one link.');
if (
  !recordCard.includes('<article class="record-card">') ||
  !recordCard.includes('<a class="record-link" href={href}>')
) {
  throw new Error(
    'PublicRecordCard must expose one explicit record link inside a non-link card container.',
  );
}
if (/application\/ld\+json/i.test(layout))
  throw new Error(
    'Inline JSON-LD must not bypass the strict CSP; use CSP-compatible microdata.',
  );

const css = sourceTexts
  .filter(({ path }) => extname(path).toLowerCase() === '.css')
  .map(({ text }) => text)
  .join('\n');
for (const token of ['#245b8a', '#050816', '#f8fafc', '#ffffff']) {
  if (!css.toLowerCase().includes(token))
    throw new Error(`Required organization palette token missing: ${token}`);
}
for (const required of [
  '@media (prefers-reduced-motion: reduce)',
  '@media print',
]) {
  if (!css.includes(required))
    throw new Error(
      `Required accessibility/resilience CSS missing: ${required}`,
    );
}
for (const [label, pattern] of [
  ['Inter font family', /font-family:\s*['"]Inter Variable['"]/],
  ['font display', /font-display:\s*swap\b/],
  ['variable font weight range', /font-weight:\s*100\s+900\b/],
  [
    'Inter font asset path',
    /@fontsource-variable\/inter\/files\/inter-latin-opsz-normal\.woff2/,
  ],
  ['optical sizing', /font-optical-sizing:\s*auto\b/],
  ['Latin unicode range', /unicode-range:[^}]*U\+0000-00FF/i],
]) {
  if (!pattern.test(css))
    throw new Error(
      `Required first-party Inter font constraint missing: ${label}`,
    );
}
if (/url\(\s*["']?https?:\/\//i.test(css))
  throw new Error('Stylesheets must not load remote font or asset origins.');

const licenseCopyScript = await readFile(
  join(root, 'scripts', 'copy-license-files.mjs'),
  'utf8',
);
for (const required of [
  "join(root, 'LICENSE')",
  "join(root, 'LICENSE-CC-BY-SA-4.0')",
  "join(root, 'LICENSE-CC-BY-3.0')",
  "distLicenses, 'apache-2.0.txt'",
  "distLicenses, 'cc-by-sa-4.0.txt'",
  "distLicenses, 'cc-by-3.0.txt'",
  'Attribution 3.0 Unported',
  "node_modules', '@fontsource-variable', 'inter'",
  "join(packageRoot, 'package.json')",
  "join(packageRoot, 'metadata.json')",
  "join(packageRoot, 'LICENSE')",
  "distLicenses, 'inter-OFL-1.1.txt'",
  "distLicenses, 'inter-NOTICE.txt'",
  "packageManifest.name !== '@fontsource-variable/inter'",
  "packageManifest.version !== '5.3.2'",
  "packageManifest.license !== 'OFL-1.1'",
  "metadata?.license?.type !== 'OFL-1.1'",
  'metadata?.license?.attribution',
  'Copyright 2016 The Inter Project Authors (https://github.com/rsms/inter)',
  'SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007',
]) {
  if (!licenseCopyScript.includes(required))
    throw new Error(`License copy constraint missing: ${required}`);
}

const packageJson = JSON.parse(
  await readFile(join(root, 'package.json'), 'utf8'),
);
if (packageJson.license !== 'Apache-2.0')
  throw new Error(
    'package.json must identify the website software package as Apache-2.0.',
  );
const packageLock = JSON.parse(
  await readFile(join(root, 'package-lock.json'), 'utf8'),
);
const lockRoot = packageLock.packages?.[''];
if (!lockRoot)
  throw new Error('package-lock.json is missing the root package record.');
for (const field of ['name', 'version', 'license']) {
  if (lockRoot[field] !== packageJson[field])
    throw new Error(`package-lock root ${field} must match package.json.`);
}
const nodeBaseline = (await readFile(join(root, '.nvmrc'), 'utf8')).trim();
if (!/^\d+\.\d+\.\d+$/.test(nodeBaseline))
  throw new Error('.nvmrc must contain an exact Node.js version pin.');
const npmBaseline = /^npm@(\d+\.\d+\.\d+)$/.exec(
  packageJson.packageManager ?? '',
)?.[1];
if (!npmBaseline) throw new Error('packageManager must pin npm as npm@x.y.z.');
if (
  packageJson.engines?.node !== nodeBaseline ||
  packageJson.engines?.npm !== npmBaseline
)
  throw new Error(
    'package.json engines must match .nvmrc and the packageManager field.',
  );
for (const dependencyGroup of ['dependencies', 'devDependencies']) {
  for (const [name, version] of Object.entries(
    packageJson[dependencyGroup] ?? {},
  )) {
    if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version))
      throw new Error(
        `Direct dependency must be exactly pinned: ${name}@${version}`,
      );
  }
}
if (packageJson.dependencies?.['@fontsource-variable/inter'] !== '5.3.2') {
  throw new Error(
    'Inter build dependency must remain exactly pinned to @fontsource-variable/inter@5.3.2.',
  );
}
if (packageJson.devDependencies?.['markdownlint-cli'] !== '0.50.1')
  throw new Error(
    'Markdown lint dependency must remain exactly pinned to markdownlint-cli@0.50.1.',
  );
// astro reaches css-what through svgo and css-select, which declare css-what
// ^7.0.0. Advisories GHSA-4x64-245j-54h4, GHSA-2xp8-p559-r942, and
// GHSA-9j36-46c5-8qff affect css-what 2.0.0 up to 8.0.0. A top-level override
// is required because an override scoped to astro or svgo leaves the copy
// that css-select uses unpatched. Remove it when astro resolves css-what 8.1.0
// or later without it.
if (packageJson.overrides?.['css-what'] !== '8.1.0')
  throw new Error(
    'The reviewed css-what security override must remain pinned to 8.1.0.',
  );
// svgo declares css-select ^6.0.0, which depends on domutils 3. domutils up to
// 4.0.2 is affected by GHSA-42h4-gpjh-8xhf and related advisories, so only
// css-select 7.0.0 or later leaves the affected range. Remove the override when
// svgo depends on css-select 7.0.0 or later without it.
if (packageJson.overrides?.['css-select'] !== '7.0.0')
  throw new Error(
    'The reviewed css-select security override must remain pinned to 7.0.0.',
  );
// markdownlint-cli reaches katex through micromark-extension-math, which
// declares katex ^0.16.0. Advisory GHSA-238p-pmpm-9mq7 affects katex 0.11.0
// up to 0.18.1, so the override is the only way out of the affected range.
// Remove it when a markdownlint-cli release resolves katex 0.18.2 or later
// without it.
const expectedMarkdownlintOverrides = {
  katex: '0.19.0',
};
if (
  JSON.stringify(packageJson.overrides?.['markdownlint-cli'] ?? {}) !==
  JSON.stringify(expectedMarkdownlintOverrides)
)
  throw new Error(
    'The reviewed markdownlint-cli security override must remain pinned to katex 0.19.0 and be the only override.',
  );

const markdownlintText = await readFile(
  join(root, '.markdownlint.jsonc'),
  'utf8',
);
const markdownlintParseErrors = [];
const markdownlintConfig = parseJsonc(
  markdownlintText,
  markdownlintParseErrors,
  {
    allowTrailingComma: true,
  },
);
if (markdownlintParseErrors.length > 0)
  throw new Error('.markdownlint.jsonc contains invalid JSONC.');
if (markdownlintConfig?.default !== true || markdownlintConfig?.MD013 !== false)
  throw new Error(
    'Markdown lint baseline must enable default rules while disabling MD013 line-length enforcement.',
  );
const gitignoreLines = (await readFile(join(root, '.gitignore'), 'utf8'))
  .split(/\r?\n/)
  .map((line) => line.trim());
for (const entry of ['node_modules/', 'dist/', '.astro/'])
  if (!gitignoreLines.includes(entry))
    throw new Error(
      `Markdown lint relies on the repository .gitignore entry ${entry}.`,
    );

const prettierConfig = await readFile(
  join(root, 'prettier.config.mjs'),
  'utf8',
);
if (
  !prettierConfig.includes("files: '**/*.jsonc'") ||
  !prettierConfig.includes("trailingComma: 'none'")
)
  throw new Error(
    'Prettier must keep repository JSONC files warning-free by disabling trailing commas for JSONC.',
  );
for (const [name, expected] of Object.entries({
  test: 'node --test "scripts/*.test.mjs"',
  'verify:toolchain': 'node scripts/verify-toolchain.mjs',
  'verify:source': 'node scripts/verify-source.mjs',
  'verify:links': 'node scripts/verify-links.mjs',
  'verify:assets': 'node scripts/verify-assets.mjs',
  'verify:dist': 'node scripts/verify-dist.mjs',
  'verify:live': 'node scripts/verify-live.mjs',
  'copy:licenses': 'node scripts/copy-license-files.mjs',
  format:
    'prettier --write src/**/*.{astro,css,ts,js} public/**/*.js scripts/**/*.mjs *.{mjs,json,jsonc} .github/**/*.{yml,yaml}',
  'format:check':
    'prettier --check src/**/*.{astro,css,ts,js} public/**/*.js scripts/**/*.mjs *.{mjs,json,jsonc} .github/**/*.{yml,yaml}',
  'lint:code':
    'eslint "src/**/*.astro" "public/**/*.js" "scripts/**/*.mjs" "*.mjs"',
  'lint:markdown': 'markdownlint "**/*.md" --ignore-path .gitignore',
  lint: 'npm run lint:code && npm run lint:markdown',
  build:
    'npm run format:check && npm run lint && npm run verify:source && npm run verify:links && npm run verify:assets && npm test && astro check && astro build && npm run copy:licenses && npm run verify:dist',
  'release:verify': 'npm run build && npm audit --audit-level=moderate',
})) {
  if (packageJson.scripts?.[name] !== expected)
    throw new Error(`Package script ${name} is missing or drifted.`);
}
for (const mirrorScript of [
  'verify:canonical-records',
  'check:canonical-records',
  'sync:canonical-records',
]) {
  if (mirrorScript in (packageJson.scripts ?? {})) {
    throw new Error(
      `Canonical-record mirror package script is not permitted: ${mirrorScript}`,
    );
  }
}
const interLock =
  packageLock.packages?.['node_modules/@fontsource-variable/inter'];
if (
  !interLock ||
  interLock.version !== '5.3.2' ||
  interLock.resolved !==
    'https://registry.npmjs.org/@fontsource-variable/inter/-/inter-5.3.2.tgz' ||
  interLock.integrity !==
    'sha512-uCZvVMkXSHx/ZIfx4ahVFFH1iyI+Lm2utPI5X12NXXfoAjWBm50tC6N9clm5vBrAl0Fm0sa5Vrnr1qYGcEs67A==' ||
  interLock.license !== 'OFL-1.1'
) {
  throw new Error('Inter dependency lock/provenance constraint drifted.');
}
const fontsourcePackages = Object.keys(packageLock.packages ?? {}).filter(
  (path) => path.startsWith('node_modules/@fontsource'),
);
if (
  JSON.stringify(fontsourcePackages) !==
  JSON.stringify(['node_modules/@fontsource-variable/inter'])
) {
  throw new Error(
    `Unexpected Fontsource package inventory: ${fontsourcePackages.join(', ')}`,
  );
}
if (
  JSON.stringify(packageJson.allowScripts ?? {}) !==
  JSON.stringify({ 'esbuild@0.28.1': true })
) {
  throw new Error('npm lifecycle-script allowlist drifted.');
}

const npmrc = await readFile(join(root, '.npmrc'), 'utf8');
for (const required of [
  'strict-allow-scripts=true',
  'engine-strict=true',
  'audit=true',
]) {
  if (!npmrc.includes(required))
    throw new Error(`npm safety constraint missing: ${required}`);
}

const astroConfig = await readFile(join(root, 'astro.config.mjs'), 'utf8');
for (const required of [
  "site: 'https://macro-evidence.com'",
  "output: 'static'",
  "trailingSlash: 'never'",
  "inlineStylesheets: 'never'",
  'sitemap()',
  'syntaxHighlight: false',
  'smartPunctuation: false',
]) {
  if (!astroConfig.includes(required))
    throw new Error(`Astro release constraint missing: ${required}`);
}

const headers = await readFile(join(publicDir, '_headers'), 'utf8');
for (const required of [
  'Content-Security-Policy:',
  "default-src 'self'",
  "script-src 'self'",
  "script-src-attr 'none'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "connect-src 'none'",
  "form-action 'none'",
  "frame-ancestors 'none'",
  "object-src 'none'",
  'Referrer-Policy: strict-origin-when-cross-origin',
  'X-Content-Type-Options: nosniff',
  'X-Frame-Options: DENY',
  'Strict-Transport-Security: max-age=31536000',
  'Permissions-Policy:',
]) {
  if (!headers.includes(required))
    throw new Error(`Security header constraint missing: ${required}`);
}
if (/unsafe-inline|unsafe-eval/i.test(headers))
  throw new Error('CSP must not enable unsafe inline/eval execution.');
if (/font-src[^;]*https?:/i.test(headers))
  throw new Error('CSP must not allow remote font origins.');
if (/Content-Signal|ai-train|ai-input/i.test(headers))
  throw new Error(
    "AI-use response policy is outside the website repository's current rights model.",
  );
if (/includeSubDomains|preload/i.test(headers))
  throw new Error('HSTS must not silently bind unrelated/future subdomains.');

const robots = await readFile(join(publicDir, 'robots.txt'), 'utf8');
const expectedRobots =
  'User-agent: *\nAllow: /\n\nSitemap: https://macro-evidence.com/sitemap-index.xml';
if (robots.replaceAll('\r\n', '\n').trim() !== expectedRobots)
  throw new Error(
    'robots.txt must retain the deliberate allow-all crawl contract plus canonical sitemap discovery.',
  );
if (/Content-Signal|ai-train|ai-input/i.test(robots))
  throw new Error(
    "AI-use policy is outside the website repository's current robots.txt contract.",
  );

const llms = await readFile(join(publicDir, 'llms.txt'), 'utf8');
for (const required of [
  '# Macro Evidence',
  '> Macro Evidence is a software organization building open macroeconomic data infrastructure.',
  'Canonical website: https://macro-evidence.com/',
  'https://macro-evidence.com/governance/organization-charter',
  'https://macro-evidence.com/governance/decision-making',
  'https://macro-evidence.com/governance/documentation-standards',
  'https://macro-evidence.com/governance/decisions',
  'https://macro-evidence.com/contribute',
  'https://macro-evidence.com/trademarks',
  'https://macro-evidence.com/security',
  'https://github.com/macro-evidence/macro-data-observatory',
  'https://github.com/macro-evidence',
  'https://www.linkedin.com/company/macro-evidence',
  'https://www.youtube.com/@macro-evidence',
  'https://bsky.app/profile/macro-evidence.com',
]) {
  if (!llms.includes(required))
    throw new Error(
      `llms.txt missing required first-party/canonical reference: ${required}`,
    );
}
if (!/under active development/i.test(llms))
  throw new Error(
    'llms.txt must preserve the current MDO development-state qualifier.',
  );

// Normative documents are Markdown files in src/content/docs (Governance
// decision 0014). Each document states its kind in frontmatter. A document has
// one form: no Astro page exists at the address of a document. A versioned
// policy states its version, status and date in frontmatter, and they must
// match the first changelog entry.
const docKinds = {
  'governance/organization-charter': 'policy',
  'governance/decision-making': 'policy',
  'governance/documentation-standards': 'policy',
  'code-of-conduct': 'plain',
  'community-spaces': 'plain',
  contribute: 'policy',
  'contribute/guide': 'plain',
  trademarks: 'policy',
  'legal/contributor-agreements/index': 'plain',
  'legal/contributor-agreements/icla': 'policy',
  'legal/contributor-agreements/ecla': 'policy',
  'legal/contributor-agreements/process': 'policy',
  'legal/contributor-agreements/privacy': 'policy',
  'legal/contributor-agreements/third-party-material': 'policy',
  'legal/contributor-agreements/github-enforcement': 'policy',
  'legal/contributor-agreements/provenance-and-customization': 'policy',
};
const exists = async (path) => {
  try {
    await stat(join(root, path));
    return true;
  } catch {
    return false;
  }
};
const decisions = [];
for (const path of repoFiles) {
  const rel = relative(root, path).replaceAll('\\', '/');
  if (!rel.startsWith('src/content/docs/') || !rel.endsWith('.md')) continue;
  const id = rel.slice('src/content/docs/'.length, -'.md'.length);
  if (await exists(`src/pages/${id}.astro`))
    throw new Error(
      `${id} must exist as exactly one of an Astro page or a Markdown document.`,
    );
  const markdown = (await readFile(path, 'utf8')).replaceAll('\r\n', '\n');
  const frontmatter = markdown.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? '';
  const field = (name) =>
    frontmatter.match(new RegExp(`^${name}: (.+)$`, 'm'))?.[1]?.trim();
  const kind = field('kind');
  if (!['policy', 'plain', 'decision'].includes(kind))
    throw new Error(`${rel} frontmatter must state a known kind.`);
  if (id in docKinds && docKinds[id] !== kind)
    throw new Error(`${rel} must have the kind ${docKinds[id]}.`);
  if (kind === 'decision') {
    decisions.push({ id, markdown, frontmatter, field });
    continue;
  }
  if (kind !== 'policy') continue;
  const version = field('version');
  const date = field('updated');
  if (!version || !date || field('status') !== 'Active')
    throw new Error(
      `${rel} frontmatter must state an Active status, a version and a date.`,
    );
  const firstEntry = markdown.match(
    /\n## Changelog\n+### (\d+\.\d+\.\d+) \((\d{4}-\d{2}-\d{2})\)\n/,
  );
  if (!firstEntry)
    throw new Error(
      `${id} must end with a changelog that starts with a dated version.`,
    );
  if (version !== firstEntry[1] || date !== firstEntry[2])
    throw new Error(
      `${id} status (${version}, ${date}) and first changelog entry (${firstEntry[1]}, ${firstEntry[2]}) disagree.`,
    );
}
// Governance decisions: the lifecycle rules of Documentation Standards §5.2.
// The schema checks the combination of fields. This check reads the files:
// the numbers have no gap, each link names an existing later decision, a note
// follows the lifecycle lines, and the index lists every decision.
const linksOf = (frontmatter, key) => {
  const block =
    frontmatter.match(new RegExp(`^${key}:\\n((?: {2}.*\\n?)+)`, 'm'))?.[1] ??
    '';
  return [...block.matchAll(/- text: "([^"]*)"\n {4}href: "([^"]*)"/g)].map(
    (m) => ({
      text: m[1],
      href: m[2],
    }),
  );
};
const decisionIds = decisions.map((d) => d.id).sort();
const numberOf = (id) => Number(id.split('/').pop().slice(0, 4));
const decisionsIndex = await readFile(
  join(root, 'src/pages/governance/decisions/index.astro'),
  'utf8',
);
decisionIds.forEach((id, i) => {
  if (!/^governance\/decisions\/\d{4}-[a-z0-9-]+$/.test(id))
    throw new Error(`${id} is not a decision file name.`);
  if (numberOf(id) !== i + 1)
    throw new Error(
      `${id} breaks the decision numbers: expected ${String(i + 1).padStart(4, '0')}.`,
    );
  if (!decisionsIndex.includes(`href="/${id}"`))
    throw new Error(`The decisions index does not list ${id}.`);
});
for (const { id, markdown, frontmatter, field } of decisions) {
  const body = markdown.replace(/^---\n[\s\S]*?\n---\n+/, '');
  const notes = body.split('\n').filter((line) => line.startsWith('> [!NOTE]'));
  const supersededBy = linksOf(frontmatter, 'supersededBy');
  const inPart = linksOf(frontmatter, 'supersededInPartBy');
  if (notes.length > 1)
    throw new Error(`${id} carries more than one note block.`);
  if (notes.length === 1) {
    if (field('status') !== 'Accepted')
      throw new Error(`${id} carries a note block and is not Accepted.`);
    if (!body.startsWith('> [!NOTE]'))
      throw new Error(
        `${id} must place its note block directly after the lifecycle lines.`,
      );
  }
  if (inPart.length) {
    const note = body.split(/\n\n/)[0];
    if (notes.length !== 1)
      throw new Error(
        `${id} is superseded in part and must carry one note block.`,
      );
    for (const link of inPart)
      if (!note.includes(`](https://macro-evidence.com${link.href})`))
        throw new Error(`The note of ${id} must link to ${link.href}.`);
  }
  for (const link of [...supersededBy, ...inPart]) {
    const target = link.href.slice(1);
    if (!decisionIds.includes(target))
      throw new Error(`${id} links to ${link.href}, which is not a decision.`);
    if (numberOf(target) <= numberOf(id))
      throw new Error(
        `${id} is superseded by an earlier decision: ${link.href}.`,
      );
  }
}
// The contributor agreements index lists every document of its section.
const agreementsIndex = await readFile(
  join(root, 'src/content/docs/legal/contributor-agreements/index.md'),
  'utf8',
);
for (const id of Object.keys(docKinds)) {
  const section = 'legal/contributor-agreements/';
  if (!id.startsWith(section) || id === `${section}index`) continue;
  if (!agreementsIndex.includes(`](https://macro-evidence.com/${id})`))
    throw new Error(`The contributor agreements index does not list ${id}.`);
}
for (const id of Object.keys(docKinds))
  await mustExist(
    join(root, `src/content/docs/${id}.md`),
    `src/content/docs/${id}.md`,
  );

// Markdown documents: no import or export lines and none of the forbidden
// patterns below outside fenced code blocks, and the Markdown processor keeps
// the settings that leave the text exact. A document that must show a pattern
// literally puts it in a fenced code block.
const forbiddenInDocuments = [
  [/http:\/\//i, 'an insecure http:// address; use https://'],
  [
    /\]\(\s*(?:javascript|vbscript|data):|<(?:javascript|vbscript|data):/i,
    'a link with a script or data scheme',
  ],
  [/\]\(\s*#?\s*\)/, 'a link with an empty target'],
];
// A published document links a page of this site by its full address, so that
// the link also works where the source is read. These patterns apply to the
// documents only; the README and the guides use relative file paths.
const rootRelativeLinks = [/\]\(\s*<?\//, /^ {0,3}\[[^\]]+\]:\s*<?\//];
for (const path of repoFiles) {
  const rel = relative(root, path).replaceAll('\\', '/');
  if (!rel.startsWith('src/content/docs/') || !rel.endsWith('.md')) continue;
  let inFence = false;
  const lines = (await readFile(path, 'utf8')).split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    if (/^(import|export)\s/.test(line))
      throw new Error(`${rel} must not contain import or export lines.`);
    for (const [pattern, description] of forbiddenInDocuments)
      if (pattern.test(line))
        throw new Error(`${rel}:${index + 1} contains ${description}.`);
    if (rootRelativeLinks.some((pattern) => pattern.test(line)))
      throw new Error(
        `${rel}:${index + 1} contains a link that starts with "/". Use the full https://macro-evidence.com/ address.`,
      );
  }
}
for (const name of ['@astrojs/markdown-satteri', 'satteri'])
  if (!packageJson.dependencies?.[name])
    throw new Error(`${name} must be a pinned direct dependency.`);

const securityTxt = await readFile(
  join(publicDir, '.well-known', 'security.txt'),
  'utf8',
);
for (const required of [
  'Contact: mailto:security@macro-evidence.com',
  'Canonical: https://macro-evidence.com/.well-known/security.txt',
  'Policy: https://macro-evidence.com/security',
]) {
  if (!securityTxt.includes(required))
    throw new Error(`security.txt missing required field: ${required}`);
}
const securityExpires = securityTxt.match(/^Expires:\s*(\S+)$/im)?.[1];
if (!securityExpires || !Number.isFinite(Date.parse(securityExpires)))
  throw new Error('security.txt must contain a valid Expires field.');
const securityExpiryMs = Date.parse(securityExpires);
if (securityExpiryMs <= Date.now())
  throw new Error(`security.txt expired at ${securityExpires}.`);
if (securityExpiryMs - Date.now() > 366 * 24 * 60 * 60 * 1000)
  throw new Error(
    'security.txt Expires must remain within one year of verification.',
  );

const wranglerText = await readFile(join(root, 'wrangler.jsonc'), 'utf8');
const wranglerParseErrors = [];
const wrangler = parseJsonc(wranglerText, wranglerParseErrors, {
  allowTrailingComma: true,
  disallowComments: false,
});
if (wranglerParseErrors.length > 0) {
  const details = wranglerParseErrors
    .map(
      ({ error, offset }) =>
        `${printParseErrorCode(error)} at character ${offset}`,
    )
    .join(', ');
  throw new Error(`wrangler.jsonc contains invalid JSONC: ${details}`);
}
if (wrangler.workers_dev !== false || wrangler.preview_urls !== false)
  throw new Error('Workers.dev and Preview URLs must stay disabled.');
if (
  wrangler.assets?.directory !== './dist' ||
  wrangler.assets?.not_found_handling !== '404-page' ||
  wrangler.assets?.html_handling !== 'drop-trailing-slash'
) {
  throw new Error('Cloudflare static-assets routing configuration drifted.');
}
if ('main' in wrangler)
  throw new Error(
    'Static website must not introduce a Worker application script without explicit review.',
  );

const workflowDir = join(root, '.github', 'workflows');
for (const workflowPath of await walk(workflowDir)) {
  const text = await readFile(workflowPath, 'utf8');
  if (/permissions:\s*write-all/i.test(text) || /contents:\s*write/i.test(text))
    throw new Error(
      `Verification workflow must remain read-only: ${relative(root, workflowPath)}`,
    );
  if (/wrangler\s+deploy|cloudflare\/wrangler-action/i.test(text))
    throw new Error(
      `Verification workflow must not deploy: ${relative(root, workflowPath)}`,
    );
  for (const match of text.matchAll(/uses:\s*([^\s#]+)(?:\s*#.*)?$/gm)) {
    const ref = match[1].split('@')[1];
    if (!ref || !/^[a-f0-9]{40}$/i.test(ref))
      throw new Error(
        `GitHub Action must be pinned to a full commit SHA: ${match[1]}`,
      );
  }
}
const verificationWorkflow = await readFile(
  join(workflowDir, 'verification.yml'),
  'utf8',
);
for (const required of [
  `npm install --global "$(node --print "require('./package.json').packageManager")" --ignore-scripts`,
  'run: npm run verify:toolchain',
]) {
  if (!verificationWorkflow.includes(required))
    throw new Error(
      `Verification workflow must keep the toolchain step: ${required}`,
    );
}

const contentLicense = await readFile(join(root, 'LICENSING.md'), 'utf8');
for (const required of [
  '| Layer | Where | License | Notes |',
  '## Layers',
  '## Exception: contributor agreement forms (CC BY 3.0)',
  '## Reuse',
  '## Third-party material',
  '## License texts',
  'Macro Evidence, "<document title>", https://macro-evidence.com/<path>, CC BY-SA 4.0',
  '[`NOTICE`](NOTICE)',
]) {
  if (!contentLicense.includes(required))
    throw new Error(`Licensing boundary missing: ${required}`);
}
for (const mirrorLanguage of [
  'canonical-records/',
  '## Synchronized canonical records — CC BY-SA 4.0',
  'canonical-records/manifest.json',
]) {
  if (contentLicense.includes(mirrorLanguage)) {
    throw new Error(
      `Canonical-record mirror publication language is not permitted in LICENSING.md: ${mirrorLanguage}`,
    );
  }
}
// The Inter package version and integrity that the licensing documents name
// equal package.json and package-lock.json. The notices must name both. A
// version bump changes the pins, the lock file and these documents together.
const interName = '@fontsource-variable/inter';
const interVersion = packageJson.dependencies?.[interName];
const interIntegrity =
  packageLock.packages?.[`node_modules/${interName}`]?.integrity;
for (const rel of ['LICENSING.md', 'THIRD_PARTY_NOTICES.md']) {
  const text = await readFile(join(root, rel), 'utf8');
  const versions = [
    ...text.matchAll(
      /@fontsource-variable\/inter@(\d+\.\d+\.\d+(?:-[0-9A-Za-z-]+(?:\.[0-9A-Za-z-]+)*)?)/g,
    ),
  ].map((match) => match[1]);
  for (const version of versions)
    if (version !== interVersion)
      throw new Error(
        `${rel} names ${interName}@${version}, but package.json pins ${interVersion}.`,
      );
  for (const [integrity] of text.matchAll(/sha512-[A-Za-z0-9+/]+={0,2}/g))
    if (integrity !== interIntegrity)
      throw new Error(
        `${rel} names an integrity value that package-lock.json does not hold for ${interName}.`,
      );
  if (rel === 'THIRD_PARTY_NOTICES.md') {
    if (!versions.includes(interVersion))
      throw new Error(`${rel} must name ${interName}@${interVersion}.`);
    if (!text.includes(interIntegrity))
      throw new Error(`${rel} must name the integrity value of ${interName}.`);
  }
}
// An entry in CHANGELOG.md has the date of the deployment as its heading
// (YYYY-MM-DD, with .2 or .3 for a later deployment on the same day), newest
// first, and groups its changes under the three headings that the release
// guide names. A line under Site or Structure starts with one verb and ends
// with a link to its pull request, then optionally names an external
// contributor. A line under Policy documents links the changelog of a
// policy document.
const changelogLines = (await readFile(join(root, 'CHANGELOG.md'), 'utf8'))
  .split(/\r?\n/)
  .map((line, index) => ({ line, number: index + 1 }));
const changeLine =
  /^- (?:Add|Change|Fix|Remove|Security) .+ \(\[#(\d+)\]\(https:\/\/github\.com\/macro-evidence\/website\/pull\/(\d+)\)\)(?: by \[@([A-Za-z0-9-]+)\]\(https:\/\/github\.com\/([A-Za-z0-9-]+)\))?$/;
const policyLine =
  /^- \[[^\]]+\]\(https:\/\/macro-evidence\.com\/[^)\s]+#changelog\): .+$/;
let previousRelease = null;
let currentGroup = null;
for (const { line, number } of changelogLines) {
  if (/^## /.test(line)) {
    const release = line.slice(3);
    if (!/^\d{4}-\d{2}-\d{2}(?:\.[2-9])?$/.test(release))
      throw new Error(
        `CHANGELOG.md:${number} heading must be YYYY-MM-DD, with .2 or .3 for a later deployment on one day.`,
      );
    if (previousRelease !== null && release >= previousRelease)
      throw new Error(
        `CHANGELOG.md:${number} entries must be newest first: ${release} follows ${previousRelease}.`,
      );
    previousRelease = release;
    currentGroup = null;
  } else if (/^### /.test(line)) {
    if (!['### Site', '### Structure', '### Policy documents'].includes(line))
      throw new Error(
        `CHANGELOG.md:${number} group must be Site, Structure or Policy documents.`,
      );
    currentGroup = line.slice(4);
  } else if (currentGroup !== null && line.trim() !== '') {
    if (currentGroup === 'Policy documents') {
      if (!policyLine.test(line))
        throw new Error(
          `CHANGELOG.md:${number} a Policy documents line must be "- [Title](https://macro-evidence.com/<path>#changelog): text".`,
        );
    } else {
      const match = changeLine.exec(line);
      if (!match)
        throw new Error(
          `CHANGELOG.md:${number} a line must start with Add, Change, Fix, Remove or Security, and end with a link to its pull request.`,
        );
      if (match[1] !== match[2])
        throw new Error(
          `CHANGELOG.md:${number} the pull request number must match its link.`,
        );
      if (match[3] !== undefined && match[3] !== match[4])
        throw new Error(
          `CHANGELOG.md:${number} the GitHub username must match its link.`,
        );
    }
  } else if (currentGroup === null && /^- /.test(line)) {
    throw new Error(`CHANGELOG.md:${number} a line must be inside a group.`);
  }
}
// The sentence that says no release exists goes with the first entry, and it
// stays while there is no entry. The release guide holds the same sentence.
const noRelease = 'No release has been published yet';
const noReleaseFiles = {
  'CHANGELOG.md': changelogLines.map(({ line }) => line).join('\n'),
  'guides/release-and-deployment.md': await readFile(
    join(root, 'guides', 'release-and-deployment.md'),
    'utf8',
  ),
};
for (const [file, text] of Object.entries(noReleaseFiles)) {
  if (previousRelease !== null && text.includes(noRelease))
    throw new Error(
      `${file} must not say "${noRelease}" now that CHANGELOG.md has an entry.`,
    );
  if (previousRelease === null && !text.includes(noRelease))
    throw new Error(
      `${file} must say "${noRelease}" while CHANGELOG.md has no entry.`,
    );
}

const repositoryReadme = await readFile(join(root, 'README.md'), 'utf8');
const guidePaths = repoFiles
  .map((path) => relative(root, path).replaceAll('\\', '/'))
  .filter((rel) => rel.startsWith('guides/') && rel.endsWith('.md'))
  .sort();

// The guides hold the text that the README used to hold, so the same
// prohibitions apply to the README and to every guide.
for (const rel of ['README.md', ...guidePaths]) {
  const text = await readFile(join(root, rel), 'utf8');
  for (const mirrorGuidance of [
    'npm run check:canonical-records',
    'npm run sync:canonical-records',
    'canonical-records/manifest.json',
  ]) {
    if (text.includes(mirrorGuidance)) {
      throw new Error(
        `Canonical-record mirror guidance is not permitted in ${rel}: ${mirrorGuidance}`,
      );
    }
  }
}

// The README and the guides follow the document patterns above that concern
// addresses and links. Inline code spans are ignored here, because the guides
// describe these patterns in code spans.
for (const rel of ['README.md', ...guidePaths]) {
  let inFence = false;
  const lines = (await readFile(join(root, rel), 'utf8')).split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    if (/^\s*(```|~~~)/.test(line)) inFence = !inFence;
    if (inFence) continue;
    const prose = line.replace(/`[^`]*`/g, '');
    for (const [pattern, description] of forbiddenInDocuments)
      if (pattern.test(prose))
        throw new Error(`${rel}:${index + 1} contains ${description}.`);
  }
}

// The README links every guide, and the guides index links every other guide.
const guidesIndex = await readFile(join(root, 'guides', 'README.md'), 'utf8');
for (const rel of guidePaths) {
  if (!repositoryReadme.includes(`](${rel})`))
    throw new Error(`README.md must link ${rel}.`);
  const name = rel.slice('guides/'.length);
  if (name !== 'README.md' && !guidesIndex.includes(`](${name})`))
    throw new Error(`guides/README.md must link ${name}.`);
}

// The tree in the README lists every entry at the root of the repository and
// nothing else. The list of entries comes from Git: tracked files and files
// that are new but not ignored.
const rootEntries = new Set();
for (const path of execFileSync(
  'git',
  ['ls-files', '--cached', '--others', '--exclude-standard', '-z'],
  { cwd: root, encoding: 'utf8' },
)
  .split('\0')
  .filter(Boolean)) {
  const [first, ...rest] = path.split('/');
  try {
    await stat(join(root, first));
  } catch {
    continue;
  }
  rootEntries.add(rest.length > 0 ? `${first}/` : first);
}
const structure = repositoryReadme
  .split('## Repository structure')[1]
  ?.split('```text')[1]
  ?.split('```')[0];
if (structure === undefined)
  throw new Error('README.md must hold the repository tree in a text block.');
const treeEntries = new Set(
  [...structure.matchAll(/^[├└]── (\S+)/gm)].map((match) => match[1]),
);
for (const entry of [...rootEntries].sort())
  if (!treeEntries.has(entry))
    throw new Error(`The README tree does not list ${entry}.`);
for (const entry of [...treeEntries].sort())
  if (!rootEntries.has(entry))
    throw new Error(
      `The README tree lists ${entry}, which is not at the root of the repository.`,
    );

// Every package script appears as a command in the README or in a guide.
const documentation = [
  repositoryReadme,
  ...(await Promise.all(
    guidePaths.map((rel) => readFile(join(root, rel), 'utf8')),
  )),
].join('\n');
for (const name of Object.keys(packageJson.scripts ?? {})) {
  const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  if (!new RegExp(`npm run ${escaped}(?![\\w:-])`).test(documentation))
    throw new Error(
      `The package script "${name}" is not documented. Add "npm run ${name}" to the README or to a guide.`,
    );
}

for (const path of repoFiles) {
  const rel = relative(root, path).replaceAll('\\', '/');
  if (
    rel.startsWith('canonical-records/') ||
    /(?:CanonicalRecord\.astro|canonical-records(?:-sync)?\.mjs)$/i.test(rel) ||
    /(?:verify|check|sync)-canonical-records\.mjs$/i.test(rel)
  ) {
    throw new Error(
      `Canonical-record mirror artifact is not permitted: ${rel}`,
    );
  }
}

const textExtensions = new Set([
  '.md',
  '.astro',
  '.css',
  '.mjs',
  '.js',
  '.json',
  '.jsonc',
  '.txt',
  '.yml',
  '.yaml',
]);
const textBasenames = new Set(['_headers', 'robots.txt']);
const repositoryTextFiles = repoFiles.filter(
  (path) =>
    textExtensions.has(extname(path).toLowerCase()) ||
    textBasenames.has(basename(path)),
);
console.log(
  `Source constraints verified across ${repositoryTextFiles.length} repository text files.`,
);
