import { readFile } from 'node:fs/promises';

const packageJson = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8'),
);
const nodePin = (
  await readFile(new URL('../.nvmrc', import.meta.url), 'utf8')
).trim();
const nodePinIsExact = /^\d+\.\d+\.\d+$/.test(nodePin);
const packageManagerMatch = /^npm@(\d+\.\d+\.\d+)$/.exec(
  packageJson.packageManager ?? '',
);
const userAgent = process.env.npm_config_user_agent || '';
const actualNpmMatch = userAgent.match(/\bnpm\/(\d+\.\d+\.\d+)\b/);
const actualNpm = actualNpmMatch?.[1] || null;
const failures = [];

if (!nodePinIsExact)
  failures.push('.nvmrc must contain an exact Node.js version pin');
else if (process.version !== `v${nodePin}`)
  failures.push(`Node.js ${nodePin} required; found ${process.version}`);

if (!packageManagerMatch)
  failures.push('package.json packageManager must pin npm as npm@x.y.z');
if (!actualNpm)
  failures.push(
    'Unable to determine npm version from npm_config_user_agent; run this check through npm.',
  );
else if (packageManagerMatch && actualNpm !== packageManagerMatch[1])
  failures.push(`npm ${packageManagerMatch[1]} required; found ${actualNpm}`);

if (failures.length) {
  console.error('TOOLCHAIN VERIFICATION FAILED');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(`TOOLCHAIN VERIFIED: Node.js ${process.version}, npm ${actualNpm}`);
