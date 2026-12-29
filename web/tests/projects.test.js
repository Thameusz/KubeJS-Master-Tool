/**
 * Tests for projects: switching, tabs, project files, backups and the recipes.js round trip.
 * Run with: node web/tests/projects.test.js
 */
'use strict';

const vm = require('vm');
const assert = require('assert');
const { SharedStorage, createSandbox, helpers } = require('./harness.js');
const { LISTS } = require('./lists.js');

let passed = 0;
async function check(name, fn) {
  await fn();
  passed++;
  console.log(`  ok  ${name}`);
}

function open({ storage = new SharedStorage(), session, pack = null } = {}) {
  const files = [];
  const loaded = { label: pack };
  const ctx = createSandbox({
    storage, session,
    globals: {
      confirm: () => true,
      Blob: class { constructor(parts) { this.text = parts.join(''); } },
      URL: { createObjectURL: (blob) => { files.push(blob.text); return 'blob:x'; }, revokeObjectURL() {} },
      // Only the label matters here: "list" fields are never checked against an index.
      IdSuggest: { describe: () => ({ list: true }), isOpenFor: () => false, close() {}, refresh() {} },
      PackPanel: { init() {}, render() {}, known: () => ({ index: null, label: loaded.label }) }
    }
  });
  const h = helpers(ctx);
  const page = {
    ctx, ...h, files, loaded,
    tick: ms => ctx.clock.tick(ms),
    t: (key, vars) => h.app(`t(${JSON.stringify(key)}, ${JSON.stringify(vars)})`),
    code: () => h.$('#code-output-text').textContent,
    toast: () => h.$('#toast-msg').textContent,
    nav: screen => h.$(`.nav-item[data-screen="${screen}"]`).click(),
    type: (sel, value) => { h.$(sel).value = value; h.$(sel).dispatchEvent(new ctx.Event('input')); },
    json: expr => JSON.parse(h.app(`JSON.stringify(${expr})`)),
    active: () => h.app('Projects.current().id'),
    names: () => page.json('Projects.list().map(Projects.nameOf)'),
    screens: () => h.app("loadScript().map(e => e.screen).join()"),
    notices: () => h.$$('#project-notices .pack-notice').map(n => n.children[0].textContent),
    openText: (text, name) => { ctx.openedText = text; h.app(`ProjectPanel.openText(openedText, ${JSON.stringify(name)})`); },
    create: (name) => { const id = h.app(`Projects.create({ name: ${JSON.stringify(name)} })`); h.app(`Projects.open('${id}')`); return id; },
    /** Puts the example of a screen in the script. */
    add: (screen) => { page.nav(screen); h.$('.actions .btn-secondary').click(); h.app('addToScript()'); },
    download: () => { h.app('ProjectPanel.saveScriptFile()'); return files[files.length - 1]; }
  };
  return page;
}

const KEYS = { script: 'kubejs-master-tool-script', drafts: 'kubejs-master-tool-drafts', list: 'kubejs-master-tool-projects' };

