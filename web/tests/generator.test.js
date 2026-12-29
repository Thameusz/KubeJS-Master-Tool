/**
 * Automated tests for the KubeJS Master Tool generator.
 * Run with: node web/tests/generator.test.js
 * No external dependencies: uses a minimal DOM shim to drive web/app.js.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const APP_SRC = fs.readFileSync(path.join(ROOT, 'app.js'), 'utf8');
const HTML_SRC = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* ------------------------------------------------------------------ */
/* Minimal DOM shim                                                   */
/* ------------------------------------------------------------------ */
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr']);

function decodeEntities(s) {
  return s
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

class FakeEvent {
  constructor(type) {
    this.type = type;
    this.target = null;
    this.defaultPrevented = false;
    this._stop = false;
    this._stopImm = false;
  }
  preventDefault() { this.defaultPrevented = true; }
  stopPropagation() { this._stop = true; }
  stopImmediatePropagation() { this._stopImm = true; }
}

class FakeClassList {
  constructor(el) { this.el = el; }
  _set() {
    if (!this.el._classes) this.el._classes = new Set((this.el.getAttribute('class') || '').split(/\s+/).filter(Boolean));
    return this.el._classes;
  }
  add(...names) { names.forEach(n => this._set().add(n)); this.el._syncClass(); }
  remove(...names) { names.forEach(n => this._set().delete(n)); this.el._syncClass(); }
  contains(name) { return this._set().has(name); }
  toggle(name, force) {
    const has = this.contains(name);
    const next = force === undefined ? !has : Boolean(force);
    if (next) this._set().add(name); else this._set().delete(name);
    this.el._syncClass();
    return next;
  }
}

class FakeElement {
  constructor(tagName, attrs = {}) {
    this.tagName = tagName.toUpperCase();
    this.attributes = new Map(Object.entries(attrs));
    this.childNodes = [];
    this.parentElement = null;
    this._listeners = new Map();
    this._text = '';
    this._classes = null;
    this.classList = new FakeClassList(this);
    this.dataset = {};
    this.hidden = this.attributes.has('hidden');
    this.value = this.attributes.get('value') || '';
    this.checked = this.attributes.has('checked');
    for (const [k, v] of this.attributes) {
      if (k.startsWith('data-')) {
        const prop = k.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
        this.dataset[prop] = v;
      }
    }
  }

  get type() { return this.attributes.get('type') || ''; }
  get id() { return this.attributes.get('id') || ''; }
  set id(v) { this.setAttribute('id', v); }
  get className() { return this.getAttribute('class') || ''; }
  set className(v) { this.setAttribute('class', v); }
  get lang() { return this.attributes.get('lang') || ''; }
  set lang(v) { this.setAttribute('lang', v); }

  getAttribute(name) {
    if (name === 'class' && this._classes) return [...this._classes].join(' ');
    return this.attributes.has(name) ? this.attributes.get(name) : null;
  }
  hasAttribute(name) { return this.attributes.has(name); }
  setAttribute(name, value) {
    const v = String(value);
    if (name === 'class') this._classes = new Set(v.split(/\s+/).filter(Boolean));
    this.attributes.set(name, v);
    if (name.startsWith('data-')) {
      const prop = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      this.dataset[prop] = v;
    }
    if (name === 'hidden') this.hidden = true;
  }
  removeAttribute(name) {
    this.attributes.delete(name);
    if (name.startsWith('data-')) {
      const prop = name.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      delete this.dataset[prop];
    }
    if (name === 'hidden') this.hidden = false;
  }
  _syncClass() { this.attributes.set('class', [...this._classes].join(' ')); }

  get children() { return this.childNodes.filter(n => n instanceof FakeElement); }
  get firstChild() { return this.childNodes[0] || null; }
  get previousElementSibling() {
    if (!this.parentElement) return null;
    const list = this.parentElement.children;
    return list[list.indexOf(this) - 1] || null;
  }
  get nextElementSibling() {
    if (!this.parentElement) return null;
    const list = this.parentElement.children;
    return list[list.indexOf(this) + 1] || null;
  }

  get textContent() {
    if (this.childNodes.length) {
      return this.childNodes.map(n => n instanceof FakeElement ? n.textContent : n).join('');
    }
    return this._text;
  }
  set textContent(value) {
    this.childNodes = [];
    this._text = String(value);
  }
  get innerHTML() {
    return this.childNodes.map(n => {
      if (!(n instanceof FakeElement)) return escapeText(n);
      const attrs = [...n.attributes].map(([k, v]) => ` ${k}="${escapeAttr(v)}"`).join('');
      return `<${n.tagName.toLowerCase()}${attrs}>${n.innerHTML}</${n.tagName.toLowerCase()}>`;
    }).join('');
  }
  set innerHTML(html) {
    this.childNodes = [];
    this._text = '';
    for (const node of [...parseHTML(String(html))]) {
      if (typeof node === 'string') {
        const last = this.childNodes[this.childNodes.length - 1];
        if (typeof last === 'string') this.childNodes[this.childNodes.length - 1] += node;
        else this.childNodes.push(node);
      } else this.appendChild(node);
    }
    for (const selNode of this.querySelectorAll('select')) {
      const selected = selNode.querySelector('option[selected]') || selNode.querySelector('option');
      if (selected) selNode.value = selected.getAttribute('value') ?? selected.textContent.trim();
    }
  }

  appendChild(node) {
    if (node.parentElement) node.remove();
    node.parentElement = this;
    this.childNodes.push(node);
    return node;
  }
  insertBefore(node, ref) {
    if (!ref) return this.appendChild(node);
    if (node.parentElement) node.remove();
    const idx = this.childNodes.indexOf(ref);
    if (idx < 0) return this.appendChild(node);
    node.parentElement = this;
    this.childNodes.splice(idx, 0, node);
    return node;
  }
  remove() {
    if (!this.parentElement) return;
    const idx = this.parentElement.childNodes.indexOf(this);
    if (idx >= 0) this.parentElement.childNodes.splice(idx, 1);
    this.parentElement = null;
  }

  addEventListener(type, fn, options) {
    if (!this._listeners.has(type)) this._listeners.set(type, []);
    this._listeners.get(type).push({ fn, capture: Boolean(options === true || (options && options.capture)) });
  }
  dispatchEvent(event) {
    event.target = this;
    const path = [];
    for (let n = this; n; n = n.parentElement) path.push(n);
    const root = path[path.length - 1];
    if (root._doc) path.push(root._doc);
    const invoke = (node, capture) => {
      for (const item of (node._listeners?.get(event.type) || [])) {
        if (item.capture !== capture || event._stopImm) continue;
        item.fn.call(node, event);
        if (event._stopImm) break;
      }
    };
    for (let i = path.length - 1; i >= 0 && !event._stop; i--) invoke(path[i], true);
    for (let i = 0; i < path.length && !event._stop; i++) invoke(path[i], false);
    return !event.defaultPrevented;
  }
  click() { this.dispatchEvent(new FakeEvent('click')); }
  focus() { if (this._doc) this._doc.activeElement = this; }

  closest(selector) {
    for (let n = this; n; n = n.parentElement) {
      if (n instanceof FakeElement && matchesSelector(n, selector)) return n;
    }
    return null;
  }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
  querySelectorAll(selector) {
    const out = [];
    const walk = (node) => {
      for (const child of node.children) {
        if (matchesSelector(child, selector)) out.push(child);
        walk(child);
      }
    };
    walk(this);
    return out;
  }
}

function escapeText(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function escapeAttr(s) { return escapeText(s).replace(/"/g, '&quot;'); }

function parseHTML(html) {
  const root = new FakeElement('fragment');
  const wrapper = new FakeElement('fragment');
  root.appendChild(wrapper);
  const stack = [root, wrapper];
  const tagRe = /<(\/?)([a-zA-Z][\w:-]*)([^>]*?)(\/?)>/g;
  let last = 0, m;
  const addText = (chunk) => {
    const text = decodeEntities(chunk);
    if (!text) return;
    const parent = stack[stack.length - 1];
    if (parent === root) return;
    if (parent.childNodes.length && typeof parent.childNodes[parent.childNodes.length - 1] === 'string') {
      parent.childNodes[parent.childNodes.length - 1] += text;
    } else parent.childNodes.push(text);
  };
  while ((m = tagRe.exec(html))) {
    addText(html.slice(last, m.index));
    last = tagRe.lastIndex;
    const [, closing, tag, attrStr, selfClose] = m;
    const name = tag.toLowerCase();
    if (closing) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tagName === name.toUpperCase()) { stack.length = i; break; }
      }
      continue;
    }
    const attrs = {};
    const attrRe = /([a-zA-Z_:][\w:.-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;
    let a;
    while ((a = attrRe.exec(attrStr))) {
      attrs[a[1]] = decodeEntities(a[2] ?? a[3] ?? a[4] ?? '');
    }
    const el = new FakeElement(name, attrs);
    stack[stack.length - 1].appendChild(el);
    if (!selfClose && !VOID.has(name)) stack.push(el);
  }
  addText(html.slice(last));
  return wrapper.childNodes;
}

function matchesCompound(el, comp) {
  const re = /([#.]?[\w-]+|\[[^\]]+\])/g;
  let m;
  while ((m = re.exec(comp))) {
    const tok = m[1];
    if (tok[0] === '#') { if (el.id !== tok.slice(1)) return false; }
    else if (tok[0] === '.') { if (!el.classList.contains(tok.slice(1))) return false; }
    else if (tok[0] === '[') {
      const am = tok.match(/^\[([\w-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\]]*)))?\]$/);
      if (!am || !el.hasAttribute(am[1])) return false;
      const val = am[2] ?? am[3] ?? am[4];
      if (val !== undefined && el.getAttribute(am[1]) !== val) return false;
    } else if (el.tagName.toLowerCase() !== tok.toLowerCase()) return false;
  }
  return true;
}

function matchesSelector(el, selector) {
  return selector.split(',').some(part => {
    const comps = part.trim().split(/\s+/).filter(Boolean);
    if (!comps.length || !matchesCompound(el, comps[comps.length - 1])) return false;
    let idx = comps.length - 2;
    let anc = el.parentElement;
    while (idx >= 0) {
      while (anc && !matchesCompound(anc, comps[idx])) anc = anc.parentElement;
      if (!anc) return false;
      anc = anc.parentElement;
      idx--;
    }
    return true;
  });
}

class FakeDocument {
  constructor() {
    this.documentElement = new FakeElement('html');
    this.documentElement._doc = this;
    this.documentElement.style = { setProperty() {} };
    this.body = new FakeElement('body');
    this.documentElement.appendChild(this.body);
    this.readyState = 'complete';
    this.activeElement = null;
    this._listeners = new Map();
  }
  addEventListener(type, fn, options) {
    if (!this._listeners.has(type)) this._listeners.set(type, []);
    this._listeners.get(type).push({ fn, capture: Boolean(options === true || (options && options.capture)) });
  }
  dispatchEvent(event) {
    event.target = this;
    for (const item of (this._listeners.get(event.type) || [])) {
      if (event._stopImm) break;
      item.fn.call(this, event);
    }
  }
  createElement(tag) {
    const el = new FakeElement(tag);
    el._doc = this;
    // mark subtree as attached to document for closest()/dispatchEvent()
    const mark = (n) => { n._doc = this; n.children.forEach(mark); };
    const origAppend = el.appendChild.bind(el);
    el.appendChild = (node) => { origAppend(node); mark(node); return node; };
    return el;
  }
  querySelector(sel) { return this.documentElement.querySelector(sel); }
  querySelectorAll(sel) { return this.documentElement.querySelectorAll(sel); }
}

function createSandbox() {
  const document = new FakeDocument();
  const bodyMatch = HTML_SRC.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  assert(bodyMatch, 'index.html must contain a <body>');
  document.body.innerHTML = bodyMatch[1];
  const markDoc = (el) => { el._doc = document; el.children.forEach(markDoc); };
  markDoc(document.documentElement);

  const store = new Map();
  const localStorage = {
    getItem: k => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
    removeItem: k => store.delete(k),
    clear: () => store.clear()
  };

  const sandbox = {
    document,
    localStorage,
    navigator: { clipboard: { writeText: async () => {} } },
    setTimeout: () => 0,
    clearTimeout: () => {},
    Blob: class Blob { constructor(parts) { this.parts = parts; } },
    URL: { createObjectURL: () => 'blob:fake', revokeObjectURL: () => {} },
    Event: FakeEvent,
    console
  };
  sandbox.window = sandbox;
  sandbox.addEventListener = (type, fn) => document.addEventListener(type, fn);
  vm.createContext(sandbox);
  vm.runInContext(APP_SRC, sandbox, { filename: 'app.js' });
  return sandbox;
}

/* ------------------------------------------------------------------ */
/* Tests                                                              */
/* ------------------------------------------------------------------ */
let passed = 0;
function check(name, fn) {
  fn();
  passed++;
  console.log(`  ok  ${name}`);
}

console.log('KubeJS Master Tool - generator tests\n');

const ctx = createSandbox();
const app = (expr) => vm.runInContext(expr, ctx);
const $ = (sel) => ctx.document.querySelector(sel);
const $$ = (sel) => ctx.document.querySelectorAll(sel);

check('app.js parses and initializes', () => {
  assert.strictEqual($('#screen-title').textContent.trim(), 'Receita Crafting Table (Vanilla)');
});

check('PT/EN translation keys match', () => {
  const I18N = app('I18N');
  const pt = Object.keys(I18N.pt).sort();
  const en = Object.keys(I18N.en).sort();
  assert.deepStrictEqual(en, pt, 'PT and EN key sets must be identical');
  assert(pt.length > 200, 'expected a complete translation table');
});

check('every nav item has a screen, translations, example, generate and clear button', () => {
  const SCREENS = app('SCREENS');
  const I18N = app('I18N');
  const screens = $$('.nav-item').map(b => b.dataset.screen);
  assert(screens.includes('emptying'), 'Item Drain (create:emptying) screen must be available');
  assert(!screens.includes('shapeless'), 'Shapeless must be merged into the Crafting Table tab');
  const def = SCREENS[screens[0]];
  assert(def, 'SCREENS must be defined');
  for (const key of screens) {
    const screen = SCREENS[key];
    assert(screen, `missing screen definition: ${key}`);
    for (const prop of ['label', 'title', 'desc', 'badge']) {
      assert(I18N.pt[screen[prop]] && I18N.en[screen[prop]], `missing ${prop} translation for ${key}`);
    }
  }
});

function clickExampleFor(screenKey) {
  $(`.nav-item[data-screen="${screenKey}"]`).click();
  $('.actions .btn-secondary').click();
  return $('#code-output-text').textContent.trim();
}

const expectedMethods = {
  shaped: 'event.shaped(',
  furnace: 'event.smelting(',
  blasting: 'event.blasting(',
  stonecutting: 'event.stonecutting(',
  smithing: 'event.smithing(',
  mechanicalCrafting: 'event.recipes.create.mechanical_crafting(',
  mixer: 'event.recipes.create.mixing(',
  compacting: 'event.recipes.create.compacting(',
  crusher: 'event.recipes.create.crushing(',
  milling: 'event.recipes.create.milling(',
  cutting: 'event.recipes.create.cutting(',
  filling: 'event.recipes.create.filling(',
  emptying: "type: 'create:emptying'",
  sandpaper: 'event.recipes.create.sandpaper_polishing(',
  splashing: 'event.recipes.create.splashing(',
  haunting: 'event.recipes.create.haunting(',
  itemApplication: 'event.recipes.create.item_application(',
  deployer: 'event.recipes.create.deploying(',
  pressing: 'event.recipes.create.pressing(',
  sequenced: 'event.recipes.create.sequenced_assembly(',
  remove: 'event.remove(',
  replace: 'event.replaceInput('
};

check('all 22 vanilla/Create screens generate valid KubeJS snippets (PT)', () => {
  for (const [key, method] of Object.entries(expectedMethods)) {
    const code = clickExampleFor(key);
    assert(code.includes(method), `${key}: expected ${method}, got:\n${code}\ntoast: ${$('#toast-msg').textContent}`);
    assert(!/\bundefined\b|\bNaN\b/.test(code), `${key}: invalid value in generated code`);
    assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `${key}: invalid JavaScript`);
    assert.strictEqual($('.actions .js-clear-screen').textContent.trim(), 'Limpar', `${key}: missing Clear button`);
  }
});

check('all 22 vanilla/Create screens generate valid KubeJS snippets (EN)', () => {
  $('.lang-btn[data-lang="en"]').click();
  for (const [key, method] of Object.entries(expectedMethods)) {
    const code = clickExampleFor(key);
    assert(code.includes(method), `${key}: expected ${method}, got:\n${code}`);
    assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `${key}: invalid JavaScript`);
    assert.strictEqual($('.actions .js-clear-screen').textContent.trim(), 'Clear', `${key}: missing Clear button`);
  }
  $('.lang-btn[data-lang="pt"]').click();
});

