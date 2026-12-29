/**
 * Tests for the messages shown next to the fields: when they appear, when they go away and what they block.
 * Run with: node web/tests/validation.test.js
 */
'use strict';

const assert = require('assert');
const { createSandbox, helpers } = require('./harness.js');
const { LISTS } = require('./lists.js');

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log(`  ok  ${name}`);
}

function open(options = {}) {
  const ctx = createSandbox(options);
  const h = helpers(ctx);
  const page = {
    ctx, ...h,
    tick: ms => ctx.clock.tick(ms),
    t: (key, vars) => h.app(`t(${JSON.stringify(key)}, ${JSON.stringify(vars)})`),
    code: () => h.$('#code-output-text').textContent,
    toast: () => h.$('#toast-msg').textContent,
    go: screen => h.app(`renderScreen('${screen}', {})`),
    el: sel => (typeof sel === 'string' ? h.$(sel) : sel),
    fire: (sel, type) => page.el(sel).dispatchEvent(new ctx.Event(type)),
    type: (sel, value) => { page.el(sel).value = value; page.fire(sel, 'input'); },
    blur: sel => page.fire(sel, 'focusout'),
    choose: (sel, value) => { page.el(sel).value = value; page.fire(sel, 'change'); },
    /** Text next to a field, as [level, text], or null. */
    issue(sel) {
      const id = page.el(sel).getAttribute('aria-describedby');
      if (!id) return null;
      const message = ctx.document.getElementById(id);
      assert(message, `${id} is described by nothing`);
      return [message.classList.contains('field-issue-error') ? 'error' : 'warning', message.children[2].textContent];
    },
    issues: () => h.$$('.field-issue').length
  };
  return page;
}

/** The site with vanilla data and a modpack that the test controls. */
function openWithPack() {
  const pack = { data: null, label: null, ready: true };
  const page = open({
    extra: ['vanilla-data.js', 'id-suggest.js'],
    globals: { PackPanel: { init() {}, render() {}, known: () => (pack.ready ? { index: pack.index, label: pack.label } : null) } }
  });
  const { app } = page;
  app('var testIndex = IdSuggest.createIndex(v => normalizeNavText(v))');
  app(`var vanilla = { items: VANILLA_DATA.items.map(([p, ...r]) => ['minecraft:' + p, ...r]), fluids: VANILLA_DATA.fluids.map(([p, ...r]) => ['minecraft:' + p, ...r]), chemicals: [], tags: { item: [], fluid: [], chemical: [] } }`);
  pack.index = app('testIndex');
  page.pack = pack;
  page.load = (data, label) => {
    page.ctx.packData = data;
    app('testIndex.setSources([vanilla, packData])');
    pack.label = data ? label : null;
    app('RecipeForm.recheck()');
  };
  page.load(null);
  return page;
}

const PACK = {
  items: [['create:brass_ingot', 'Brass Ingot', '', 1], ['create:fluid_block', 'Fluid', '', 2], ['nofluids:thing', 'Thing', '', 3]],
  fluids: [['create:honey', 'Honey', '']],
  chemicals: [],
  tags: { item: ['c:ingots/brass'], fluid: [], chemical: [] }
};