(async () => {
  console.log('KubeJS Master Tool - project tests\n');

  await check('what existed before projects is the first project, in the same place', () => {
    const storage = new SharedStorage();
    const script = JSON.stringify([{ id: 'a', screen: 'furnace', registry: '', code: "  event.smelting('a:b', 'c:d')", snapshot: { fields: { '#fu-in': 'c:d', '#fu-out': 'a:b' }, lists: {} } }]);
    const drafts = JSON.stringify({ shaped: { fields: { '#sh-out': 'mod:old' }, lists: {}, shaped: null } });
    storage.data.set(KEYS.script, script);
    storage.data.set(KEYS.drafts, drafts);
    const page = open({ storage });
    assert.strictEqual(page.$('#sh-out').value, 'mod:old');
    assert.strictEqual(page.screens(), 'furnace');
    assert.deepStrictEqual(page.names(), ['Meu projeto']);
    assert.strictEqual(page.$('#project-name').textContent, 'Meu projeto');
    assert.strictEqual(storage.data.get(KEYS.script), script);
    assert.strictEqual(storage.data.has(KEYS.list), false, 'nothing is written until there is a second project');
    page.create('Outro');
    assert.strictEqual(page.screens(), '');
    page.add('mixer');
    assert.strictEqual(storage.data.get(KEYS.script), script, 'an older version still finds its data');
  });

  await check('projects keep their own script and drafts; history, favorites and language are shared', () => {
    const page = open();
    page.add('furnace');
    const second = page.create('Mundo novo');
    assert.strictEqual(page.$('#fu-in').value, '', 'the form of the other project does not come along');
    page.add('mixer');
    page.add('crusher');
    assert.strictEqual(page.screens(), 'mixer,crusher');
    page.app("setNavFavorites(['mixer'])");
    assert.strictEqual(page.app('loadHistory().length'), 3);
    page.app("Projects.open('default')");
    assert.strictEqual(page.screens(), 'furnace');
    page.nav('furnace');
    assert.strictEqual(page.$('#fu-in').value, 'minecraft:raw_iron');
    assert.strictEqual(page.app('loadHistory().length'), 3);
    // A reload in the same tab stays on the project.
    page.app(`Projects.open('${second}')`);
    const again = open({ storage: page.ctx.storage, session: page.ctx.session });
    assert.strictEqual(again.active(), second);
    assert.strictEqual(again.screens(), 'mixer,crusher');
    assert.strictEqual(again.app('navFavorites.has("mixer")'), true);
  });

  await check('switching saves what was just typed into the old project only', async () => {
    const page = open();
    page.nav('furnace');
    page.type('#fu-in', 'mod:typed bad');
    // Both the draft and the check are still pending.
    const second = page.create('B');
    await page.tick(2000);
    assert.strictEqual(page.$('#fu-in').value, '');
    assert.strictEqual(page.$$('.field-issue').length, 0);
    assert.strictEqual(page.json("Projects.load('drafts', 'default')").furnace.fields['#fu-in'], 'mod:typed bad');
    assert.strictEqual(page.json(`Projects.load('drafts', '${second}')`).furnace, undefined, 'nothing is written just by opening');
    page.type('#fu-in', 'mod:b');
    page.app("Projects.open('default')");
    await page.tick(2000);
    assert.strictEqual(page.$('#fu-in').value, 'mod:typed bad');
    assert.strictEqual(page.$$('.field-issue').length, 1);
    assert.strictEqual(page.json(`Projects.load('drafts', '${second}')`).furnace.fields['#fu-in'], 'mod:b');
  });

  await check('switching in the middle of a script edit ends the edit and keeps the draft from before', async () => {
    const page = open();
    page.add('furnace');
    page.type('#fu-in', 'mod:my_draft');
    const before = page.json('loadScript()');
    page.app('startEditScriptItem(loadScript()[0].id)');
    page.type('#fu-in', 'mod:half_edited');
    const second = page.create('B');
    await page.tick(2000);
    assert.strictEqual(page.app('editingScriptId'), null);
    assert.strictEqual(page.$('#btn-cancel-edit').hidden, true);
    assert.deepStrictEqual(page.json(`Projects.load('drafts', '${second}')`), {});
    page.app("Projects.open('default')");
    assert.strictEqual(page.$('#fu-in').value, 'mod:my_draft');
    assert.deepStrictEqual(page.json('loadScript()'), before);
  });

  await check('rename and delete, from the panel', () => {
    const page = open();
    const button = (action, id) => page.$$(`#project-list [data-action="${action}"]`).find(b => b.dataset.id === id);
    page.$('#btn-project').click();
    page.$('#btn-project-new').click();
    const id = page.active();
    assert.notStrictEqual(id, 'default');
    const input = page.$('.project-rename input');
    assert(input, 'a new project asks for its name');
    input.value = '  Meu projeto ';
    page.$('.project-rename').dispatchEvent(new page.ctx.Event('submit'));
    assert.deepStrictEqual(page.names(), ['Meu projeto', 'Meu projeto (2)']);
    assert.strictEqual(page.active(), id, 'the id does not follow the name');
    page.add('furnace');
    page.ctx.confirm = () => false;
    button('delete', id).click();
    assert.strictEqual(page.names().length, 2);
    let asked = '';
    page.ctx.confirm = (text) => { asked = text; return true; };
    button('delete', id).click();
    assert(asked.includes('Meu projeto (2)') && asked.includes('1 receita'), asked);
    assert.deepStrictEqual(page.names(), ['Meu projeto']);
    assert.strictEqual(page.active(), 'default');
    assert.strictEqual([...page.ctx.storage.data.keys()].some(key => key.includes(id)), false, 'its data is gone');
    // Deleting the last one leaves an empty project.
    page.add('mixer');
    button('delete', 'default').click();
    assert.deepStrictEqual(page.names(), ['Meu projeto']);
    assert.strictEqual(page.screens(), '');
    assert.deepStrictEqual(page.json('loadDrafts()'), {});
  });

  await check('a first project deleted here comes back if an older version writes to it', () => {
    const page = open();
    page.create('B');
    page.app("Projects.remove('default')");
    assert.deepStrictEqual(page.names(), ['B']);
    page.ctx.storage.data.set(KEYS.script, '[]');
    assert.deepStrictEqual(page.names(), ['Meu projeto', 'B']);
  });

  await check('two tabs with different projects do not write into each other', async () => {
    const storage = new SharedStorage();
    const one = open({ storage });
    const two = open({ storage });
    const second = two.create('B');
    one.nav('furnace');
    two.nav('furnace');
    one.type('#fu-in', 'mod:one');
    two.type('#fu-in', 'mod:two');
    await one.tick(1000);
    await two.tick(1000);
    one.add('mixer');
    two.add('crusher');
    assert.strictEqual(one.active(), 'default');
    assert.strictEqual(one.screens(), 'mixer');
    assert.strictEqual(two.screens(), 'crusher');
    assert.strictEqual(one.json("Projects.load('drafts', 'default')").furnace.fields['#fu-in'], 'mod:one');
    assert.strictEqual(one.json(`Projects.load('drafts', '${second}')`).furnace.fields['#fu-in'], 'mod:two');
    assert(one.names().includes('B'), 'both lists show every project');
    assert.strictEqual(one.app('Projects.openElsewhere()'), false);
  });

  await check('the same project in two tabs warns in both until one leaves', () => {
    const storage = new SharedStorage();
    const one = open({ storage });
    assert.strictEqual(one.app('Projects.openElsewhere()'), false);
    const two = open({ storage });
    for (const page of [one, two]) {
      assert.strictEqual(page.app('Projects.openElsewhere()'), true);
      assert(page.$('#btn-project').classList.contains('has-warning'));
      assert.deepStrictEqual(page.notices(), [page.t('project.twoTabs')]);
    }
    assert.strictEqual(one.toast(), one.t('project.twoTabsShort'));
    // A recipe added in one shows up in the other, so neither saves an old list over it.
    one.add('furnace');
    assert.strictEqual(two.$$('#script-list .history-item').length, 1);
    two.add('mixer');
    assert.strictEqual(one.screens(), 'furnace,mixer');
    two.create('B');
    assert.strictEqual(one.app('Projects.openElsewhere()'), false);
    assert.deepStrictEqual(one.notices(), []);
    two.app("Projects.open('default')");
    assert.strictEqual(one.app('Projects.openElsewhere()'), true);
    two.ctx.document.dispatchEvent(new two.ctx.Event('pagehide'));
    assert.strictEqual(one.app('Projects.openElsewhere()'), false);
  });

  await check('a project deleted in another tab closes here without coming back', async () => {
    const storage = new SharedStorage();
    const one = open({ storage });
    const id = one.create('B');
    const two = open({ storage });
    assert.strictEqual(two.active(), id, 'a new tab starts on the last project opened');
    two.nav('furnace');
    two.type('#fu-in', 'mod:late');
    one.app(`Projects.remove('${id}')`);
    assert.strictEqual(two.active(), 'default');
    assert.strictEqual(two.toast(), two.t('project.deletedElsewhere'));
    await two.tick(2000);
    two.ctx.document.dispatchEvent(new two.ctx.Event('pagehide'));
    assert.strictEqual([...storage.data.keys()].some(key => key.includes(id) && key !== 'kubejs-master-tool-tabs'), false);
  });

  await check('recipes.js opens again as the same forms, for every list and row count', () => {
    const page = open();
    for (const L of LISTS) {
      const least = L.min ?? L.needs ?? 1;
      for (const rows of [least, 5]) {
        page.create(`${L.screen} ${rows}`);
        page.app(`renderScreen('${L.screen}', {})`);
        if (L.prepare) page.app(L.prepare);
        page.$(`#${L.prefix}-example`).click();
        const list = page.$(L.list);
        while (list.children.length < rows) { page.$(L.add).click(); L.fill(list.children[list.children.length - 1]); }
        while (list.children.length > rows) list.children[list.children.length - 1].querySelector(L.del).click();
        page.$(`#${L.prefix}-generate`).click();
        const code = page.code();
        page.app('addToScript()');
        const built = page.app('buildScript()');
        const file = page.download();
        assert(file.startsWith(built), 'the script itself is the same as with Copy');
        assert(!built.includes('@kubejs-master-tool'), 'Copy stays clean');
        assert.strictEqual(file.slice(built.length).split('\n').length, 2, 'one extra line');
        assert.doesNotThrow(() => new vm.Script(file));

        page.openText(file, 'recipes.js');
        assert.strictEqual(page.notices().length, 1, page.notices().join());
        assert.strictEqual(page.app('buildScript()'), built);
        page.app('startEditScriptItem(loadScript()[0].id)');
        assert.strictEqual(page.app('currentScreen'), L.screen);
        assert.strictEqual(page.$(L.list).children.length, rows, `${L.screen} ${L.list} ${rows}`);
        page.$(`#${L.prefix}-generate`).click();
        assert.strictEqual(page.code(), code, `${L.screen} ${L.list} ${rows}`);
      }
    }
  });

  await check('recipes.js says when its code was edited by hand, and a plain script is refused clearly', () => {
    const page = open();
    page.add('furnace');
    page.add('mixer');
    const file = page.download();
    page.openText(file.replace('minecraft:raw_iron', 'minecraft:gold_ore'), 'recipes.js');
    assert.deepStrictEqual(page.notices(), [page.t('project.opened', { name: 'Meu projeto (2)', n: '2 receitas' }), page.t('project.edited', { file: 'recipes.js' })]);
    page.openText(`${file}\nconsole.log('mine')\n`, 'recipes.js');
    assert(page.notices().includes(page.t('project.edited', { file: 'recipes.js' })));
    // Line endings changed by git or an editor are not edits.
    page.openText(file.replace(/\n/g, '\r\n'), 'recipes.js');
    assert(!page.notices().includes(page.t('project.edited', { file: 'recipes.js' })));
    const before = page.names();
    page.openText(page.app('buildScript()'), 'mine.js');
    assert.deepStrictEqual(page.notices(), [page.t('project.noForms', { file: 'mine.js' })]);
    page.openText(`${page.app('buildScript()')}//@kubejs-master-tool {"version":1,`, 'cut.js');
    assert.deepStrictEqual(page.notices(), [page.t('project.badFile', { file: 'cut.js' })]);
    assert.deepStrictEqual(page.names(), before);
  });

  await check('nothing in a project can break out of the comment line', () => {
    const page = open();
    page.add('furnace');
    const nasty = '\u2028\u2029\u0085\n\r*/ evil() //\\u000aevil()\u00e9\ud83d\ude00';
    page.ctx.nasty = nasty;
    page.app('Projects.save("script", loadScript().map(e => ({ ...e, snapshot: { ...e.snapshot, fields: { ...e.snapshot.fields, "#fu-in": nasty } } })))');
    page.app('Projects.setPack(Projects.current().id, nasty)');
    const file = page.download();
    const line = file.trimEnd().split('\n').pop();
    assert(line.startsWith('//@kubejs-master-tool {'));
    assert(/^[\x20-\x7e]+$/.test(line), 'plain ASCII');
    const ran = [];
    vm.runInNewContext(file, { evil: () => ran.push('evil'), ServerEvents: { recipes: fn => fn({ smelting: () => ran.push('recipe') }) } });
    assert.deepStrictEqual(ran, ['recipe']);
    page.openText(file, 'recipes.js');
    assert.strictEqual(page.app('loadScript()[0].snapshot.fields["#fu-in"]'), nasty);
  });

  await check('a project file holds one project and always opens as a new one', () => {
    const page = open({ pack: 'Pack A' });
    page.add('furnace');
    page.nav('mixer');
    page.type('#mx-out', 'mod:draft');
    page.app("Projects.rename(Projects.current().id, 'Magia & Aço')");
    page.app('ProjectPanel.saveProject()');
    const file = JSON.parse(page.files.pop());
    assert.strictEqual(file.format, 'kubejs-master-tool-project');
    assert.strictEqual(file.history, undefined);
    assert.strictEqual(file.project.drafts.mixer.fields['#mx-out'], 'mod:draft', 'what was just typed is in the file');
    // Fields a later version might add.
    file.version = 7;
    file.later = { any: 1 };
    file.project.files = [{ path: 'a.js' }];
    file.project.script[0].later = true;
    page.openText(JSON.stringify(file), 'x.kubejs-project.json');
    assert.deepStrictEqual(page.names(), ['Magia & Aço', 'Magia & Aço (2)']);
    assert.strictEqual(page.screens(), 'furnace');
    assert.strictEqual(page.app('Projects.current().pack'), 'Pack A');
    assert.deepStrictEqual(page.notices(), [page.t('project.opened', { name: 'Magia & Aço (2)', n: '1 receita' }), page.t('project.newer', { file: 'x.kubejs-project.json' })]);
    page.nav('mixer');
    assert.strictEqual(page.$('#mx-out').value, 'mod:draft');
  });

  await check('a full backup brings every project back, and shared data only when asked', () => {
    const page = open();
    page.add('furnace');
    page.create('B');
    page.add('mixer');
    page.app("setNavFavorites(['mixer'])");
    page.$('.lang-btn[data-lang="en"]').click();
    page.app('ProjectPanel.saveBackup()');
    const text = page.files.pop();
    const backup = JSON.parse(text);
    assert.strictEqual(backup.version, 2);
    assert.deepStrictEqual(backup.projects.map(p => p.script.length), [1, 1]);

    const other = open();
    other.add('crusher');
    other.openText(text, 'backup.json');
    assert.deepStrictEqual(other.names(), ['Meu projeto', 'My project', 'B']);
    assert.strictEqual(other.json("Projects.load('script', 'default')").length, 1, 'the existing project is untouched');
    assert.strictEqual(other.screens(), 'furnace');
    assert.strictEqual(other.app('lang'), 'pt');
    assert.strictEqual(other.app('loadHistory().length'), 1);
    assert.strictEqual(other.app('navFavorites.size'), 0);
    // The offer survives closing the panel.
    other.app('ProjectPanel.close()');
    other.$('#btn-project').click();
    other.$('[data-action="addShared"]').click();
    assert.strictEqual(other.app('lang'), 'en');
    assert.strictEqual(other.ctx.localStorage.getItem('kubejs-master-tool-lang'), 'en');
    assert.strictEqual(other.app("loadHistory().map(e => e.screen).join()"), 'crusher,mixer,furnace');
    assert.strictEqual(other.app('navFavorites.has("mixer")'), true);
    assert.strictEqual(other.$('[data-action="addShared"]'), null);
  });

  await check('a backup from before projects opens during an edit without touching what is here', async () => {
    const page = open();
    page.add('furnace');
    page.type('#fu-in', 'mod:my_draft');
    page.app('startEditScriptItem(loadScript()[0].id)');
    const old = {
      version: 1, lang: 'en', favorites: ['mixer'], collapsed: [], history: [],
      script: [{ id: 'x', screen: 'mixer', registry: '', code: '  event.old()' }],
      drafts: { furnace: { fields: { '#fu-in': 'mod:imported' }, lists: {}, order: {}, shaped: null } }
    };
    page.openText(JSON.stringify(old), 'kubejs-master-tool-backup.json');
    await page.tick(1000);
    assert.deepStrictEqual(page.names(), ['Meu projeto', 'kubejs-master-tool-backup']);
    assert.strictEqual(page.$('#fu-in').value, 'mod:imported');
    assert.strictEqual(page.app('buildScript()'), 'ServerEvents.recipes(event => {\n  event.old()\n})\n');
    assert.strictEqual(page.app('lang'), 'pt');
    page.app("Projects.open('default')");
    assert.strictEqual(page.$('#fu-in').value, 'mod:my_draft');
    assert.strictEqual(page.screens(), 'furnace');
  });

  await check('opened files are data: wrong types are dropped and nothing becomes HTML', () => {
    const page = open();
    const html = '<img src=x onerror=alert(1)>';
    const elements = () => page.$$('img').length;
    const hostile = {
      project: {
        name: html, pack: html,
        script: [
          { id: '"><b>', screen: html, registry: "x', evil()", code: '  event.a()', snapshot: { fields: { '#sh-out': { evil: 1 }, '#sh-qty': html }, lists: { '#sl-list': 1e12, x: 'y' }, shaped: { keys: [html, 'B', 'C', 'D', 'E'], grid: [[html, 'A']], keyValues: { [html]: html, A: { value: html } } } } },
          { screen: 'constructor', code: '  event.b()', snapshot: {} },
          { screen: 'shaped', code: 5 }, null, 'x', { code: '  ' }
        ],
        drafts: JSON.parse(`{ "__proto__": { "fields": {} }, "constructor": { "fields": {} }, "nope": {}, "mechanicalCrafting": { "fields": { "#mc-key-count": "1e15", "#mc-cells": "${html.replace(/"/g, '')}" } }, "shaped": 7 }`)
      }
    };
    page.openText(JSON.stringify(hostile), html);
    const entries = page.json('loadScript()');
    assert.deepStrictEqual(entries.map(e => e.code), ['  event.a()', '  event.b()']);
    assert.strictEqual(entries[0].registry, '');
    assert.notStrictEqual(entries[0].id, '"><b>');
    assert.strictEqual(entries[1].screen, '');
    assert.deepStrictEqual(entries[0].snapshot.shaped.keys, 'ABCDEFGH'.split(''));
    assert.deepStrictEqual(entries[0].snapshot.shaped.grid[0], [' ', 'A', ' ']);
    assert.deepStrictEqual(Object.keys(page.json('loadDrafts()')), ['mechanicalCrafting']);
    page.nav('mechanicalCrafting');
    page.app('renderScript()');
    page.app(`Projects.save('script', loadScript().map(e => ({ ...e, screen: 'shaped' })))`);
    page.app('startEditScriptItem(loadScript()[0].id)');
    page.app('ProjectPanel.render()');
    assert.strictEqual(elements(), 0);
    assert(page.$('#project-list').textContent.includes(html), 'shown as text');
    for (const bad of ['', '{', '[]', '{}', '{"project":3}', '{"projects":[]}', '{"projects":[1]}', 'null', '//@kubejs-master-tool 5', '//@kubejs-master-tool {}']) {
      const before = page.names().length;
      page.openText(bad, 'bad');
      assert.strictEqual(page.names().length, before, bad);
      assert.strictEqual(page.$('#project-notices .pack-notice').classList.contains('pack-notice-error'), true, bad);
    }
  });

  await check('without room for a file nothing changes and nothing is left behind', () => {
    const page = open();
    page.add('furnace');
    page.create('B');
    page.app('ProjectPanel.saveBackup()');
    const text = page.files.pop();
    const keys = () => [...page.ctx.storage.data.keys()].filter(k => k !== 'kubejs-master-tool-tabs').sort();
    const before = keys();
    const names = page.names();
    // Room for the first project of the file, not for the second.
    const real = page.ctx.localStorage.setItem;
    let writes = 0;
    page.ctx.localStorage.setItem = (key, value) => { if (/:p/.test(key) && ++writes > 2) throw new Error('quota'); real(key, value); };
    page.openText(text, 'backup.json');
    page.ctx.localStorage.setItem = real;
    assert.deepStrictEqual(page.notices(), [page.t('project.noRoom', { file: 'backup.json' })]);
    assert.deepStrictEqual(page.names(), names);
    assert.deepStrictEqual(keys(), before);
    assert.strictEqual(page.$('#storage-note').hidden, true);
  });

  await check('a project remembers its modpack and says when another one is loaded', () => {
    const page = open({ pack: 'Pack A' });
    assert.strictEqual(page.app('Projects.current().pack'), undefined || '');
    page.add('furnace');
    assert.strictEqual(page.app('Projects.current().pack'), 'Pack A');
    page.loaded.label = 'Pack B';
    page.app('ProjectPanel.packImported()');
    assert.strictEqual(page.app('Projects.current().pack'), 'Pack A', 'a project with recipes keeps its own');
    assert.deepStrictEqual(page.notices(), [page.t('project.otherPack', { made: 'Pack A', loaded: 'Pack B' })]);
    page.$('[data-action="usePack"]').click();
    assert.strictEqual(page.app('Projects.current().pack'), 'Pack B');
    assert.deepStrictEqual(page.notices(), []);
    page.create('Vazio');
    page.loaded.label = 'Pack C';
    page.app('ProjectPanel.packImported()');
    assert.strictEqual(page.app('Projects.current().pack'), 'Pack C', 'an empty one follows the import');
    page.loaded.label = null;
    page.app("Projects.open('default')");
    assert.deepStrictEqual(page.notices(), [], 'no modpack loaded is not another modpack');
  });

  console.log(`\n${passed} tests passed.`);
})().catch((err) => { console.error(err); process.exit(1); });