check('Shaped key # toggle generates tag', () => {
  clickExampleFor('shaped');
  $('#sh-tag-A').checked = true;
  $('#sh-generate').click();
  assert($('#code-output-text').textContent.includes("A: '#minecraft:stick'"));
  $('#sh-tag-A').checked = false;
});

check('Crafting Table switches between shaped and shapeless and preserves drafts', () => {
  const shapedCode = clickExampleFor('shaped');
  assert(shapedCode.includes('event.shaped('));
  $('#sh-type').value = 'shapeless';
  $('#sh-type').dispatchEvent(new ctx.Event('change'));
  assert.strictEqual($('#sh-shaped-section').hidden, true);
  assert.strictEqual($('#sh-shapeless-section').hidden, false);
  const shapelessCode = clickExampleFor('shaped');
  assert(shapelessCode.includes('event.shapeless('));
  assert(shapelessCode.includes("'minecraft:oak_planks'"));
  assert(shapelessCode.includes("'minecraft:stick'"));

  $('#sl-add').click();
  const rows = $$('#sl-list .ing-row');
  rows[rows.length - 1].querySelector('.sl-val').value = 'minecraft:string';
  app('saveDraft("shaped")');
  $('.nav-item[data-screen="furnace"]').click();
  $('.nav-item[data-screen="shaped"]').click();
  assert.strictEqual($('#sh-type').value, 'shapeless');
  assert.strictEqual($('#sh-shapeless-section').hidden, false);
  assert.strictEqual($$('#sl-list .ing-row').length, 3);
  assert.strictEqual($$('#sl-list .ing-row')[2].querySelector('.sl-val').value, 'minecraft:string');
  $('#sh-generate').click();
  assert($('#code-output-text').textContent.includes("'minecraft:string'"));
});

check('legacy Shapeless entries remain loadable after the tab merge', () => {
  app('renderScreen("shapeless")');
  $('.actions .btn-secondary').click();
  assert($('#code-output-text').textContent.includes('event.shapeless('));
  $('.nav-item[data-screen="shaped"]').click();
});

check('validation rejects bad IDs, quantities, chances and amounts', () => {
  clickExampleFor('shaped');
  $('#sh-out').value = 'invalid item';
  $('#sh-generate').click();
  assert($('#sh-out').classList.contains('input-error'));
  $('#sh-out').value = 'minecraft:chest';
  $('#sh-qty').value = '0';
  $('#sh-generate').click();
  assert($('#sh-qty').classList.contains('input-error'));
  $('#sh-qty').value = '1';

  clickExampleFor('crusher');
  $('.cr-chance').value = '2';
  $('#cr-generate').click();
  assert($('.cr-chance').classList.contains('input-error'));

  clickExampleFor('filling');
  $('#fl-mb').value = '-1';
  $('#fl-generate').click();
  assert($('#fl-mb').classList.contains('input-error'));
});

check('script builder wraps recipes in ServerEvents.recipes and downloads .js', () => {
  ctx.localStorage.clear();
  clickExampleFor('shaped');
  $('#btn-add-script').click();
  clickExampleFor('furnace');
  $('#btn-add-script').click();
  $('#btn-add-script').click(); // duplicate ignored
  const built = app('buildScript()');
  assert(built.startsWith('ServerEvents.recipes(event => {\n'));
  assert(built.trimEnd().endsWith('})'));
  assert.strictEqual(built.split('  event.').length - 1, 2, 'expected exactly 2 recipes');
  assert.doesNotThrow(() => new vm.Script(built), 'script must be valid JavaScript');
  $('#btn-script').click();
  assert.strictEqual($$('#script-list .history-item').length, 2);
  $('#btn-script-clear').click();
  assert.strictEqual(app('loadScript()').length, 0);
});

check('clear button resets fields and removes draft', () => {
  clickExampleFor('filling');
  assert(app("loadDraft('filling')") !== null);
  $('.js-clear-screen').click();
  assert.strictEqual($('#fl-out').value, '');
  assert.strictEqual(app("loadDraft('filling')"), null);
  assert($('#code-output-text').textContent.startsWith('//'));
});

check('blasting screen supports smoking and campfireCooking', () => {
  clickExampleFor('blasting');
  $('#bl-type').value = 'smoking';
  $('#bl-generate').click();
  assert($('#code-output-text').textContent.includes('event.smoking('));
  $('#bl-type').value = 'campfireCooking';
  $('#bl-generate').click();
  const code = $('#code-output-text').textContent;
  assert(code.includes('event.campfireCooking('));
  assert.doesNotThrow(() => new vm.Script('ServerEvents.recipes(event => {\n' + code + '\n})'));
});

check('script reorder and backup export/import work', () => {
  ctx.localStorage.clear();
  app("setNavFavorites(['shaped', 'aeCharger'])");
  app("setNavCollapsed(['mek', 'util'])");
  clickExampleFor('shaped');
  $('#btn-add-script').click();
  clickExampleFor('furnace');
  $('#btn-add-script').click();
  assert.strictEqual(app('loadScript().map(e => e.screen)').join(','), 'shaped,furnace');
  const ids = app('loadScript().map(e => e.id)');
  app('moveScriptItem(' + JSON.stringify(ids[1]) + ', -1)');
  assert.strictEqual(app('loadScript().map(e => e.screen)').join(','), 'furnace,shaped');
  let downloaded = null;
  const origCreate = ctx.document.createElement.bind(ctx.document);
  ctx.document.createElement = (tag) => {
    const el = origCreate(tag);
    if (String(tag).toLowerCase() === 'a') {
      const _click = el.click.bind(el);
      el.click = () => { downloaded = el.download; _click(); };
    }
    return el;
  };
  ctx.Blob = class Blob { constructor(parts, opts) { this.parts = parts; this.type = opts && opts.type || ''; } };
  const blobs = [];
  ctx.URL = { createObjectURL: (b) => { blobs.push(b); return 'blob:test'; }, revokeObjectURL: () => {} };
  app('exportBackup()');
  assert.strictEqual(downloaded, 'kubejs-master-tool-backup.json');
  const backup = JSON.parse(blobs[blobs.length - 1].parts.join(''));
  assert.strictEqual(backup.version, 1);
  assert.strictEqual(backup.script.length, 2);
  assert(backup.history.length >= 1);
  assert.deepStrictEqual(backup.favorites.sort(), ['aeCharger', 'shaped']);
  assert.deepStrictEqual(backup.collapsed.sort(), ['mek', 'util']);
  ctx.localStorage.clear();
  app('setNavFavorites([])');
  app('setNavCollapsed([])');
  app('saveScript([])');
  app("localStorage.setItem('kubejs-master-tool-history','[]')");
  ctx.FileReader = class { readAsText() { this.onload(); } get result() { return JSON.stringify(backup); } };
  app('importBackupFile({})');
  assert.strictEqual(app('loadScript().length'), 2);
  assert.strictEqual(app('loadScript().map(e => e.screen)').join(','), 'furnace,shaped');
  assert(app('loadHistory().length') >= 1);
  assert.strictEqual(app('[...navFavorites].sort().join(",")'), 'aeCharger,shaped');
  assert.strictEqual(app('[...navCollapsed].sort().join(",")'), 'mek,util');
  app('setNavFavorites([])');
  app('setNavCollapsed([])');
  ctx.FileReader = class { readAsText() { this.result = 'not json'; this.onload(); } };
  app('importBackupFile({})');
  assert($('#toast-msg').textContent.length > 0);
});