(async () => {
  console.log('KubeJS Master Tool - validation tests\n');

  await check('an error appears 400 ms after typing stops and goes away as soon as the value is right', async () => {
    const page = open();
    page.go('furnace');
    for (const text of ['m', 'mi', 'min']) { page.type('#fu-in', text); await page.tick(300); }
    assert.strictEqual(page.issue('#fu-in'), null, 'still typing');
    await page.tick(99);
    assert.strictEqual(page.issue('#fu-in'), null);
    await page.tick(1);
    assert.deepStrictEqual(page.issue('#fu-in'), ['error', page.t('validation.id')]);
    assert.strictEqual(page.$('#fu-in').getAttribute('aria-invalid'), 'true');
    assert(page.$('#fu-in').classList.contains('input-error'));
    page.type('#fu-in', 'mine');
    assert(page.issue('#fu-in'), 'an error that still holds does not blink');
    page.type('#fu-in', 'mine:x');
    assert.strictEqual(page.issue('#fu-in'), null, 'no pause to clear');
    assert.strictEqual(page.$('#fu-in').hasAttribute('aria-invalid'), false);
    assert.strictEqual(page.issues(), 0);
    await page.tick(1000);
    assert.strictEqual(page.issue('#fu-in'), null);
    assert.strictEqual(page.$('#toast').classList.contains('show'), false, 'no toast while typing');
    assert.strictEqual(page.ctx.document.activeElement, null, 'typing never moves the focus');
  });

  await check('leaving the field checks it at once', async () => {
    const page = open();
    page.go('furnace');
    page.type('#fu-out', 'bad id');
    page.blur('#fu-out');
    assert.deepStrictEqual(page.issue('#fu-out'), ['error', page.t('validation.id')]);
    await page.tick(1000);
    assert.strictEqual(page.issues(), 1);
  });

  await check('a blank field is only flagged after the user cleared it', async () => {
    const page = open();
    page.go('furnace');
    page.blur('#fu-in');
    await page.tick(1000);
    assert.strictEqual(page.issues(), 0, 'passing through a field is not editing it');
    page.type('#fu-in', 'minecraft:stone');
    page.type('#fu-in', '');
    await page.tick(400);
    assert.deepStrictEqual(page.issue('#fu-in'), ['error', page.t('validation.required')]);
    assert.strictEqual(page.issue('#fu-out'), null);
    // Optional fields may go back to blank.
    page.go('fwMelting');
    page.type('#fwm-temp', '12');
    page.type('#fwm-temp', '');
    page.blur('#fwm-temp');
    assert.strictEqual(page.issues(), 0);
  });

  await check('Generate shows every error at once, focuses the first and does not wait for pending checks', async () => {
    const page = open();
    page.go('stonecutting');
    page.type('#st-out', 'bad id');
    page.type('#st-qty', '0');
    page.$('#st-generate').click();
    assert.deepStrictEqual(['#st-in', '#st-out', '#st-qty'].map(sel => page.issue(sel)?.[1]),
      [page.t('validation.required'), page.t('validation.id'), page.t('validation.qty')]);
    assert.strictEqual(page.ctx.document.activeElement.id, 'st-in');
    assert.strictEqual(page.toast(), page.t('common.errFields'));
    assert(page.code().startsWith('//'));
    await page.tick(1000);
    assert.strictEqual(page.issues(), 3);
    page.type('#st-in', 'minecraft:stone');
    page.type('#st-out', 'minecraft:slab');
    page.type('#st-qty', '2');
    // The fix was typed a moment ago: Generate reads the page, not the last finished check.
    page.$('#st-generate').click();
    assert(page.code().includes("event.stonecutting(Item.of('minecraft:slab', 2), 'minecraft:stone')"));
    assert.strictEqual(page.issues(), 0);
  });

  await check('an amount is needed once its ID is filled, and not otherwise', async () => {
    const page = open();
    page.go('mekOxidizing');
    page.type('#mek-oxidizing-amount', '');
    await page.tick(400);
    assert.strictEqual(page.issues(), 0, 'the ID is still blank');
    page.type('#mek-oxidizing-out', 'mekanism:oxygen');
    await page.tick(400);
    assert.deepStrictEqual(page.issue('#mek-oxidizing-amount'), ['error', page.t('validation.amountNeeded')]);
    page.type('#mek-oxidizing-out', '');
    assert.strictEqual(page.issue('#mek-oxidizing-amount'), null);
    // An optional output: with the ID blank its amount does not matter.
    page.go('mekReaction');
    page.$('#mek-reaction-example').click();
    page.type('#mek-reaction-chemical-out-amount', '');
    page.type('#mek-reaction-chemical-out-out', '');
    page.$('#mek-reaction-generate').click();
    assert(page.code().includes('item_output') && !page.code().includes('chemical_output'));
  });

  await check('rows added, removed and moved keep each message with its own field', async () => {
    const page = open();
    page.go('mixer');
    const values = () => page.$$('.mx-val');
    page.type(values()[1], 'bad id');
    page.blur(values()[1]);
    page.$('#mx-add').click();
    page.type(values()[2], 'also bad');
    const [, second, third] = values();
    second.closest('.ing-row').querySelector('.move-up').click();
    assert.strictEqual(values()[0], second);
    assert.deepStrictEqual(page.issue(second), ['error', page.t('validation.id')]);
    assert.strictEqual(page.issue(values()[1]), null);
    // Removed with its check still pending.
    third.closest('.ing-row').querySelector('.mx-del').click();
    await page.tick(1000);
    assert.strictEqual(page.issues(), 1);
    page.$('#mx-add').click();
    assert.strictEqual(page.issue(values()[2]), null, 'a new row does not inherit anything');
    second.closest('.ing-row').querySelector('.mx-del').click();
    assert.strictEqual(page.issues(), 0);
  });

  await check('whenever a generator refuses a blank field, the message is next to a field', () => {
    const page = open();
    for (const screen of page.$$('.nav-item').map(b => b.dataset.screen)) {
      page.go(screen);
      page.$('.screen-root .btn-primary').click();
      assert(page.issues() > 0, `${screen}: nothing marked on a blank form`);
      page.$('.actions .btn-secondary').click();
      for (const el of page.$$('#screen-root input[data-v]')) {
        const before = el.value;
        if (!before) continue;
        page.$('#code-output-text').textContent = '';
        page.type(el, '');
        page.$('.screen-root .btn-primary').click();
        assert.strictEqual(page.issues() > 0, !page.code(), `${screen} ${el.id || el.className}: the rules and the generator disagree`);
        page.type(el, before);
      }
    }
  });

  await check('messages stay out of labels and out of the lists the generators count', () => {
    const page = open();
    for (const screen of page.$$('.nav-item').map(b => b.dataset.screen)) {
      page.go(screen);
      page.$('.actions .btn-secondary').click();
      const fields = page.$$('#screen-root input[data-v]').filter(el => !el.closest('[hidden]'));
      fields.forEach(el => page.type(el, 'not valid!'));
      page.$('.screen-root .btn-primary').click();
      for (const el of fields) {
        const issue = page.issue(el);
        assert(issue && issue[0] === 'error', `${screen} ${el.id || el.className}: no message`);
        const message = page.ctx.document.getElementById(el.getAttribute('aria-describedby'));
        assert(!message.closest('label'), `${screen} ${el.id}: message inside a label`);
      }
      for (const L of LISTS.filter(l => l.screen === screen)) {
        assert(page.$(L.list).children.every(row => row.tagName === 'DIV'), `${screen}: message counted as a row`);
      }
    }
  });

  await check('changing screens drops pending checks; a draft that comes back wrong says so', async () => {
    const page = open();
    page.go('furnace');
    page.type('#fu-in', 'half typed');
    page.$('.nav-item[data-screen="mixer"]').click();
    await page.tick(1000);
    assert.strictEqual(page.issues(), 0);
    page.$('.nav-item[data-screen="furnace"]').click();
    assert.deepStrictEqual(page.issue('#fu-in'), ['error', page.t('validation.id')]);
    assert.strictEqual(page.issue('#fu-out'), null, 'blank fields of a draft stay quiet');
  });

  await check('changing the language with a check pending keeps and translates the messages', async () => {
    const page = open();
    page.go('furnace');
    page.type('#fu-out', 'minecraft:stone');
    page.type('#fu-out', '');
    page.type('#fu-in', 'half typed');
    page.$('.lang-btn[data-lang="en"]').click();
    assert.deepStrictEqual(page.issue('#fu-in'), ['error', page.app("I18N.en['validation.id']")]);
    assert.deepStrictEqual(page.issue('#fu-out'), ['error', page.app("I18N.en['validation.required']")]);
    await page.tick(1000);
    assert.strictEqual(page.issues(), 2);
  });

  await check('values set by code are checked again: examples, suggestions and step types', async () => {
    const page = open();
    page.go('furnace');
    page.$('#fu-generate').click();
    assert.strictEqual(page.issues(), 2);
    page.$('#fu-example').click();
    assert.strictEqual(page.issues(), 0);
    page.go('sequenced');
    const [type, value] = [page.$('.sq-type'), page.$('.sq-val')];
    page.type(value, '1000');
    page.blur(value);
    assert.deepStrictEqual(page.issue(value), ['error', page.t('validation.id')]);
    page.choose(type, 'Energizing');
    assert.strictEqual(page.issue(value), null, 'an amount of energy is a number');
    page.type(value, 'abc');
    page.blur(value);
    assert.deepStrictEqual(page.issue(value), ['error', page.t('validation.amount')]);
    page.choose(type, 'Pressing');
    assert.strictEqual(page.issue(value), null, 'pressing has no value');
    assert.strictEqual(value.classList.contains('input-error'), false);
  });

  await check('grid keys are only needed while they are drawn', async () => {
    const page = open();
    page.go('shaped');
    page.type('#sh-out', 'minecraft:chest');
    page.$('.grid-cell').click();
    page.$('#sh-generate').click();
    assert.deepStrictEqual(page.issue('#sh-key-A'), ['error', page.t('shaped.errKeys', { keys: 'A' })]);
    page.$('#sh-clear').click();
    assert.strictEqual(page.issue('#sh-key-A'), null);
  });

  await check('nothing appears while the suggestions are open', async () => {
    const page = openWithPack();
    page.go('furnace');
    page.app('IdSuggest.isOpenFor = el => el === window.openField');
    page.ctx.openField = page.$('#fu-in');
    page.type('#fu-in', 'minec');
    await page.tick(1000);
    assert.strictEqual(page.issue('#fu-in'), null);
    page.ctx.openField = null;
    page.app("RecipeForm.resume($('#fu-in'))");
    await page.tick(399);
    assert.strictEqual(page.issue('#fu-in'), null);
    await page.tick(1);
    assert.deepStrictEqual(page.issue('#fu-in'), ['error', page.t('validation.id')]);
    // A message that is already there stays as it is until the value is right.
    page.ctx.openField = page.$('#fu-in');
    page.type('#fu-in', 'minecraft:ston');
    await page.tick(1000);
    assert.deepStrictEqual(page.issue('#fu-in'), ['error', page.t('validation.id')]);
    page.type('#fu-in', 'minecraft:stone');
    assert.strictEqual(page.issue('#fu-in'), null);
  });

  await check('an ID missing from vanilla warns, suggests a close one and blocks nothing', async () => {
    const page = openWithPack();
    page.go('furnace');
    page.type('#fu-in', 'minecraft:raw_irom');
    await page.tick(400);
    assert.deepStrictEqual(page.issue('#fu-in'), ['warning',
      `${page.t('warn.vanilla', { id: 'minecraft:raw_irom', v: '1.21.1' })} ${page.t('warn.near', { id: 'minecraft:raw_iron' })}`]);
    assert.strictEqual(page.$('#fu-in').hasAttribute('aria-invalid'), false);
    assert(page.$('#fu-in').classList.contains('input-warning'));
    page.type('#fu-out', 'minecraft:iron_ingot');
    page.$('#fu-generate').click();
    assert(page.code().includes('minecraft:raw_irom'));
    assert(page.issue('#fu-in'));
    page.type('#fu-in', 'minecraft:water');
    await page.tick(400);
    assert(page.issue('#fu-in')[0] === 'warning', 'a block or fluid without an item');
  });

  await check('warnings only speak about mods the loaded pack covers, and follow the pack', async () => {
    const page = openWithPack();
    page.go('furnace');
    const says = async (id, sel = '#fu-in') => { page.type(sel, id); await page.tick(400); return page.issue(sel)?.[1] || ''; };
    assert.strictEqual(await says('create:nothing_like_it'), '', 'no pack loaded: only vanilla is known');
    page.load(PACK, 'My pack');
    assert.strictEqual(page.issue('#fu-in')[1], page.t('warn.pack', { id: 'create:nothing_like_it' }), 'checked again when the pack loads');
    for (const id of ['kubejs:custom', 'othermod:thing', '#c:ingots/none', '#create:none', 'create:brass_ingot', 'minecraft:stone']) {
      assert.strictEqual(await says(id), '', id);
    }
    assert.strictEqual(await says('create:fluid_block'), page.t('warn.noItem', { id: 'create:fluid_block' }));
    page.go('remove');
    for (const id of ['create:no_such_recipe', 'minecraft:no_such_recipe']) assert.strictEqual(await says(id, '#rm-id'), '', 'recipe IDs are only suggested');
    page.go('filling');
    assert.strictEqual(await says('create:honey', '#fl-fluid'), '');
    assert(await says('create:honye', '#fl-fluid'));
    assert.strictEqual(await says('nofluids:juice', '#fl-fluid'), '', 'nothing is known about the fluids of this mod');
    page.go('mixer');
    page.$('.mx-tag').checked = true;
    assert.strictEqual(await says('create:unknown_tag', '.mx-val'), '', 'tags are never checked');
    page.$('.mx-tag').checked = false;
    page.fire('.mx-tag', 'change');
    await page.tick(400);
    assert(page.issue('.mx-val'), 'the same text as an item is');
    page.load(null);
    assert.strictEqual(page.issue('.mx-val'), null, 'checked again when the pack is removed');
    page.pack.ready = false;
    assert.strictEqual(await says('minecraft:nope', '.mx-val'), '', 'the saved pack is still loading');
  });

  console.log(`\n${passed} tests passed.`);
})().catch((err) => { console.error(err); process.exit(1); });
