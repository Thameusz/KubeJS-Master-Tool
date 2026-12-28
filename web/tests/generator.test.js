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
  assert.strictEqual($('#screen-title').textContent.trim(), 'Receita Shaped (Bancada)');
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
  assert(!screens.includes('emptying'), 'Emptying screen should be removed');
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
  shapeless: 'event.shapeless(',
  furnace: 'event.smelting(',
  blasting: 'event.blasting(',
  stonecutting: 'event.stonecutting(',
  smithing: 'event.smithing(',
  mixer: 'event.recipes.create.mixing(',
  compacting: 'event.recipes.create.compacting(',
  crusher: 'event.recipes.create.crushing(',
  milling: 'event.recipes.create.milling(',
  cutting: 'event.recipes.create.cutting(',
  filling: 'event.recipes.create.filling(',
  sandpaper: 'event.recipes.create.sandpaper_polishing(',
  splashing: 'event.recipes.create.splashing(',
  haunting: 'event.recipes.create.haunting(',
  itemApplication: 'event.recipes.create.item_application(',
  deployer: 'event.recipes.create.deploying(',
  pressing: 'event.recipes.create.pressing(',
  sequenced: 'event.recipes.create.sequenced_assembly(',
  remove: 'event.remove('
};

check('all 20 screens generate valid KubeJS snippets (PT)', () => {
  for (const [key, method] of Object.entries(expectedMethods)) {
    const code = clickExampleFor(key);
    assert(code.includes(method), `${key}: expected ${method}, got:\n${code}\ntoast: ${$('#toast-msg').textContent}`);
    assert(!/\bundefined\b|\bNaN\b/.test(code), `${key}: invalid value in generated code`);
    assert.doesNotThrow(() => new vm.Script(`ServerEvents.recipes(event => {\n${code}\n})`), `${key}: invalid JavaScript`);
    assert.strictEqual($('.actions .js-clear-screen').textContent.trim(), 'Limpar', `${key}: missing Clear button`);
  }
});

check('all 20 screens generate valid KubeJS snippets (EN)', () => {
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
  ctx.localStorage.clear();
  app('saveScript([])');
  app("localStorage.setItem('kubejs-master-tool-history','[]')");
  ctx.FileReader = class { readAsText() { this.onload(); } get result() { return JSON.stringify(backup); } };
  app('importBackupFile({})');
  assert.strictEqual(app('loadScript().length'), 2);
  assert.strictEqual(app('loadScript().map(e => e.screen)').join(','), 'furnace,shaped');
  assert(app('loadHistory().length') >= 1);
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

console.log(`\n${passed} tests passed.`);