check('editing a script recipe updates it in place without duplicating or reordering', () => {
  ctx.localStorage.clear();
  clickExampleFor('furnace');
  $('#btn-add-script').click();
  clickExampleFor('shaped');
  $('#btn-add-script').click();
  const ids = app('loadScript().map(e => e.id)');
  const shapedCode = app('loadScript()[1].code');
  app('startEditScriptItem(' + JSON.stringify(ids[0]) + ')');
  assert.strictEqual(app('currentScreen'), 'furnace');
  assert.strictEqual($('#btn-add-script span[data-i18n]').textContent, 'Atualizar no script');
  assert.strictEqual($('#btn-cancel-edit').hidden, false);
  $('#fu-out').value = 'minecraft:gold_ingot';
  $('#fu-generate').click();
  $('#btn-add-script').click();
  const list = app('loadScript()');
  assert.strictEqual(list.length, 2);
  assert.strictEqual(list[0].id, ids[0]);
  assert(list[0].code.includes('minecraft:gold_ingot'));
  assert.strictEqual(list[1].code, shapedCode);
  assert.strictEqual($('#btn-add-script span[data-i18n]').textContent, 'Adicionar ao script');
  assert.strictEqual($('#btn-cancel-edit').hidden, true);
  app('startEditScriptItem(' + JSON.stringify(ids[1]) + ')');
  app('cancelScriptEdit()');
  assert.strictEqual($('#btn-add-script span[data-i18n]').textContent, 'Adicionar ao script');
});

check('history filter narrows entries by recipe type', () => {
  ctx.localStorage.clear();
  clickExampleFor('shaped');
  clickExampleFor('furnace');
  $('#fu-out').value = 'minecraft:gold_ingot';
  $('#fu-generate').click();
  $('#btn-history').click();
  assert.strictEqual($$('#history-list .history-item').length, 3);
  assert.strictEqual($$('#history-filter option').length, 3);
  $('#history-filter').value = 'furnace';
  $('#history-filter').dispatchEvent(new ctx.Event('change'));
  assert.strictEqual($$('#history-list .history-item').length, 2);
  $('.lang-btn[data-lang="en"]').click();
  assert.strictEqual($$('#history-list .history-item').length, 2);
  $('.lang-btn[data-lang="pt"]').click();
  $('#btn-history-clear').click();
  assert.strictEqual($('#history-filter').value, 'all');
});

/* ------------------------------------------------------------------ */
/* ForgeWeave tests                                                    */
/* ------------------------------------------------------------------ */
const expectedRegistries = {
  fwMelting: 'forgeweave:melting_recipe',
  fwCasting: 'forgeweave:casting_recipe',
  fwAlloy: 'forgeweave:alloy_recipe',
  fwFuel: 'forgeweave:smeltery_fuel',
  fwEntityMelting: 'forgeweave:entity_melting_recipe',
  fwCoreTransform: 'forgeweave:core_transform_recipe',
  fwModifier: 'forgeweave:modifier_recipe',
  fwEmbossing: 'forgeweave:embossing_recipe',
  fwWorktable: 'forgeweave:worktable_recipe'
};

check('all 9 ForgeWeave screens generate valid registry snippets (PT/EN)', () => {
  const navKeys = $$('.nav-item').map(b => b.dataset.screen);
  assert.strictEqual(Object.keys(expectedRegistries).length, 9);
  for (const key of Object.keys(expectedRegistries)) assert(navKeys.includes(key), `missing nav item: ${key}`);
  for (const [langCode, clearLabel] of [['pt', 'Limpar'], ['en', 'Clear']]) {
    $(`.lang-btn[data-lang="${langCode}"]`).click();
    for (const [key, reg] of Object.entries(expectedRegistries)) {
      const code = clickExampleFor(key);
      assert(code.startsWith(`ServerEvents.registry('${reg}', event => {\n`), `${key} (${langCode}): wrong registry block:\n${code}`);
      assert(code.includes("\n  event.createFromJson('mypack:"), `${key} (${langCode}): missing createFromJson`);
      assert(!/\bundefined\b|\bNaN\b/.test(code), `${key} (${langCode}): invalid value in generated code`);
      assert.doesNotThrow(() => new vm.Script(code), `${key} (${langCode}): invalid JavaScript`);
      assert.strictEqual($('.actions .js-clear-screen').textContent.trim(), clearLabel, `${key}: missing Clear button`);
    }
  }
  $('.lang-btn[data-lang="pt"]').click();
});

check('ForgeWeave melting handles tags, ore flags, temperature and byproduct', () => {
  const code = clickExampleFor('fwMelting');
  assert(code.includes("input: { tag: 'c:ingots/mythril' }"));
  assert(code.includes('temperature: 1200'));
  assert(!code.includes('byproduct:'));
  assert(!code.includes('ore: true'));
  $('#fwm-tag').checked = false;
  $('#fwm-yield').value = 'processed_ore';
  $('#fwm-bp-fluid').value = 'forgeweave:steam';
  $('#fwm-bp-amount').value = '30';
  $('#fwm-generate').click();
  const next = $('#code-output-text').textContent;
  assert(next.includes("input: { item: 'c:ingots/mythril' }"));
  assert(next.includes('processed_ore: true'));
  assert(!next.includes('\n  ore: true'));
  assert(next.includes("byproduct: { fluid: 'forgeweave:steam', amount: 30 }"));
  assert.doesNotThrow(() => new vm.Script(next));
  // Partial byproduct is rejected
  $('#fwm-bp-amount').value = '';
  $('#fwm-generate').click();
  assert.strictEqual($('#fwm-bp-amount').classList.contains('input-error'), false);
  assert($('#toast-msg').textContent.length > 0);
});

check('ForgeWeave casting handles stations, common_tag results and optional flags', () => {
  clickExampleFor('fwCasting');
  $('#fwc-station').value = 'basin';
  $('#fwc-cast').value = '';
  $('#fwc-fluid').value = '';
  $('#fwc-result').value = '';
  $('#fwc-tags').value = 'c:ingots/lead, c:ingots/aluminum';
  $('#fwc-prefer').value = 'mekanism, create';
  $('#fwc-consumes').checked = true;
  $('#fwc-result-in-input').checked = true;
  $('#fwc-priority').value = '-2';
  $('#fwc-generate').click();
  const code = $('#code-output-text').textContent;
  assert(code.includes("station: 'basin'"), code);
  assert(!code.includes('\n    cast:'));
  assert(!code.includes('\n    fluid:'));
  assert(code.includes("common_tag: ['c:ingots/lead', 'c:ingots/aluminum']"));
  assert(code.includes("prefer: ['mekanism', 'create']"));
  assert(code.includes('consumes_cast: true'));
  assert(code.includes('result_in_input: true'));
  assert(code.includes('priority: -2'));
  assert.doesNotThrow(() => new vm.Script(code));
});

check('ForgeWeave alloy requires two distinct input fluids', () => {
  const before = clickExampleFor('fwAlloy');
  $('#fwa-out-fluid').value = 'forgeweave:molten_copper';
  $('#fwa-generate').click();
  assert.strictEqual($('#code-output-text').textContent.trim(), before);
  $('#fwa-out-fluid').value = 'forgeweave:molten_brass';
  $('#fwa-generate').click();
  const code = $('#code-output-text').textContent;
  assert(code.includes("inputs: [\n"));
  assert(code.includes("result: { fluid: 'forgeweave:molten_brass', amount: 288 }"));
  assert.doesNotThrow(() => new vm.Script(code));
});

check('ForgeWeave modifier, embossing and worktable emit codec-faithful fields', () => {
  const mod = clickExampleFor('fwModifier');
  assert(mod.includes('reagents: [\n'));
  assert(mod.includes("ingredient: { item: 'minecraft:redstone_block' }"));
  assert(mod.includes('units: 9'));
  assert(mod.includes('max_level: 250'));
  $('#fwmd-cost-levels').value = '1, 2, 4';
  $('#fwmd-require-all').checked = true;
  $('#fwmd-generate').click();
  const mod2 = $('#code-output-text').textContent;
  assert(mod2.includes('cost_per_level: [1, 2, 4]'));
  assert(mod2.includes('require_all_reagents: true'));
  assert.doesNotThrow(() => new vm.Script(mod2));

  const emb = clickExampleFor('fwEmbossing');
  assert(emb.includes("reagents: [\n      { item: 'forgeweave:green_slime_crystal' }"));
  assert.doesNotThrow(() => new vm.Script(emb));

  const wt = clickExampleFor('fwWorktable');
  assert(wt.includes("kind: 'remove'"));
  assert(wt.includes("input: { item: 'minecraft:wet_sponge' }"));
  assert(wt.includes('leftovers:'));
  assert(wt.includes("{ id: 'minecraft:sponge' }"));
  $('#fwwt-kind').value = 'sort';
  $('#fwwt-leftovers .fw-lo-item').value = '';
  $('#fwwt-generate').click();
  const wt2 = $('#code-output-text').textContent;
  assert(wt2.includes("kind: 'sort'"));
  assert(!wt2.includes('leftovers:'));
  assert.doesNotThrow(() => new vm.Script(wt2));
});

check('ForgeWeave validation rejects invalid entity lists and integers', () => {
  clickExampleFor('fwEntityMelting');
  $('#fwe-entities').value = 'blaze';
  $('#fwe-generate').click();
  assert($('#fwe-entities').classList.contains('input-error'));
  $('#fwe-entities').value = 'minecraft:blaze, minecraft:magma_cube';
  $('#fwe-generate').click();
  assert($('#code-output-text').textContent.includes("entities: ['minecraft:blaze', 'minecraft:magma_cube']"));

  clickExampleFor('fwCasting');
  $('#fwc-priority').value = 'abc';
  $('#fwc-generate').click();
  assert($('#fwc-priority').classList.contains('input-error'));
  $('#fwc-priority').value = '';
});

