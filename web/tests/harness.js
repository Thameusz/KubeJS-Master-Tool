/**
 * Shared by the test files: a minimal DOM shim that runs the site's own scripts in Node,
 * with a clock the test controls, storage that can fail or be shared by two "tabs", and no dependencies.
 */
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');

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

const dataAttr = key => `data-${key.replace(/[A-Z]/g, c => `-${c.toLowerCase()}`)}`;

class FakeEvent {
  constructor(type, init = {}) {
    Object.assign(this, init);
    this.type = type;
    this.target = null;
    this.defaultPrevented = false;
    this._stop = false;
    this._stopImm = false;
  }
  preventDefault() { this.defaultPrevented = true; }
  stopPropagation() { this._stop = true; }
  composedPath() { return this._path || []; }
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
    // Reflects both ways, like in a browser, so [data-x] and [hidden] selectors see changes made from code.
    this.dataset = new Proxy({}, {
      get: (_, key) => (typeof key === 'string' && this.attributes.has(dataAttr(key)) ? this.attributes.get(dataAttr(key)) : undefined),
      set: (_, key, value) => { this.attributes.set(dataAttr(key), String(value)); return true; },
      deleteProperty: (_, key) => { this.attributes.delete(dataAttr(key)); return true; },
      has: (_, key) => this.attributes.has(dataAttr(key))
    });
    this.style = { setProperty() {} };
    this.value = this.attributes.get('value') || '';
    this.checked = this.attributes.has('checked');
  }

  get hidden() { return this.attributes.has('hidden'); }
  set hidden(on) { if (on) this.attributes.set('hidden', ''); else this.attributes.delete('hidden'); }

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
  }
  removeAttribute(name) {
    this.attributes.delete(name);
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
    event._path = path;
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
  focus() {
    let top = this;
    while (top.parentElement) top = top.parentElement;
    if (top._doc) top._doc.activeElement = this;
  }

  matches(selector) { return matchesSelector(this, selector); }
  contains(node) {
    for (let n = node; n; n = n.parentElement) if (n === this) return true;
    return false;
  }
  get isConnected() {
    let n = this;
    while (n.parentElement) n = n.parentElement;
    return n.tagName === 'HTML';
  }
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
  contains(node) { return this.documentElement.contains(node); }
  getElementById(id) { return this.documentElement.querySelector(`#${id}`); }
  querySelector(sel) { return this.documentElement.querySelector(sel); }
  querySelectorAll(sel) { return this.documentElement.querySelectorAll(sel); }
}

/* ------------------------------------------------------------------ */
/* Clock and storage                                                  */
/* ------------------------------------------------------------------ */
const settle = () => new Promise(resolve => setImmediate(resolve));

/** Timers only run inside tick(), so a test decides when a debounce ends. */
class Clock {
  constructor() { this.now = 0; this.seq = 0; this.timers = new Map(); }
  set(fn, ms = 0) { this.timers.set(++this.seq, { fn, at: this.now + Math.max(0, Number(ms) || 0) }); return this.seq; }
  clear(id) { this.timers.delete(id); }
  async tick(ms) {
    const end = this.now + ms;
    await settle();
    for (;;) {
      const next = [...this.timers].filter(([, t]) => t.at <= end).sort((a, b) => a[1].at - b[1].at || a[0] - b[0])[0];
      if (!next) break;
      this.timers.delete(next[0]);
      this.now = Math.max(this.now, next[1].at);
      next[1].fn();
      await settle();
    }
    this.now = end;
  }
}

/** localStorage shared by every sandbox that receives it; writes reach the others as "storage" events. */
class SharedStorage {
  constructor() { this.data = new Map(); this.tabs = new Set(); this.full = false; }
  view(tab) {
    if (tab) this.tabs.add(tab);
    const notify = (key, oldValue, newValue) => {
      for (const other of this.tabs) if (other !== tab && oldValue !== newValue) other.fire('storage', { key, oldValue, newValue });
    };
    const get = key => (this.data.has(key) ? this.data.get(key) : null);
    return {
      getItem: get,
      setItem: (key, value) => {
        if (this.full) throw Object.assign(new Error('quota'), { name: 'QuotaExceededError' });
        const old = get(key);
        this.data.set(key, String(value));
        notify(key, old, String(value));
      },
      removeItem: (key) => { const old = get(key); this.data.delete(key); notify(key, old, null); },
      clear: () => this.data.clear()
    };
  }
}

/* ------------------------------------------------------------------ */
/* Site                                                               */
/* ------------------------------------------------------------------ */
/* The modpack files need IndexedDB, canvas and layout; pack.test.js and the browser cover them. */
const BROWSER_ONLY = new Set(['pack-import.js', 'pack-icons.js', 'pack-panel.js', 'id-suggest.js', 'vanilla-data.js']);
const scripts = new Map();

function compile(file) {
  if (!scripts.has(file)) scripts.set(file, new vm.Script(fs.readFileSync(file, 'utf8'), { filename: file }));
  return scripts.get(file);
}

/** Opens the site found in `web` with the scripts its index.html lists, in the same order. */
function createSandbox({ web = ROOT, storage = new SharedStorage(), session = new SharedStorage(), extra = [], globals = {} } = {}) {
  const html = fs.readFileSync(path.join(web, 'index.html'), 'utf8');
  const document = new FakeDocument();
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  assert(bodyMatch, 'index.html must contain a <body>');
  document.body.innerHTML = bodyMatch[1];
  const markDoc = (el) => { el._doc = document; el.children.forEach(markDoc); };
  markDoc(document.documentElement);

  const clock = new Clock();
  const tab = { fire: (type, init) => document.dispatchEvent(new FakeEvent(type, init)) };
  const sandbox = {
    document,
    localStorage: storage.view(tab),
    sessionStorage: session.view(),
    navigator: { clipboard: { writeText: async () => {} } },
    setTimeout: (fn, ms) => clock.set(fn, ms),
    clearTimeout: id => clock.clear(id),
    requestAnimationFrame: fn => clock.set(fn, 16),
    AbortController,
    queueMicrotask,
    Blob: class Blob { constructor(parts) { this.parts = parts; } },
    URL: { createObjectURL: () => 'blob:fake', revokeObjectURL: () => {} },
    Event: FakeEvent,
    console,
    ...globals
  };
  sandbox.window = sandbox;
  sandbox.addEventListener = (type, fn) => document.addEventListener(type, fn);
  vm.createContext(sandbox);
  const listed = [...html.matchAll(/<script src="([^"]+)"/g)].map(m => m[1]);
  for (const src of listed.filter(src => !BROWSER_ONLY.has(src) || extra.includes(src))) compile(path.join(web, src)).runInContext(sandbox);
  // Not enumerable on the page: only the tests use these.
  Object.defineProperties(sandbox, { clock: { value: clock }, storage: { value: storage }, session: { value: session } });
  return sandbox;
}

/** Short helpers bound to one sandbox. */
function helpers(ctx) {
  return {
    app: expr => vm.runInContext(expr, ctx),
    $: sel => ctx.document.querySelector(sel),
    $$: sel => ctx.document.querySelectorAll(sel)
  };
}

module.exports = { ROOT, FakeEvent, FakeElement, SharedStorage, createSandbox, helpers, settle };
