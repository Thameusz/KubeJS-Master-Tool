/**
 * Checks that every screen still generates the code recorded in golden.json.
 * Run with: node web/tests/golden.test.js
 * After an intended change: node web/tests/golden.test.js --update, then review the diff.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { collect, hash } = require('./golden.js');
const { ROOT } = require('./harness.js');

const FILE = path.join(__dirname, 'golden.json');
const update = process.argv.indexOf('--update');
const web = update >= 0 && process.argv[update + 1] ? path.resolve(process.argv[update + 1]) : ROOT;

const results = collect(web);
const pt = Object.keys(results).filter(name => name.startsWith('pt '));
const screens = {};
for (const name of pt) {
  const [, screen, change] = name.match(/^pt (\S+) (.+)$/);
  const { code } = results[name];
  assert.strictEqual(results[name.replace('pt', 'en')].code, code, `${name}: the language must not change the code`);
  if (change === 'restored') continue;
  // The example is kept readable; the rest only needs to be recognised. '' means Generate refused.
  (screens[screen] ||= {})[change] = change === 'example' ? code : hash(code);
}

if (update >= 0) {
  fs.writeFileSync(FILE, `${JSON.stringify(screens, null, 1)}\n`);
  console.log(`golden.json: ${Object.keys(screens).length} screens, ${pt.length} cases.`);
} else {
  const golden = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  assert.deepStrictEqual(Object.keys(screens), Object.keys(golden), 'screens changed');
  for (const [screen, cases] of Object.entries(golden)) {
    assert.deepStrictEqual(screens[screen], cases, `${screen}: generated code changed`);
  }
  for (const name of Object.keys(results).filter(n => n.endsWith(' restored'))) {
    assert.strictEqual(results[name].code, results[name.replace('restored', 'example')].code, `${name}: a saved form came back different`);
  }
  console.log(`KubeJS Master Tool - golden tests\n\n${Object.keys(results).length} cases on ${Object.keys(golden).length} screens match.`);
}
