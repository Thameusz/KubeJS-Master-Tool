/**
 * Rebuilds web/vendor/tanstack-form.js, the only third-party code the site loads.
 * Run with: node scripts/build-tanstack-form.js   (needs Node 18+, internet and the tar command)
 *
 * The site itself has no build step: this only runs to change the version. Packages come from the
 * npm registry at the exact versions below, are checked against their hashes and unpacked in a
 * temporary folder. The output is one classic script that defines the global TanStackForm.
 *
 * To update: change the versions, take each hash from https://registry.npmjs.org/<name>/<version>
 * (dist.integrity), run this, and then the tests.
 */
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const BUNDLED = [
  ['@tanstack/form-core', '1.33.6', 'sha512-kyJN+qYVIxv4dXatQzKkay++NwEDkwS2hmZe80lRGxs4i+AbWKAucbKPndYgwSczbEoZms2VRqNeR+WnM4jucg=='],
  ['@tanstack/store', '0.11.3', 'sha512-/Mt3h2Qe67HmRMc5SJ+8jM2Fp7O4fBbwOlS0ujUvx34KgAvkvdLSHrJatv0PJG5fbvlDsACTawMMY4ptCpVI8w=='],
  ['@tanstack/pacer-lite', '0.1.1', 'sha512-y/xtNPNt/YeyoVxE/JCx+T7yjEzpezmbb+toK8DDD1P4m7Kzs5YR956+7OKexG3f8aXgC3rLZl7b1V+yNUSy5w=='],
  ['@tanstack/devtools-event-client', '0.5.2', 'sha512-FKOQ6l5f8W7NtV2E+lrzI3cShSP4zYGTjypI1Zf1dQChD0txt6i7/qpdS3q05Fcfqff29VD/WNFPnVO6lvxX4g==']
];
const BUNDLER = ['esbuild-wasm', '0.28.2', 'sha512-GccVwhv3mmOUVQHCQm2Ox/rby8n/EqUwvZxE6Pjfikrq/lWw9g9WX/u9EykWnpot3Ko6j426DgQdea2xWKIAQA=='];
const OUT = path.join(__dirname, '..', 'web', 'vendor', 'tanstack-form.js');

async function install(dir, [name, version, integrity]) {
  const url = `https://registry.npmjs.org/${name}/-/${name.split('/').pop()}-${version}.tgz`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  const bytes = Buffer.from(await res.arrayBuffer());
  const got = `sha512-${crypto.createHash('sha512').update(bytes).digest('base64')}`;
  if (got !== integrity) throw new Error(`${name}@${version}: the downloaded file does not match its hash`);
  const to = path.join(dir, 'node_modules', name);
  fs.mkdirSync(to, { recursive: true });
  fs.writeFileSync(path.join(dir, 'package.tgz'), bytes);
  execFileSync('tar', ['-xzf', path.join(dir, 'package.tgz'), '-C', to, '--strip-components=1']);
  return to;
}

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'tanstack-form-'));
  try {
    const notices = new Map();
    for (const pkg of BUNDLED) {
      const text = fs.readFileSync(path.join(await install(dir, pkg), 'LICENSE'), 'utf8').trim();
      notices.set(text, [...(notices.get(text) || []), `${pkg[0]} ${pkg[1]}`]);
    }
    const esbuild = require(await install(dir, BUNDLER));
    fs.writeFileSync(path.join(dir, 'entry.js'), "export { FormApi, FieldApi } from '@tanstack/form-core';\n");
    const result = await esbuild.build({
      absWorkingDir: dir,
      entryPoints: ['entry.js'],
      bundle: true,
      minify: true,
      format: 'iife',
      globalName: 'TanStackForm',
      target: 'es2020',
      // Leaves the devtools client out: only its empty production version is bundled.
      define: { 'process.env.NODE_ENV': '"production"' },
      legalComments: 'none',
      metafile: true,
      write: false
    });
    const used = new Set(Object.keys(result.metafile.inputs).map(file => (file.match(/node_modules\/((?:@[^/]+\/)?[^/]+)/) || [])[1]).filter(Boolean));
    const expected = BUNDLED.map(pkg => pkg[0]);
    if (used.size !== expected.length || !expected.every(name => used.has(name))) throw new Error(`Unexpected packages in the bundle: ${[...used]}`);

    const licenses = [...notices].map(([text, names]) => `${names.join(', ')}\n\n${text}`).join('\n\n---\n\n');
    const header = `/*!\n * TanStack Form, bundled by scripts/build-tanstack-form.js with ${BUNDLER[0]} ${BUNDLER[1]}. Do not edit.\n *\n${licenses.split('\n').map(line => ` * ${line}`.trimEnd()).join('\n')}\n */\n`;
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    fs.writeFileSync(OUT, header + result.outputFiles[0].text);
    console.log(`${path.relative(process.cwd(), OUT)}: ${(fs.statSync(OUT).size / 1024).toFixed(1)} KB`);
    await esbuild.stop?.();
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
}

main().catch((err) => { console.error(err); process.exitCode = 1; });