check('ForgeWeave dynamic lists survive draft restore', () => {
  ctx.localStorage.clear();
  const cases = [
    ['fwAlloy', '#fwa-inputs', '#fwa-add', '.fw-fluid-row', '.fw-in-fluid'],
    ['fwModifier', '#fwmd-reagents', '#fwmd-add', '.fw-reagent-row', '.fw-re-ing'],
    ['fwEmbossing', '#fwem-reagents', '#fwem-add', '.fw-ing-row', '.fw-em-ing'],
    ['fwWorktable', '#fwwt-leftovers', '#fwwt-add', '.fw-item-row', '.fw-lo-item']
  ];
  for (const [screen, list, add, row, input] of cases) {
    $(`.nav-item[data-screen="${screen}"]`).click();
    const initial = $$(row, $(list)).length;
    $(add).click();
    const rows = $$(row, $(list));
    assert.strictEqual(rows.length, initial + 1, `${screen}: add row failed`);
    rows[rows.length - 1].querySelector(input).value = 'minecraft:iron_ingot';
    app(`saveDraft(${JSON.stringify(screen)})`);
    const snapshot = app('loadDraft(currentScreen)');
    assert.strictEqual(snapshot.lists[list], initial + 1, `${screen}: row count not captured`);
    $('.nav-item[data-screen="shaped"]').click();
    $(`.nav-item[data-screen="${screen}"]`).click();
    const restored = $$(row, $(list));
    assert.strictEqual(restored.length, initial + 1, `${screen}: row count not restored`);
    assert.strictEqual(restored[restored.length - 1].querySelector(input).value, 'minecraft:iron_ingot', `${screen}: row value not restored`);
  }
});

check('ForgeWeave requires positive integer amounts and normalizes # tags', () => {
  const before = clickExampleFor('fwFuel');
  $('#fwf-amount').value = '1.5';
  $('#fwf-generate').click();
  assert($('#fwf-amount').classList.contains('input-error'));
  assert.strictEqual($('#code-output-text').textContent.trim(), before);

  clickExampleFor('fwMelting');
  $('#fwm-in').value = '#c:ingots/mythril';
  $('#fwm-tag').checked = true;
  $('#fwm-generate').click();
  assert($('#code-output-text').textContent.includes("input: { tag: 'c:ingots/mythril' }"));
});

check('script builder groups ForgeWeave entries by registry and supports editing', () => {
  ctx.localStorage.clear();
  clickExampleFor('shaped');
  $('#btn-add-script').click();
  clickExampleFor('fwMelting');
  $('#btn-add-script').click();
  clickExampleFor('fwMelting');
  $('#fwm-id').value = 'mypack:molten_gold';
  $('#fwm-generate').click();
  $('#btn-add-script').click();
  clickExampleFor('fwCasting');
  $('#btn-add-script').click();
  clickExampleFor('furnace');
  $('#btn-add-script').click();

  const built = app('buildScript()');
  assert.doesNotThrow(() => new vm.Script(built), 'combined script must be valid JavaScript');
  assert.strictEqual(built.split('ServerEvents.recipes(event => {').length - 1, 2);
  assert.strictEqual(built.split("ServerEvents.registry('forgeweave:melting_recipe', event => {").length - 1, 1);
  assert.strictEqual(built.split("ServerEvents.registry('forgeweave:casting_recipe', event => {").length - 1, 1);
  const meltingBlock = built.split("ServerEvents.registry('forgeweave:melting_recipe', event => {\n")[1].split('\n})')[0];
  assert.strictEqual(meltingBlock.split("event.createFromJson('mypack:").length - 1, 2);
  assert(built.indexOf("ServerEvents.registry('forgeweave:casting_recipe'") > built.indexOf("ServerEvents.registry('forgeweave:melting_recipe'"));

  const entries = app('loadScript()');
  assert.strictEqual(entries.length, 5);
  assert.strictEqual(entries[1].registry, 'forgeweave:melting_recipe');
  assert(!entries[1].code.startsWith('ServerEvents.registry'), 'stored entry must not include the wrapper');

  // Update a ForgeWeave entry in place
  app('startEditScriptItem(' + JSON.stringify(entries[1].id) + ')');
  assert.strictEqual(app('currentScreen'), 'fwMelting');
  assert($('#code-output-text').textContent.startsWith("ServerEvents.registry('forgeweave:melting_recipe'"));
  $('#fwm-fluid').value = 'forgeweave:molten_gold';
  $('#fwm-generate').click();
  $('#btn-add-script').click();
  const updated = app('loadScript()');
  assert.strictEqual(updated.length, 5);
  assert.strictEqual(updated[1].id, entries[1].id);
  assert(updated[1].code.includes('forgeweave:molten_gold'));
  assert.doesNotThrow(() => new vm.Script(app('buildScript()')));
  app('cancelScriptEdit()');
});

check('ForgeWeave entries appear in history and history filter', () => {
  ctx.localStorage.clear();
  clickExampleFor('fwFuel');
  clickExampleFor('shaped');
  $('#btn-history').click();
  assert.strictEqual($$('#history-list .history-item').length, 2);
  $('[data-screen="fwFuel"]').click();
  const opts = $$('#history-filter option').map(o => o.getAttribute('value'));
  assert(opts.includes('fwFuel'));
  $('#history-filter').value = 'fwFuel';
  $('#history-filter').dispatchEvent(new ctx.Event('change'));
  assert.strictEqual($$('#history-list .history-item').length, 1);
  assert($('#history-list .history-item-code').textContent.includes("ServerEvents.registry('forgeweave:smeltery_fuel'"));
  $('#btn-history-clear').click();
});

/* ------------------------------------------------------------------ */
/* Mekanism and Applied Energistics 2 tests                            */
/* ------------------------------------------------------------------ */
const expectedMekanism = {
  mekEnriching: 'enriching',
  mekCrushing: 'crushing',
  mekSmelting: 'smelting',
  mekCombining: 'combining',
  mekCompressing: 'compressing',
  mekPurifying: 'purifying',
  mekInjecting: 'injecting',
  mekInfuser: 'metallurgic_infusing',
  mekSawing: 'sawing'
};

check('all 9 Mekanism screens generate valid recipes (PT/EN)', () => {
  for (const langCode of ['pt', 'en']) {
    $(`.lang-btn[data-lang="${langCode}"]`).click();
    for (const [key, method] of Object.entries(expectedMekanism)) {
      const code = clickExampleFor(key);
      const expected = `event.recipes.mekanism.${method}(`;
      assert(code.includes(expected), `${key} (${langCode}): expected ${expected}, got:\n${code}\ntoast: ${$('#toast-msg').textContent}`);
      assert(!/\bundefined\b|\bNaN\b/.test(code), `${key} (${langCode}): invalid generated value`);
      assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `${key} (${langCode}): invalid JavaScript`);
    }
  }
  $('.lang-btn[data-lang="pt"]').click();
});

check('Mekanism supports sized tags, chemical per-tick usage and sawmill variants', () => {
  clickExampleFor('mekEnriching');
  $('#mek-enriching-input-tag').checked = true;
  $('#mek-enriching-input-qty').value = '3';
  $('#mek-enriching-generate').click();
  assert($('#code-output-text').textContent.includes("'3x #minecraft:gravel'"));

  clickExampleFor('mekInfuser');
  assert($('#code-output-text').textContent.includes("'20x mekanism:gold'"));
  $('#mek-infuser-chemical-tag').checked = true;
  $('#mek-infuser-per-tick').checked = true;
  $('#mek-infuser-generate').click();
  const infuser = $('#code-output-text').textContent;
  assert(infuser.includes("'20x #mekanism:gold'"));
  assert(infuser.includes('true'));
  assert.doesNotThrow(() => new vm.Script(infuser));

  const both = clickExampleFor('mekSawing');
  assert(both.includes("Item.of('minecraft:oak_planks', 6)"));
  assert(both.includes("Item.of('mekanism:sawdust', 1)"));
  assert(both.includes('0.25'));
  $('#mek-sawing-out').value = '';
  $('#mek-sawing-generate').click();
  const secondaryOnly = $('#code-output-text').textContent;
  assert(!secondaryOnly.includes("Item.of('minecraft:oak_planks'"));
  assert(secondaryOnly.includes("Item.of('mekanism:sawdust', 1),\n    0.25,"));
  $('#mek-sawing-chance').value = '1';
  $('#mek-sawing-generate').click();
  assert.strictEqual($('#code-output-text').textContent, secondaryOnly);
  $('#mek-sawing-chance').value = '0';
  $('#mek-sawing-generate').click();
  assert.strictEqual($('#code-output-text').textContent, secondaryOnly);
  $('#mek-sawing-out').value = 'minecraft:oak_planks';
  $('#mek-sawing-secondary-out').value = '';
  $('#mek-sawing-generate').click();
  const mainOnly = $('#code-output-text').textContent;
  assert(mainOnly.includes("Item.of('minecraft:oak_planks', 6)"));
  assert(!mainOnly.includes('0.25'));
});

const expectedAE2 = {
  aeCharger: 'charger',
  aeInscriber: 'inscriber',
  aeTransform: 'transform',
  aeEntropy: 'entropy',
  aeMatterCannon: 'matter_cannon'
};

check('all 5 AE2 screens generate native JSON recipes (PT/EN)', () => {
  for (const langCode of ['pt', 'en']) {
    $(`.lang-btn[data-lang="${langCode}"]`).click();
    for (const [key, type] of Object.entries(expectedAE2)) {
      const code = clickExampleFor(key);
      assert(code.includes('event.custom('), `${key} (${langCode}): missing event.custom`);
      assert(code.includes(`type: 'ae2:${type}'`), `${key} (${langCode}): wrong recipe type:\n${code}\ntoast: ${$('#toast-msg').textContent}`);
      assert(!/\bundefined\b|\bNaN\b/.test(code), `${key} (${langCode}): invalid generated value`);
      assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `${key} (${langCode}): invalid JavaScript`);
    }
  }
  $('.lang-btn[data-lang="pt"]').click();
});

check('AE2 charger, inscriber and matter cannon emit codec-faithful fields', () => {
  clickExampleFor('aeCharger');
  $('#ae-charger-tag').checked = true;
  $('#ae-charger-out-qty').value = '2';
  $('#ae-charger-generate').click();
  const charger = $('#code-output-text').textContent;
  assert(charger.includes("ingredient: { tag: 'ae2:certus_quartz_crystal' }"));
  assert(charger.includes("result: { id: 'ae2:charged_certus_quartz_crystal', count: 2 }"));

  const inscriber = clickExampleFor('aeInscriber');
  assert(inscriber.includes("mode: 'press'"));
  assert(inscriber.includes("middle: { item: 'minecraft:diamond' }"));
  assert(inscriber.includes("top: { item: 'ae2:engineering_processor_press' }"));
  assert(!inscriber.includes('bottom:'));
  $('#ae-inscriber-bottom').value = 'ae2:printed_silicon';
  $('#ae-inscriber-mode').value = 'inscribe';
  $('#ae-inscriber-generate').click();
  const withBottom = $('#code-output-text').textContent;
  assert(withBottom.includes("mode: 'inscribe'"));
  assert(withBottom.includes("bottom: { item: 'ae2:printed_silicon' }"));

  clickExampleFor('aeMatterCannon');
  $('#ae-matter-tag').checked = true;
  $('#ae-matter-generate').click();
  const ammo = $('#code-output-text').textContent;
  assert(ammo.includes("ammo: { tag: 'minecraft:iron_ingot' }"));
  assert(ammo.includes('weight: 6.5'));
});

