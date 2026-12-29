/**
 * Tests for what is kept between visits: drafts, history, script entries and backups.
 * Run with: node web/tests/storage.test.js
 */
'use strict';

const fs = require('fs');
const path = require('path');
const assert = require('assert');
const { createSandbox, helpers } = require('./harness.js');
const { LISTS } = require('./lists.js');

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log(`  ok  ${name}`);
}

const open = (options) => {
  const ctx = createSandbox(options);
  const h = helpers(ctx);
  return {
    ctx, ...h,
    code: () => h.$('#code-output-text').textContent,
    toast: () => h.$('#toast-msg').textContent,
    go: screen => h.app(`renderScreen('${screen}', {})`),
    reopen: snapshot => h.app(`renderScreen(currentScreen, ${typeof snapshot === 'string' ? snapshot : JSON.stringify(snapshot)})`),
    snapshot: () => h.app('JSON.stringify(captureFormState())'),
    stored: key => JSON.parse(ctx.localStorage.getItem(`kubejs-master-tool-${key}`)),
    type: (sel, value) => { h.$(sel).value = value; h.$(sel).dispatchEvent(new ctx.Event('input')); }
  };
};

/** Fills a list screen from its example, then leaves it with exactly `rows` rows. */
function withRows(page, L, rows) {
  const { app, $ } = page;
  page.go(L.screen);
  if (L.prepare) app(L.prepare);
  $(`#${L.prefix}-example`).click();
  const list = $(L.list);
  while (list.children.length < rows) { $(L.add).click(); L.fill(list.children[list.children.length - 1]); }
  while (list.children.length > rows) list.children[list.children.length - 1].querySelector(L.del).click();
  $(`#${L.prefix}-generate`).click();
  return page.code();
}