check('AE2 transform and entropy handle circumstances, drops and dynamic drafts', () => {
  const fluid = clickExampleFor('aeTransform');
  assert(fluid.includes("type: 'fluid'"));
  assert(fluid.includes("tag: 'minecraft:water'"));
  assert(fluid.includes("result: { id: 'ae2:fluix_crystal', count: 2 }"));
  $('#ae-transform-add').click();
  const rows = $$('#ae-transform-list .ing-row');
  rows[rows.length - 1].querySelector('.ae-tr-val').value = 'minecraft:amethyst_shard';
  app('saveDraft("aeTransform")');
  $('.nav-item[data-screen="aeCharger"]').click();
  $('.nav-item[data-screen="aeTransform"]').click();
  assert.strictEqual($$('#ae-transform-list .ing-row').length, 4);
  assert.strictEqual($$('#ae-transform-list .ing-row')[3].querySelector('.ae-tr-val').value, 'minecraft:amethyst_shard');
  $('#ae-transform-circumstance').value = 'explosion';
  $('#ae-transform-circumstance').dispatchEvent(new ctx.Event('change'));
  assert.strictEqual($('#ae-transform-fluid-field').hidden, true);
  $('#ae-transform-generate').click();
  const explosion = $('#code-output-text').textContent;
  assert(explosion.includes("circumstance: { type: 'explosion' }"));
  assert(!explosion.includes("tag: 'minecraft:water'"));
  assert(explosion.includes("minecraft:amethyst_shard"));

  const heat = clickExampleFor('aeEntropy');
  assert(heat.includes("mode: 'heat'"));
  assert(heat.includes('input: {'));
  assert(heat.includes("block: { id: 'minecraft:cobblestone' }"));
  assert(heat.includes('output: {'));
  assert(heat.includes("block: { id: 'minecraft:stone' }"));
  $('#ae-entropy-in-type').value = 'fluid';
  $('#ae-entropy-in').value = 'minecraft:water';
  $('#ae-entropy-out-type').value = 'drops';
  $('#ae-entropy-out-type').dispatchEvent(new ctx.Event('change'));
  $('#ae-entropy-out').value = 'minecraft:ice';
  $('#ae-entropy-out-qty').value = '2';
  $('#ae-entropy-mode').value = 'cool';
  $('#ae-entropy-generate').click();
  const drops = $('#code-output-text').textContent;
  assert(drops.includes("mode: 'cool'"));
  assert(drops.includes('input: {'));
  assert(drops.includes("fluid: { id: 'minecraft:water' }"));
  assert(drops.includes("drops: ["));
  assert(drops.includes("{ id: 'minecraft:ice', count: 2 }"));
});

check('Mekanism and AE2 entries share the regular Script builder', () => {
  ctx.localStorage.clear();
  clickExampleFor('mekEnriching');
  $('#btn-add-script').click();
  clickExampleFor('aeCharger');
  $('#btn-add-script').click();
  clickExampleFor('shaped');
  $('#btn-add-script').click();
  const built = app('buildScript()');
  assert.strictEqual((built.match(/ServerEvents\.recipes\(event => \{/g) || []).length, 1);
  assert(built.includes('event.recipes.mekanism.enriching('));
  assert(built.includes("type: 'ae2:charger'"));
  assert(built.includes('event.shaped('));
  assert(!built.includes('ServerEvents.registry'));
  assert.doesNotThrow(() => new vm.Script(built));
  assert.strictEqual(app('loadScript()').length, 3);
});

/* ------------------------------------------------------------------ */
/* Mekanism chemical package and sidebar tools                         */
/* ------------------------------------------------------------------ */
const expectedChemical = {
  mekChemicalInfusing: ['method', 'chemical_infusing'],
  mekOxidizing: ['method', 'oxidizing'],
  mekDissolution: ['method', 'dissolution'],
  mekWashing: ['method', 'washing'],
  mekCrystallizing: ['method', 'crystallizing'],
  mekReaction: ['custom', 'reaction'],
  mekRotary: ['custom', 'rotary'],
  mekSeparating: ['method', 'separating'],
  mekCentrifuging: ['method', 'centrifuging'],
  mekEvaporating: ['method', 'evaporating']
};

check('all 10 Mekanism chemical screens generate valid recipes (PT/EN)', () => {
  for (const langCode of ['pt', 'en']) {
    $(`.lang-btn[data-lang="${langCode}"]`).click();
    for (const [key, [kind, expected]] of Object.entries(expectedChemical)) {
      const code = clickExampleFor(key);
      if (kind === 'method') assert(code.includes(`event.recipes.mekanism.${expected}(`), `${key} (${langCode}): wrong method:\n${code}`);
      else {
        assert(code.includes('event.custom('), `${key} (${langCode}): missing event.custom`);
        assert(code.includes(`type: 'mekanism:${expected}'`), `${key} (${langCode}): wrong type:\n${code}`);
      }
      assert(!/\bundefined\b|\bNaN\b/.test(code), `${key} (${langCode}): invalid generated value`);
      assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `${key} (${langCode}): invalid JavaScript`);
    }
  }
  $('.lang-btn[data-lang="pt"]').click();
});

check('Mekanism chemical infuser, dissolution, washer, crystallizer and separator match the schemas', () => {
  const infuser = clickExampleFor('mekChemicalInfusing');
  assert(infuser.includes("'1x mekanism:water_vapor'"));
  assert(infuser.includes("'2x mekanism:hydrogen'"));
  assert(infuser.includes("'1x mekanism:oxygen'"));

  const dissolution = clickExampleFor('mekDissolution');
  assert(dissolution.includes("'1000x mekanism:dirty_iron'"));
  assert(dissolution.includes("'#c:ores/iron'"));
  assert(dissolution.includes("'1x mekanism:sulfuric_acid'"));
  assert(dissolution.includes('true'));

  const washing = clickExampleFor('mekWashing');
  assert(washing.includes("'1x mekanism:clean_iron'"));
  assert(washing.includes("'5x #minecraft:water'"));
  assert(washing.includes("'1x mekanism:dirty_iron'"));

  const crystallizing = clickExampleFor('mekCrystallizing');
  assert(crystallizing.includes("Item.of('mekanism:crystal_iron', 1)"));
  assert(crystallizing.includes("'200x mekanism:clean_iron'"));

  const separating = clickExampleFor('mekSeparating');
  assert(separating.includes("'2x mekanism:hydrogen'"));
  assert(separating.includes("'1x mekanism:oxygen'"));
  assert(separating.includes("'2x #minecraft:water'"));
  $('#mek-separating-energy').value = '2';
  $('#mek-separating-generate').click();
  assert($('#code-output-text').textContent.includes("'2x #minecraft:water',\n    2\n"));
});

check('Mekanism reaction supports native inputs, energy and optional outputs', () => {
  const both = clickExampleFor('mekReaction');
  assert(both.includes("item_input: { item: 'mekanism:substrate', count: 1 }"));
  assert(both.includes("fluid_input: { tag: 'minecraft:water', amount: 200 }"));
  assert(both.includes("chemical_input: { chemical: 'mekanism:ethene', amount: 100 }"));
  assert(both.includes('duration: 400'));
  assert(both.includes('energy_required: 200'));
  assert(both.includes("item_output: { id: 'mekanism:substrate', count: 8 }"));
  assert(both.includes("chemical_output: { id: 'mekanism:oxygen', amount: 10 }"));

  $('#mek-reaction-item-out-out').value = '';
  $('#mek-reaction-energy').value = '0';
  $('#mek-reaction-generate').click();
  const chemicalOnly = $('#code-output-text').textContent;
  assert(!chemicalOnly.includes('item_output:'));
  assert(chemicalOnly.includes('chemical_output:'));
  assert(!chemicalOnly.includes('energy_required:'));
  $('#mek-reaction-chemical-out-out').value = '';
  $('#mek-reaction-generate').click();
  assert.strictEqual($('#code-output-text').textContent, chemicalOnly);
  $('#mek-reaction-energy').value = '-1';
  $('#mek-reaction-generate').click();
  assert($('#mek-reaction-energy').classList.contains('input-error'));
});

check('Mekanism rotary supports both directions and each direction independently', () => {
  const both = clickExampleFor('mekRotary');
  for (const field of ['fluid_input', 'chemical_output', 'chemical_input', 'fluid_output']) assert(both.includes(`${field}:`), field);
  assert(both.includes("fluid_input: { tag: 'minecraft:water', amount: 1 }"));
  assert(both.includes("chemical_output: { id: 'mekanism:water_vapor', amount: 1 }"));
  assert(both.includes("chemical_input: { chemical: 'mekanism:water_vapor', amount: 1 }"));
  assert(both.includes("fluid_output: { id: 'minecraft:water', amount: 1 }"));

  $('#mek-rotary-mode').value = 'fluidToChemical';
  $('#mek-rotary-mode').dispatchEvent(new ctx.Event('change'));
  assert.strictEqual($('#mek-rotary-f2c').hidden, false);
  assert.strictEqual($('#mek-rotary-c2f').hidden, true);
  $('#mek-rotary-generate').click();
  const fluidOnly = $('#code-output-text').textContent;
  assert(fluidOnly.includes('fluid_input:'));
  assert(fluidOnly.includes('chemical_output:'));
  assert(!fluidOnly.includes('chemical_input:'));
  assert(!fluidOnly.includes('fluid_output:'));

  $('#mek-rotary-mode').value = 'chemicalToFluid';
  $('#mek-rotary-mode').dispatchEvent(new ctx.Event('change'));
  $('#mek-rotary-generate').click();
  const chemicalOnly = $('#code-output-text').textContent;
  assert(!chemicalOnly.includes('fluid_input:'));
  assert(!chemicalOnly.includes('chemical_output:'));
  assert(chemicalOnly.includes('chemical_input:'));
  assert(chemicalOnly.includes('fluid_output:'));
});

// Reads a two-string `event.recipes.mekanism.<method>(output, input)` call back into Mekanism's JSON shape.
function mekPairToJson(code, inputKey) {
  const [, method, output, input] = code.match(/^event\.recipes\.mekanism\.(\w+)\(\s*'([^']+)',\s*'([^']+)'\s*\)$/);
  const parse = value => value.match(/^(\d+)x (#?)(\S+)$/).slice(1);
  const [outAmount, , outId] = parse(output);
  const [inAmount, tag, inId] = parse(input);
  return {
    type: `mekanism:${method}`,
    input: { amount: Number(inAmount), [tag ? 'tag' : inputKey]: inId },
    output: { amount: Number(outAmount), id: outId }
  };
}

check('Mekanism centrifuge and evaporation match the recipes shipped with Mekanism 1.21.1', () => {
  assert.deepStrictEqual(mekPairToJson(clickExampleFor('mekCentrifuging'), 'chemical'), {
    type: 'mekanism:centrifuging',
    input: { amount: 1, chemical: 'mekanism:uranium_hexafluoride' },
    output: { amount: 1, id: 'mekanism:fissile_fuel' }
  });
  $('#mek-centrifuging-chemical-in').value = 'mekanism:nuclear_waste';
  $('#mek-centrifuging-chemical-amount').value = '10';
  $('#mek-centrifuging-out').value = 'mekanism:plutonium';
  $('#mek-centrifuging-generate').click();
  assert.deepStrictEqual(mekPairToJson($('#code-output-text').textContent.trim(), 'chemical'), {
    type: 'mekanism:centrifuging',
    input: { amount: 10, chemical: 'mekanism:nuclear_waste' },
    output: { amount: 1, id: 'mekanism:plutonium' }
  });
  $('#mek-centrifuging-chemical-tag').checked = true;
  $('#mek-centrifuging-generate').click();
  assert($('#code-output-text').textContent.includes("'10x #mekanism:nuclear_waste'"));

  assert.deepStrictEqual(mekPairToJson(clickExampleFor('mekEvaporating'), 'fluid'), {
    type: 'mekanism:evaporating',
    input: { amount: 10, tag: 'minecraft:water' },
    output: { amount: 1, id: 'mekanism:brine' }
  });
  $('#mek-evaporating-fluid-in').value = 'c:brine';
  $('#mek-evaporating-out').value = 'mekanism:lithium';
  $('#mek-evaporating-generate').click();
  assert.deepStrictEqual(mekPairToJson($('#code-output-text').textContent.trim(), 'fluid'), {
    type: 'mekanism:evaporating',
    input: { amount: 10, tag: 'c:brine' },
    output: { amount: 1, id: 'mekanism:lithium' }
  });
});

check('Mekanism centrifuge and evaporation reject missing or invalid fields', () => {
  for (const [key, prefix, input] of [['mekCentrifuging', 'mek-centrifuging', 'chemical'], ['mekEvaporating', 'mek-evaporating', 'fluid']]) {
    for (const id of [`${prefix}-${input}-in`, `${prefix}-${input}-amount`, `${prefix}-out`, `${prefix}-amount`]) {
      const before = clickExampleFor(key);
      $(`#${id}`).value = '';
      $(`#${prefix}-generate`).click();
      assert.strictEqual($('#code-output-text').textContent.trim(), before, `${id}: blank value was accepted`);
      $(`#${id}`).value = id.endsWith('amount') ? '0' : 'no namespace';
      $(`#${prefix}-generate`).click();
      assert($(`#${id}`).classList.contains('input-error'), `${id}: invalid value was accepted`);
      assert.strictEqual($('#code-output-text').textContent.trim(), before, `${id}: invalid value changed the output`);
    }
  }
});

check('Mekanism centrifuge and evaporation can be searched, edited in the script and restored from history', () => {
  const search = $('#nav-search-input');
  const visible = () => $$('.nav-entry').filter(entry => !entry.hidden).map(entry => entry.dataset.screen);
  for (const [query, key] of [['isotopic centrifuge', 'mekCentrifuging'], ['thermal evaporation', 'mekEvaporating']]) {
    search.value = query;
    search.dispatchEvent(new ctx.Event('input'));
    assert.deepStrictEqual(visible(), [key]);
  }
  $('#nav-search-clear').click();

  for (const [key, prefix] of [['mekCentrifuging', 'mek-centrifuging'], ['mekEvaporating', 'mek-evaporating']]) {
    ctx.localStorage.clear();
    clickExampleFor(key);
    $('#btn-add-script').click();
    const id = app('loadScript()[0].id');
    app('startEditScriptItem(' + JSON.stringify(id) + ')');
    assert.strictEqual(app('currentScreen'), key);
    $(`#${prefix}-amount`).value = '7';
    $(`#${prefix}-generate`).click();
    $('#btn-add-script').click();
    const script = app('loadScript()');
    assert.strictEqual(script.length, 1);
    assert.strictEqual(script[0].id, id);
    assert(script[0].code.includes("'7x mekanism:"), `${key}: script entry not updated in place`);

    $('.nav-item[data-screen="shaped"]').click();
    $(`.nav-item[data-screen="${key}"]`).click();
    assert.strictEqual($(`#${prefix}-amount`).value, '7', `${key}: draft not restored`);
    $('.js-clear-screen').click();
    assert.strictEqual($(`#${prefix}-out`).value, '', `${key}: clear kept the output`);
    assert.strictEqual(app(`loadDraft('${key}')`), null);

    app(`loadHistoryEntry(loadHistory().find(entry => entry.screen === '${key}'))`);
    assert.strictEqual(app('currentScreen'), key);
    assert.strictEqual($(`#${prefix}-amount`).value, '7', `${key}: history entry not restored`);
  }
  ctx.localStorage.clear();
});

check('sidebar groups Vanilla and Create in separate categories', () => {
  const sections = $$('.nav-section');
  const screensInSection = header => {
    const result = [];
    for (let node = header.nextElementSibling; node && !node.classList.contains('nav-section'); node = node.nextElementSibling) {
      if (node.classList.contains('nav-entry')) result.push(node.dataset.screen);
    }
    return result;
  };
  const vanilla = sections.find(s => s.textContent.includes('Vanilla'));
  const create = sections.find(s => s.textContent.includes('Create'));
  assert(vanilla && create, 'Vanilla and Create headers are present');
  assert.deepStrictEqual(screensInSection(vanilla), ['shaped', 'furnace', 'blasting', 'stonecutting', 'smithing']);
  assert.deepStrictEqual(screensInSection(create), [
    'mechanicalCrafting', 'mixer', 'compacting', 'crusher', 'milling', 'cutting', 'filling', 'emptying', 'sandpaper',
    'splashing', 'haunting', 'itemApplication', 'deployer', 'pressing', 'sequenced'
  ]);
  const input = $('#nav-search-input');
  input.value = 'smithing';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(vanilla.hidden, false);
  assert.strictEqual(create.hidden, true);
  input.value = '';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(create.hidden, false);
});

check('sidebar search filters by mod, accents and clears empty results', () => {
  app('setNavFavorites([])');
  const input = $('#nav-search-input');
  const visible = () => $$('.nav-entry').filter(entry => !entry.hidden).length;
  assert.strictEqual(visible(), 55);
  input.value = 'forgeweave';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(visible(), 9);
  input.value = 'fusao';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(visible(), 2);
  input.value = 'mekanism';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(visible(), 19);
  input.value = 'nao-existe';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(visible(), 0);
  assert.strictEqual($('#nav-empty').hidden, false);
  $('#nav-search-clear').click();
  assert.strictEqual(visible(), 55);
  assert.strictEqual(input.value, '');
});

check('favorites persist, filter navigation and survive language changes', () => {
  app('setNavFavorites([])');
  const visibleScreens = () => $$('.nav-entry').filter(entry => !entry.hidden).map(entry => entry.dataset.screen);
  $('.nav-fav[data-screen="shaped"]').click();
  $('.nav-fav[data-screen="aeCharger"]').click();
  assert.strictEqual($('#nav-favorites-count').textContent, '2');
  const stored = JSON.parse(ctx.localStorage.getItem('kubejs-master-tool-favorites'));
  assert.deepStrictEqual(stored.sort(), ['aeCharger', 'shaped']);
  $('#nav-favorites-filter').click();
  assert.deepStrictEqual(visibleScreens().sort(), ['aeCharger', 'shaped']);
  assert.strictEqual($('#nav-favorites-filter').getAttribute('aria-pressed'), 'true');
  $('.nav-fav[data-screen="shaped"]').click();
  assert.deepStrictEqual(visibleScreens(), ['aeCharger']);
  $('.lang-btn[data-lang="en"]').click();
  assert($('.nav-fav[data-screen="aeCharger"]').getAttribute('aria-label').includes('Unfavorite'));
  assert.deepStrictEqual(visibleScreens(), ['aeCharger']);
  $('.lang-btn[data-lang="pt"]').click();
  $('#nav-favorites-filter').click();
  assert.strictEqual($$('.nav-entry').filter(entry => !entry.hidden).length, 55);
  app('setNavFavorites([])');
});

check('category headers collapse and expand, persisting the state', () => {
  app('setNavCollapsed([])');
  const vanillaHeader = $('.nav-section[data-category="vanilla"]');
  const createHeader = $('.nav-section[data-category="create"]');
  const visible = () => $$('.nav-entry').filter(entry => !entry.hidden).length;
  assert.strictEqual(visible(), 55);
  vanillaHeader.click();
  assert.strictEqual(vanillaHeader.getAttribute('aria-expanded'), 'false');
  assert.strictEqual(vanillaHeader.hidden, false);
  assert.strictEqual($('.nav-fav[data-screen="shaped"]').closest('.nav-entry').hidden, true);
  assert.strictEqual(visible(), 50);
  assert.deepStrictEqual(JSON.parse(ctx.localStorage.getItem('kubejs-master-tool-collapsed')), ['vanilla']);
  assert(vanillaHeader.getAttribute('aria-label').includes('Expandir'));
  assert(createHeader.getAttribute('aria-expanded'), 'true');
  vanillaHeader.click();
  assert.strictEqual(vanillaHeader.getAttribute('aria-expanded'), 'true');
  assert.strictEqual(visible(), 55);
  assert.deepStrictEqual(JSON.parse(ctx.localStorage.getItem('kubejs-master-tool-collapsed')), []);
});

check('search and favorites expand collapsed categories without hiding matches', () => {
  app('setNavCollapsed(["vanilla", "fw"])');
  const input = $('#nav-search-input');
  const visible = () => $$('.nav-entry').filter(entry => !entry.hidden).map(entry => entry.dataset.screen);
  assert.strictEqual(visible().length, 41);
  input.value = 'smithing';
  input.dispatchEvent(new ctx.Event('input'));
  assert.deepStrictEqual(visible(), ['smithing']);
  assert.strictEqual($('.nav-section[data-category="vanilla"]').getAttribute('aria-expanded'), 'true');
  assert.strictEqual($('.nav-empty').hidden, true);
  input.value = '';
  input.dispatchEvent(new ctx.Event('input'));
  assert.strictEqual(visible().length, 41);
  assert.strictEqual($('.nav-section[data-category="vanilla"]').getAttribute('aria-expanded'), 'false');

  app("setNavFavorites(['fwMelting'])");
  $('#nav-favorites-filter').click();
  assert.deepStrictEqual(visible(), ['fwMelting']);
  $('.nav-section[data-category="fw"]').click();
  assert.strictEqual(input.value, '');
  assert.strictEqual($('#nav-favorites-filter').getAttribute('aria-pressed'), 'false');
  assert.strictEqual($('.nav-section[data-category="fw"]').getAttribute('aria-expanded'), 'true');
  assert.strictEqual(visible().length, 50);
  $('#nav-favorites-filter').click();
  $('#nav-favorites-filter').click();
  app('setNavFavorites([])');
  app('setNavCollapsed([])');
});

check('collapsing every category keeps headers visible without empty-state message', () => {
  app("setNavCollapsed(['vanilla', 'create', 'mek', 'ae2', 'fw', 'util'])");
  assert.strictEqual($$('.nav-entry').filter(entry => !entry.hidden).length, 0);
  assert.strictEqual($$('.nav-section').filter(section => !section.hidden).length, 6);
  assert.strictEqual($('#nav-empty').hidden, true);
  app('setNavCollapsed([])');
});

/* ------------------------------------------------------------------ */
/* Recipe utilities: remove filters and replaceInput / replaceOutput   */
/* ------------------------------------------------------------------ */
const output = () => $('#code-output-text').textContent;
const openClean = (key) => {
  $(`.nav-item[data-screen="${key}"]`).click();
  $('.js-clear-screen').click();
};
const setField = (id, value) => {
  $(id).value = value;
  $(id).dispatchEvent(new ctx.Event('input'));
};
const assertRecipeJs = (code) =>
  assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `invalid JavaScript:\n${code}`);

check('remove keeps the ID-only output and supports each filter alone', () => {
  assert.strictEqual(clickExampleFor('remove'), "event.remove({ id: 'minecraft:iron_ingot_from_blasting' })");
  assert.strictEqual(output(), "  event.remove({ id: 'minecraft:iron_ingot_from_blasting' })");
  for (const [name, value, tag, expected] of [
    ['id', 'create:mixing/brass', false, "{ id: 'create:mixing/brass' }"],
    ['output', 'minecraft:chest', false, "{ output: 'minecraft:chest' }"],
    ['output', 'minecraft:wool', true, "{ output: '#minecraft:wool' }"],
    ['input', 'minecraft:stick', false, "{ input: 'minecraft:stick' }"],
    ['input', '#c:ingots/iron', false, "{ input: '#c:ingots/iron' }"],
    ['input', '#c:ingots/iron', true, "{ input: '#c:ingots/iron' }"],
    ['type', 'minecraft:smelting', false, "{ type: 'minecraft:smelting' }"],
    ['mod', 'create', false, "{ mod: 'create' }"]
  ]) {
    openClean('remove');
    setField(`#rm-${name}`, value);
    if (tag) $(`#rm-${name}-tag`).checked = true;
    $('#rm-generate').click();
    assert.strictEqual(output(), `  event.remove(${expected})`);
    assertRecipeJs(output());
  }
});

check('remove combines filters in one object (AND)', () => {
  openClean('remove');
  setField('#rm-type', 'minecraft:smelting');
  setField('#rm-output', 'minecraft:iron_ingot');
  $('#rm-generate').click();
  assert.strictEqual(output(), "  event.remove({ output: 'minecraft:iron_ingot', type: 'minecraft:smelting' })");
  setField('#rm-id', 'minecraft:x');
  setField('#rm-input', 'c:ores/iron');
  $('#rm-input-tag').checked = true;
  setField('#rm-mod', 'minecraft');
  $('#rm-generate').click();
  let received;
  vm.runInNewContext(output(), { event: { remove: filter => { received = filter; } } });
  assert.deepStrictEqual({ ...received }, {
    id: 'minecraft:x', output: 'minecraft:iron_ingot', input: '#c:ores/iron', type: 'minecraft:smelting', mod: 'minecraft'
  });
});

check('remove blocks an empty filter and invalid values', () => {
  openClean('remove');
  $('#rm-output-tag').checked = true;
  $('#rm-generate').click();
  assert(output().startsWith('//'), 'an empty remove must not generate code');
  assert.strictEqual($('#toast-msg').textContent, app("t('remove.err')"));
  setField('#rm-mod', "create' })");
  $('#rm-generate').click();
  assert(output().startsWith('//'));
  assert($('#rm-mod').classList.contains('input-error'));
  setField('#rm-mod', '');
  setField('#rm-type', 'smelting');
  $('#rm-generate').click();
  assert(output().startsWith('//'));
  assert($('#rm-type').classList.contains('input-error'));
});

check('recipe filters escape quotes and backslashes', () => {
  openClean('remove');
  setField('#rm-id', "a:b'c\\d");
  const code = app("`event.remove(${jsLiteral(readRecipeFilter('rm'), 1)})`");
  let received;
  vm.runInNewContext(code, { event: { remove: filter => { received = filter; } } });
  assert.strictEqual(received.id, "a:b'c\\d");
});

check('old ID-only drafts, history, script entries and backups still load on remove', () => {
  const code = "  event.remove({ id: 'minecraft:stick' })";
  const snapshot = { fields: { '#rm-id': 'minecraft:stick' }, lists: {}, order: {}, shaped: null };
  const load = (key, value) => ctx.localStorage.setItem(`kubejs-master-tool-${key}`, JSON.stringify(value));
  const assertLoaded = () => {
    assert.strictEqual(app('currentScreen'), 'remove');
    assert.strictEqual($('#rm-id').value, 'minecraft:stick');
    for (const name of ['output', 'input', 'type', 'mod']) assert.strictEqual($(`#rm-${name}`).value, '');
    $('#rm-generate').click();
    assert.strictEqual(output(), code);
  };
  const leaveWith = (prepare) => {
    $('.nav-item[data-screen="shaped"]').click();
    ctx.localStorage.clear();
    prepare();
  };

  leaveWith(() => load('drafts', { remove: snapshot }));
  $('.nav-item[data-screen="remove"]').click();
  assertLoaded();

  leaveWith(() => load('history', [{ id: 'h1', screen: 'remove', code, snapshot, pinned: false }]));
  app('renderHistory()');
  $('#history-list .history-item-main').click();
  assertLoaded();

  leaveWith(() => load('script', [{ id: 's1', screen: 'remove', registry: '', code, snapshot }]));
  app("startEditScriptItem('s1')");
  assertLoaded();
  setField('#rm-type', 'minecraft:crafting_shaped');
  $('#rm-generate').click();
  $('#btn-add-script').click();
  assert.strictEqual(app('loadScript().length'), 1);
  assert.strictEqual(app('loadScript()[0].id'), 's1');
  assert(app('loadScript()[0].code').includes("type: 'minecraft:crafting_shaped'"));

  leaveWith(() => {});
  const backup = { version: 1, script: [], history: [], drafts: { remove: snapshot } };
  ctx.FileReader = class { readAsText() { this.result = JSON.stringify(backup); this.onload(); } };
  app('importBackupFile({})');
  $('.nav-item[data-screen="remove"]').click();
  assertLoaded();
  ctx.localStorage.clear();
});

check('replace generates replaceInput and replaceOutput with (filter, find, replacement)', () => {
  openClean('replace');
  assert.strictEqual(clickExampleFor('replace'), "event.replaceInput({ type: 'minecraft:crafting_shaped' }, 'minecraft:stick', '#c:rods/wooden')");
  $('#rp-mode').value = 'output';
  $('#rp-mode').dispatchEvent(new ctx.Event('change'));
  assert.strictEqual($('#rp-with-tag').closest('.check').hidden, true);
  // The replacement tag checkbox is hidden and ignored for outputs
  $('#rp-generate').click();
  assert.strictEqual(output(), "  event.replaceOutput({ type: 'minecraft:crafting_shaped' }, 'minecraft:stick', 'c:rods/wooden')");
  $('.actions .btn-secondary').click();
  assert.strictEqual(output(), "  event.replaceOutput({ type: 'minecraft:smelting' }, 'minecraft:charcoal', 'minecraft:coal')");
  $('#rp-find-tag').checked = true;
  setField('#rp-mod', 'minecraft');
  setField('#rp-input', '#minecraft:logs');
  $('#rp-generate').click();
  const args = [];
  vm.runInNewContext(output(), { event: { replaceOutput: (...received) => args.push(...received) } });
  assert.deepStrictEqual([{ ...args[0] }, args[1], args[2]], [
    { input: '#minecraft:logs', type: 'minecraft:smelting', mod: 'minecraft' }, '#minecraft:charcoal', 'minecraft:coal'
  ]);
});

check('replace allows an empty filter with a visible warning and requires both items', () => {
  openClean('replace');
  assert.strictEqual($('#rp-warning').hidden, false);
  setField('#rp-find', 'minecraft:stick');
  $('#rp-generate').click();
  assert(output().startsWith('//'), 'missing replacement must not generate code');
  setField('#rp-with', 'minecraft:bamboo');
  $('#rp-generate').click();
  assert.strictEqual(output(), "  event.replaceInput({}, 'minecraft:stick', 'minecraft:bamboo')");
  setField('#rp-mod', 'create');
  assert.strictEqual($('#rp-warning').hidden, true);
  setField('#rp-mod', '');
  assert.strictEqual($('#rp-warning').hidden, false);

  $('#rp-mode').value = 'output';
  $('#rp-mode').dispatchEvent(new ctx.Event('change'));
  const before = output();
  setField('#rp-with', '#c:rods/wooden');
  $('#rp-generate').click();
  assert.strictEqual(output(), before, 'a tag cannot replace an output');
  assert.strictEqual($('#toast-msg').textContent, app("t('replace.errOutputTag')"));
});

check('replace drafts, history, script editing and search work', () => {
  ctx.localStorage.clear();
  openClean('replace');
  $('#rp-mode').value = 'output';
  $('#rp-mode').dispatchEvent(new ctx.Event('change'));
  $('.actions .btn-secondary').click();
  const code = output();
  $('#btn-add-script').click();
  clickExampleFor('remove');
  $('#btn-add-script').click();
  assert.strictEqual((app('buildScript()').match(/ServerEvents\.recipes\(/g) || []).length, 1);
  assert.doesNotThrow(() => new vm.Script(app('buildScript()')));

  // Draft
  $('.nav-item[data-screen="replace"]').click();
  assert.strictEqual($('#rp-mode').value, 'output');
  assert.strictEqual($('#rp-with-tag').closest('.check').hidden, true);
  assert.strictEqual($('#rp-warning').hidden, true);
  // Language change keeps the form
  $('.lang-btn[data-lang="en"]').click();
  assert.strictEqual($('#rp-mode').value, 'output');
  assert.strictEqual($('#rp-warning').hidden, true);
  $('.lang-btn[data-lang="pt"]').click();
  // History
  $('.js-clear-screen').click();
  app(`loadHistoryEntry(loadHistory().find(entry => entry.screen === 'replace'))`);
  assert.strictEqual(output(), code);
  assert.strictEqual($('#rp-find').value, 'minecraft:charcoal');
  // Script edit in place
  app('startEditScriptItem(loadScript()[0].id)');
  setField('#rp-with', 'minecraft:diamond');
  $('#rp-generate').click();
  $('#btn-add-script').click();
  assert.strictEqual(app('loadScript().map(e => e.screen)').join(','), 'replace,remove');
  assert(app('loadScript()[0].code').includes("'minecraft:diamond'"));
  // Search
  const input = $('#nav-search-input');
  const visible = () => $$('.nav-entry').filter(entry => !entry.hidden).map(entry => entry.dataset.screen);
  for (const query of ['substituir', 'replace', 'input/output']) {
    input.value = query;
    input.dispatchEvent(new ctx.Event('input'));
    assert.deepStrictEqual(visible(), ['replace'], query);
  }
  $('#nav-search-clear').click();
  ctx.localStorage.clear();
});

/* ------------------------------------------------------------------ */
/* Create: Mechanical Crafting and Item Drain                           */
/* ------------------------------------------------------------------ */
/* Runs a generated snippet and returns the recipe JSON it describes. */
function evalRecipe(code) {
  let json = null;
  const ingredient = value => (value.startsWith('#') ? { tag: value.slice(1) } : { item: value });
  const event = {
    custom: data => { json = data; },
    recipes: { create: { mechanical_crafting: (result, pattern, key) => {
      json = {
        type: 'create:mechanical_crafting',
        accept_mirrored: true,
        key: Object.fromEntries(Object.entries(key).map(([k, v]) => [k, ingredient(v)])),
        pattern,
        result
      };
      return { acceptMirrored: value => { json.accept_mirrored = value; } };
    } } }
  };
  vm.runInNewContext(code, { event, Item: { of: (id, count) => ({ count, id }) } });
  return JSON.parse(JSON.stringify(json));
}

function changeField(sel, value) {
  $(sel).value = value;
  $(sel).dispatchEvent(new ctx.Event('change'));
}

/* Draws a pattern by picking keys and clicking slots, like a user would. */
function drawMechanical({ result, pattern, key, accept_mirrored: mirrored }) {
  $('.nav-item[data-screen="mechanicalCrafting"]').click();
  $('.js-clear-screen').click();
  changeField('#mc-width', String(pattern[0].length));
  changeField('#mc-height', String(pattern.length));
  $('#mc-out').value = result.id;
  $('#mc-out-qty').value = String(result.count);
  $('#mc-mirrored').checked = mirrored;
  Object.entries(key).forEach(([symbol, ing]) => {
    const index = app('MC_SYMBOLS').indexOf(symbol);
    while (!$(`#mc-key-${index}`)) $('#mc-add-key').click();
    $(`#mc-key-${index}`).value = ing.item || ing.tag;
    $(`#mc-tag-${index}`).checked = Boolean(ing.tag);
    $$('#mc-keys .key-badge')[index].click();
    pattern.forEach((row, r) => row.split('').forEach((char, c) => {
      if (char === symbol) $(`#mc-grid [data-r="${r}"][data-c="${c}"]`).click();
    }));
  });
  $('#mc-generate').click();
  return $('#code-output-text').textContent;
}

/* Copied from Create mc1.21.1/dev, src/generated/resources/data/create/recipe/mechanical_crafting
   (without category and show_notification, which this recipe type does not use). */
const createMechanicalRecipes = [
  {
    type: 'create:mechanical_crafting',
    accept_mirrored: false,
    key: { A: { item: 'create:andesite_alloy' }, P: { tag: 'minecraft:planks' }, S: { tag: 'c:stones' } },
    pattern: [' AAA ', 'AAPAA', 'APSPA', 'AAPAA', ' AAA '],
    result: { count: 2, id: 'create:crushing_wheel' }
  },
  {
    type: 'create:mechanical_crafting',
    accept_mirrored: false,
    key: { H: { item: 'create:brass_hand' }, L: { tag: 'c:ingots/brass' }, R: { item: 'create:precision_mechanism' }, S: { tag: 'c:rods/wooden' } },
    pattern: [' L ', ' R ', 'SSS', 'SSS', ' H '],
    result: { count: 1, id: 'create:extendo_grip' }
  },
  {
    type: 'create:mechanical_crafting',
    accept_mirrored: true,
    key: { C: { tag: 'c:ingots/copper' }, L: { item: 'create:andesite_alloy' }, R: { item: 'create:precision_mechanism' }, S: { item: 'create:fluid_pipe' } },
    pattern: ['LRSSS', 'CC   '],
    result: { count: 1, id: 'create:potato_cannon' }
  },
  {
    type: 'create:mechanical_crafting',
    accept_mirrored: true,
    key: { B: { tag: 'c:ingots/brass' }, E: { tag: 'c:ender_pearls' }, G: { tag: 'c:glass_blocks' }, O: { tag: 'c:obsidians' }, P: { item: 'create:precision_mechanism' } },
    pattern: [' G ', 'GEG', ' P ', ' B ', ' O '],
    result: { count: 1, id: 'create:wand_of_symmetry' }
  }
];

check('Mechanical Crafting reproduces every recipe shipped by Create', () => {
  for (const recipe of createMechanicalRecipes) {
    assert.deepStrictEqual(evalRecipe(drawMechanical(recipe)), recipe, recipe.result.id);
  }
});

check('Mechanical Crafting resizing keeps hidden slots recoverable and out of the recipe', () => {
  drawMechanical(createMechanicalRecipes[0]);
  const full = $('#code-output-text').textContent;
  changeField('#mc-width', '2');
  changeField('#mc-height', '2');
  assert.strictEqual($$('#mc-grid .grid-cell').length, 4);
  assert.strictEqual($('#mc-outside').hidden, false);
  assert($('#mc-outside').textContent.includes('18'));
  $('#mc-generate').click();
  const small = evalRecipe($('#code-output-text').textContent);
  assert.deepStrictEqual(small.pattern, [' A', 'AA']);
  assert.deepStrictEqual(Object.keys(small.key), ['A']);

  app('saveDraft("mechanicalCrafting")');
  $('.nav-item[data-screen="furnace"]').click();
  $('.nav-item[data-screen="mechanicalCrafting"]').click();
  assert.strictEqual($$('#mc-grid .grid-cell').length, 4);
  changeField('#mc-width', '5');
  changeField('#mc-height', '5');
  assert.strictEqual($('#mc-outside').hidden, true);
  $('#mc-generate').click();
  assert.strictEqual($('#code-output-text').textContent, full);
});

check('Mechanical Crafting supports 81 distinct ingredients on a 9x9 grid', () => {
  const symbols = app('MC_SYMBOLS').split('');
  assert.strictEqual(new Set(symbols).size, 81);
  const recipe = {
    type: 'create:mechanical_crafting',
    accept_mirrored: true,
    key: Object.fromEntries(symbols.map((s, i) => [s, { item: `mypack:part_${i}` }])),
    pattern: Array.from({ length: 9 }, (_, r) => symbols.slice(r * 9, r * 9 + 9).join('')),
    result: { count: 1, id: 'mypack:machine' }
  };
  assert.deepStrictEqual(evalRecipe(drawMechanical(recipe)), recipe);
  assert.strictEqual($('#mc-add-key').hidden, true);
  $('.lang-btn[data-lang="en"]').click();
  $('#mc-generate').click();
  assert.deepStrictEqual(evalRecipe($('#code-output-text').textContent), recipe, 'extra keys must survive a language change');
  $('.lang-btn[data-lang="pt"]').click();
  $('.js-clear-screen').click();
  assert.strictEqual($$('#mc-keys .key-row').length, 4);
});

check('Mechanical Crafting slots erase, and empty grids or missing keys are rejected', () => {
  $('.nav-item[data-screen="mechanicalCrafting"]').click();
  $('.js-clear-screen').click();
  const slot = $('#mc-grid .grid-cell');
  slot.click();
  assert.strictEqual(slot.textContent, 'A');
  slot.click();
  assert.strictEqual(slot.textContent, ' ');
  slot.click();
  const rightClick = new ctx.Event('contextmenu');
  slot.dispatchEvent(rightClick);
  assert.strictEqual(slot.textContent, ' ');
  assert.strictEqual(rightClick.defaultPrevented, true);

  $('#mc-out').value = 'minecraft:chest';
  $('#mc-generate').click();
  assert.strictEqual($('#toast-msg').textContent, 'Preencha ao menos um slot da grade.');
  slot.click();
  $('#mc-generate').click();
  assert.strictEqual($('#toast-msg').textContent, 'Defina o item para: A.');
  $('#mc-key-0').value = 'bad id';
  $('#mc-generate').click();
  assert($('#mc-key-0').classList.contains('input-error'));
  assert($('#code-output-text').textContent.startsWith('//'));
  $('#mc-key-0').value = '#c:stones';
  $('#mc-generate').click();
  assert($('#code-output-text').textContent.includes("A: '#c:stones'"));
  $('#mc-clear').click();
  assert.strictEqual($$('#mc-grid .filled').length, 0);
});

check('Mechanical Crafting loads from history and edits a script entry in place', () => {
  ctx.localStorage.clear();
  const code = drawMechanical(createMechanicalRecipes[3]);
  $('#btn-add-script').click();
  drawMechanical(createMechanicalRecipes[2]);
  app(`loadHistoryEntry(loadHistory().find(e => e.code.includes('wand_of_symmetry')))`);
  $('#mc-generate').click();
  assert.strictEqual($('#code-output-text').textContent, code);

  app('startEditScriptItem(loadScript()[0].id)');
  $('#mc-out-qty').value = '3';
  $('#mc-generate').click();
  $('#btn-add-script').click();
  assert.strictEqual(app('loadScript().length'), 1);
  const built = app('buildScript()');
  assert(built.includes("Item.of('create:wand_of_symmetry', 3)"));
  assert.doesNotThrow(() => new vm.Script(built));
});

check('Item Drain matches Create emptying recipes and its optional output', () => {
  // Create mc1.21.1/dev: recipe/emptying/honey_bottle.json
  assert.deepStrictEqual(evalRecipe(clickExampleFor('emptying')), {
    type: 'create:emptying',
    ingredients: [{ item: 'minecraft:honey_bottle' }],
    results: [{ id: 'minecraft:glass_bottle' }, { id: 'create:honey', amount: 250 }]
  });
  $('#em-in').value = '#c:buckets/milk';
  $('#em-fluid').value = 'minecraft:milk';
  $('#em-mb').value = '1000';
  $('#em-out-qty').value = '2';
  $('#em-generate').click();
  const tagged = evalRecipe($('#code-output-text').textContent);
  assert.deepStrictEqual(tagged.ingredients, [{ tag: 'c:buckets/milk' }]);
  assert.deepStrictEqual(tagged.results, [{ id: 'minecraft:glass_bottle', count: 2 }, { id: 'minecraft:milk', amount: 1000 }]);
  $('#em-out').value = '';
  $('#em-generate').click();
  const before = $('#code-output-text').textContent;
  assert.deepStrictEqual(evalRecipe(before).results, [{ id: 'minecraft:milk', amount: 1000 }]);

  $('#em-mb').value = '1.5';
  $('#em-generate').click();
  assert($('#em-mb').classList.contains('input-error'));
  $('#em-mb').value = '';
  $('#em-generate').click();
  $('#em-mb').value = '250';
  $('#em-fluid').value = '';
  $('#em-generate').click();
  assert.strictEqual($('#code-output-text').textContent, before);
});

check('Item Drain is found by draining, drenagem and emptying', () => {
  const input = $('#nav-search-input');
  for (const query of ['draining', 'drenagem', 'emptying', 'item drain']) {
    input.value = query;
    input.dispatchEvent(new ctx.Event('input'));
    const visible = $$('.nav-entry').filter(entry => !entry.hidden).map(entry => entry.dataset.screen);
    assert.deepStrictEqual(visible, ['emptying'], query);
  }
  $('#nav-search-clear').click();
});

check('every ID field declares what it suggests, except recipe and modifier IDs', () => {
  const kinds = new Set(['item', 'item|tag', 'block', 'fluid', 'chemical', 'itemTag', 'fluidTag']);
  const untyped = [];
  for (const screen of Object.keys(app('SCREENS'))) {
    app(`renderScreen('${screen}', {})`);
    for (const el of $$('#screen-root input')) {
      if (el.dataset.ids) assert(kinds.has(el.dataset.ids), `${screen}: unknown kind ${el.dataset.ids}`);
      else if (el.dataset.v === 'id') untyped.push(el.id);
    }
  }
  assert.deepStrictEqual(untyped.sort(), ['fwa-id', 'fwc-id', 'fwct-id', 'fwe-id', 'fwem-id', 'fwf-id', 'fwm-id', 'fwmd-id', 'fwmd-modifier', 'fwwt-id', 'rm-id', 'rm-type', 'rp-id', 'rp-type']);
});

check('recipe utilities and the newer Create and Mekanism screens suggest the right kind', () => {
  const kinds = {
    remove: { 'rm-output': 'item', 'rm-input': 'item', 'rm-mod': undefined },
    replace: { 'rp-find': 'item', 'rp-with': 'item', 'rp-output': 'item', 'rp-input': 'item', 'rp-mod': undefined },
    mekCentrifuging: { 'mek-centrifuging-chemical-in': 'chemical', 'mek-centrifuging-out': 'chemical' },
    mekEvaporating: { 'mek-evaporating-fluid-in': 'fluid', 'mek-evaporating-out': 'fluid' },
    emptying: { 'em-in': 'item', 'em-fluid': 'fluid', 'em-out': 'item' },
    mechanicalCrafting: { 'mc-out': 'item', 'mc-key-0': 'item' }
  };
  for (const [screen, fields] of Object.entries(kinds)) {
    app(`renderScreen('${screen}', {})`);
    for (const [id, kind] of Object.entries(fields)) assert.strictEqual($(`#${id}`).dataset.ids, kind, id);
  }
});

check('Mechanical Crafting slots point to the key field that names their icon', () => {
  app("renderScreen('mechanicalCrafting', {})");
  $('#mc-add-key').click();
  $('#mc-grid .grid-cell').click();
  assert.strictEqual(app("slotKeyInput($$('#mc-grid .grid-cell')[0]).id"), 'mc-key-4');
  assert.strictEqual(app("slotKeyInput($$('#mc-grid .grid-cell')[1])"), null);
});

check('suggestion kind follows the selected type', () => {
  app("renderScreen('aeEntropy', {})");
  assert.strictEqual($('#ae-entropy-in').dataset.ids, 'block');
  $('#ae-entropy-in-type').value = 'fluid';
  $('#ae-entropy-out-type').value = 'drops';
  $('#ae-entropy-in-type').dispatchEvent(new ctx.Event('change'));
  assert.deepStrictEqual([$('#ae-entropy-in').dataset.ids, $('#ae-entropy-out').dataset.ids], ['fluid', 'item']);
  app("renderScreen('sequenced', {})");
  const [type, value] = [$('.sq-type'), $('.sq-val')];
  for (const [step, kind] of [['Filling', 'fluid'], ['Energizing', undefined], ['Deploying', 'item|tag']]) {
    type.value = step;
    type.dispatchEvent(new ctx.Event('change'));
    assert.strictEqual(value.dataset.ids, kind);
  }
  app("renderScreen('shaped', {})");
});

console.log(`\n${passed} tests passed.`);