(async () => {
  console.log('KubeJS Master Tool - storage tests\n');

  await check('every control has a name that does not depend on its place in the page', () => {
    const page = open();
    for (const screen of page.app('Object.keys(SCREENS)')) {
      page.go(screen);
      page.$('.actions .btn-secondary').click();
      const total = page.$('#screen-root').querySelectorAll('input, select').length;
      const keys = Object.keys(JSON.parse(page.snapshot()).fields);
      assert.strictEqual(keys.length, total, `${screen}: a control is missing from the snapshot`);
      assert(keys.every(key => /^#[\w-]+(\/\d+\/[\w-]+)?$/.test(key)), `${screen}: ${keys}`);
    }
  });

  await check('every list comes back with the exact rows it was saved with', () => {
    const page = open();
    for (const L of LISTS) {
      const least = L.min ?? L.needs ?? 1;
      for (const rows of [least, least + 1, 6]) {
        const code = withRows(page, L, rows);
        const saved = page.snapshot();
        page.reopen({});
        page.reopen(saved);
        assert.strictEqual(page.$(L.list).children.length, rows, `${L.screen} ${L.list}: ${rows} rows`);
        assert.strictEqual(page.snapshot(), saved, `${L.screen} ${L.list}: ${rows} rows`);
        page.$(`#${L.prefix}-generate`).click();
        assert.strictEqual(page.code(), code, `${L.screen} ${L.list}: ${rows} rows`);
      }
    }
  });

  await check('drafts, history and script entries saved by the previous version open the same', () => {
    const old = JSON.parse(fs.readFileSync(path.join(__dirname, 'old-snapshots.json'), 'utf8'));
    assert.strictEqual(old.length, LISTS.length * 2);
    const page = open();
    for (const { screen, list, rows, code, snapshot } of old) {
      const label = `${screen} ${list} with ${rows}`;
      assert(Object.keys(snapshot.fields).some(key => key.includes('>')), `${label}: not an old snapshot`);
      const reopened = () => {
        assert.strictEqual(page.app('currentScreen'), screen, label);
        assert.strictEqual(page.$(list).children.length, rows, label);
        page.$('.screen-root .btn-primary').click();
        assert.strictEqual(page.code(), code, label);
      };
      page.go(screen === 'furnace' ? 'mixer' : 'furnace');
      page.ctx.localStorage.setItem('kubejs-master-tool-drafts', JSON.stringify({ [screen]: snapshot }));
      page.app(`renderScreen('${screen}')`);
      reopened();
      page.go('furnace');
      page.ctx.localStorage.setItem('kubejs-master-tool-history', JSON.stringify([{ id: 'h', screen, code, snapshot }]));
      page.app('loadHistoryEntry(loadHistory()[0])');
      reopened();
      page.go('furnace');
      page.ctx.localStorage.setItem('kubejs-master-tool-script', JSON.stringify([{ id: 's', screen, registry: '', code, snapshot }]));
      page.app("startEditScriptItem('s')");
      reopened();
      page.app('cancelScriptEdit()');
    }
  });

  await check('a snapshot without lists keeps the default rows, and absurd counts are capped', () => {
    const page = open();
    page.go('sequenced');
    assert.strictEqual(page.$$('.step-row').length, 2);
    page.reopen({ fields: { '#sq-out': 'mod:x' }, lists: {} });
    assert.strictEqual(page.$$('.step-row').length, 2);
    page.reopen({ fields: {}, lists: { '#sq-steps': 1e9 } });
    assert.strictEqual(page.$$('.step-row').length, 200);
  });

  await check('Example works after rows were removed', () => {
    const page = open();
    for (const L of LISTS.filter(l => ['shaped', 'shapeless', 'mixer', 'compacting'].includes(l.screen))) {
      const code = withRows(page, L, 2);
      page.$(L.list).children[1].querySelector(L.del).click();
      page.$(`#${L.prefix}-example`).click();
      assert.strictEqual(page.code(), code, L.screen);
    }
  });

  await check('a refused write is reported and success is not announced', () => {
    const page = open();
    page.go('furnace');
    page.$('#fu-example').click();
    assert.strictEqual(page.$('#storage-note').hidden, true);
    page.ctx.storage.full = true;
    const failed = page.app("t('storage.failed')");
    page.app('addToScript()');
    assert.strictEqual(page.toast(), failed);
    assert.strictEqual(page.$('#storage-note').hidden, false);
    assert.strictEqual(page.app('loadScript().length'), 0);
    page.ctx.storage.full = false;
    page.app('addToScript()');
    assert.strictEqual(page.toast(), page.app("t('script.added')"));
    page.ctx.storage.full = true;
    page.app('clearScript()');
    assert.strictEqual(page.toast(), failed);
    page.ctx.storage.full = false;
    page.app('clearScript()');
    assert.strictEqual(page.toast(), page.app("t('script.cleared')"));
    assert.strictEqual(page.$('#storage-note').hidden, true);
  });

  await check('a failed autosave shows the note until it works again', async () => {
    const page = open();
    page.go('furnace');
    page.ctx.storage.full = true;
    page.type('#fu-in', 'minecraft:stone');
    await page.ctx.clock.tick(1000);
    assert.strictEqual(page.$('#storage-note').hidden, false);
    // Another key working must not hide it: the draft is still unsaved.
    page.ctx.storage.full = false;
    page.app("setNavFavorites(['shaped'])");
    assert.strictEqual(page.$('#storage-note').hidden, false);
    page.type('#fu-in', 'minecraft:dirt');
    await page.ctx.clock.tick(1000);
    assert.strictEqual(page.$('#storage-note').hidden, true);
    assert.strictEqual(page.stored('drafts').furnace.fields['#fu-in'], 'minecraft:dirt');
  });

  await check('cancelling an edit keeps the draft from before it', async () => {
    const page = open();
    page.go('furnace');
    page.$('#fu-example').click();
    page.app('addToScript()');
    page.type('#fu-in', 'mod:my_draft');
    page.app('startEditScriptItem(loadScript()[0].id)');
    assert.strictEqual(page.$('#fu-in').value, 'minecraft:raw_iron');
    page.type('#fu-in', 'mod:edited');
    await page.ctx.clock.tick(1000);
    page.$('.nav-item[data-screen="shaped"]').click();
    page.$('.nav-item[data-screen="furnace"]').click();
    assert.strictEqual(page.$('#fu-in').value, 'mod:my_draft');
    // Typing again after a cancel makes the form a draft like any other.
    page.app('startEditScriptItem(loadScript()[0].id)');
    page.app('cancelScriptEdit()');
    page.type('#fu-in', 'mod:kept');
    await page.ctx.clock.tick(1000);
    assert.strictEqual(page.stored('drafts').furnace.fields['#fu-in'], 'mod:kept');
  });

  await check('importing during an edit keeps what was imported, language included', () => {
    const page = open();
    page.go('furnace');
    page.type('#fu-in', 'mod:before');
    page.$('#fu-example').click();
    page.app('addToScript()');
    page.app('startEditScriptItem(loadScript()[0].id)');
    const backup = { version: 1, lang: 'en', script: [], history: [], drafts: { furnace: { fields: { '#fu-in': 'mod:imported' }, lists: {} } } };
    page.ctx.FileReader = class { readAsText() { this.result = JSON.stringify(backup); this.onload(); } };
    page.app('importBackupFile({})');
    assert.strictEqual(page.$('#fu-in').value, 'mod:imported');
    assert.strictEqual(page.stored('drafts').furnace.fields['#fu-in'], 'mod:imported');
    assert.strictEqual(page.ctx.localStorage.getItem('kubejs-master-tool-lang'), 'en');
    assert.strictEqual(open({ storage: page.ctx.storage }).$('#btn-add-script span[data-i18n]').textContent, 'Add to script');
  });

  console.log(`\n${passed} tests passed.`);
})().catch((err) => { console.error(err); process.exit(1); });
