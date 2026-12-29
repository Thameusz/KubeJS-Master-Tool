/**
 * Projects: every read and write of project data goes through this file. No screens here;
 * project-panel.js draws the panel and app.js passes what must happen around a switch.
 *
 * A project is { id, name, pack }, where pack is the label of the modpack it was made with, plus one
 * stored value for each kind in DATA. Ids never change. History, language, favorites and the modpack
 * index belong to the browser, not to a project.
 *
 * To store something else per project, add it to DATA. If it lives outside localStorage, load it
 * and clean it up in change(), the only place where projects are switched and deleted.
 */
var Projects = (() => {
  const LIST_KEY = 'kubejs-master-tool-projects';
  const ACTIVE_KEY = 'kubejs-master-tool-project';
  const TABS_KEY = 'kubejs-master-tool-tabs';
  /* This project keeps the keys used before projects existed: nothing is moved, and older versions still read it. */
  const DEFAULT_ID = 'default';
  const DATA = {
    script: { key: 'kubejs-master-tool-script', empty: () => [], clean: cleanEntries },
    drafts: { key: 'kubejs-master-tool-drafts', empty: () => ({}), clean: cleanDrafts }
  };

  const isObject = value => Boolean(value) && typeof value === 'object' && !Array.isArray(value);
  const keyOf = (kind, id) => (id === DEFAULT_ID ? DATA[kind].key : `${DATA[kind].key}:${id}`);

  function readKey(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (_) { return fallback; }
  }

  /* ---------------------------------------------------------------- */
  /* List and data                                                    */
  /* ---------------------------------------------------------------- */
  let active = DEFAULT_ID;
  let hooks = { leave() {}, enter() {}, refresh() {} };

  function list() {
    const saved = readKey(LIST_KEY, null)?.projects;
    const projects = (Array.isArray(saved) ? saved : []).filter(p => isObject(p) && typeof p.id === 'string');
    // An older version may write to the first keys after that project was deleted: show it again.
    const hasFirst = projects.some(p => p.id === DEFAULT_ID);
    const inUse = () => { try { return localStorage.getItem(DATA.script.key) !== null; } catch (_) { return false; } };
    if (!hasFirst && (!projects.length || inUse())) projects.unshift({ id: DEFAULT_ID, name: '', pack: '' });
    return projects;
  }

  const saveList = projects => storeSet(LIST_KEY, { version: 1, projects });
  const find = id => list().find(p => p.id === id) || null;
  const current = () => find(active) || list()[0];
  const nameOf = project => project.name || t('project.default');

  function load(kind, id = active) {
    const value = readKey(keyOf(kind, id), null);
    const empty = DATA[kind].empty();
    return value && Array.isArray(value) === Array.isArray(empty) && typeof value === 'object' ? value : empty;
  }

  function save(kind, value, id = active) {
    // Deleted in another tab: writing would leave data that no project shows.
    if (!find(id)) return false;
    return storeSet(keyOf(kind, id), value);
  }

  function erase(id) {
    for (const kind of Object.keys(DATA)) { try { localStorage.removeItem(keyOf(kind, id)); } catch (_) {} }
  }

  function update(id, changes) {
    return saveList(list().map(p => (p.id === id ? { ...p, ...changes } : p)));
  }

  function uniqueName(name) {
    const base = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 60) || t('project.new');
    const taken = new Set(list().map(nameOf));
    let result = base;
    for (let n = 2; taken.has(result); n++) result = `${base} (${n})`;
    return result;
  }

  /** Adds a project without opening it. Returns its id, or '' when the browser refused to save it. */
  function create({ name = '', pack = '', ...data } = {}) {
    const id = `p${uid()}${uid()}`;
    const projects = [...list(), { id, name: uniqueName(name), pack }];
    const saved = Object.keys(DATA).every(kind => data[kind] === undefined || storeSet(keyOf(kind, id), data[kind])) && saveList(projects);
    if (saved) return id;
    erase(id);
    // Nothing was lost: the list on disk is the old one and the new keys are gone, so the note can go too.
    [LIST_KEY, ...Object.keys(DATA).map(kind => keyOf(kind, id))].forEach(key => unsavedKeys.delete(key));
    storeSet(ACTIVE_KEY, active);
    return '';
  }

  /**
   * The only way to another project. Leaving ends a script edit, saves the open form into the old
   * project and stops its timers; with `remove` the old project is deleted instead of saved.
   */
  function change(id, { remove = '' } = {}) {
    hooks.leave({ discard: remove === active || !find(active) });
    if (remove) {
      saveList(list().filter(p => p.id !== remove));
      erase(remove);
    }
    active = (find(id) || list()[0]).id;
    remember();
    announce('open');
    hooks.enter();
  }

  const open = (id) => { if (id !== active && find(id)) change(id); };

  function remove(id) {
    if (id !== active) {
      saveList(list().filter(p => p.id !== id));
      erase(id);
      hooks.refresh('list');
      return;
    }
    const all = list();
    const at = all.findIndex(p => p.id === id);
    change((all[at + 1] || all[at - 1] || {}).id, { remove: id });
  }

  /* ---------------------------------------------------------------- */
  /* Tabs                                                             */
  /* ---------------------------------------------------------------- */
  /* Each tab keeps its own open project; a new tab starts on the last one opened anywhere. */
  function remember() {
    try { sessionStorage.setItem(ACTIVE_KEY, active); } catch (_) {}
    storeSet(ACTIVE_KEY, active);
  }

  function recall() {
    const read = (store) => { try { return store().getItem(ACTIVE_KEY); } catch (_) { return null; } };
    const id = [read(() => sessionStorage), read(() => localStorage)].find(saved => saved && find(saved));
    active = id || list()[0].id;
    try { sessionStorage.setItem(ACTIVE_KEY, active); } catch (_) {}
  }

  let tab = '';
  const others = new Map();

  /* Writes to localStorage reach the other tabs as events, also over file://. */
  function announce(type) {
    try { localStorage.setItem(TABS_KEY, JSON.stringify({ tab, project: active, type, n: uid() })); } catch (_) {}
  }

  function onStorage({ key, newValue }) {
    if (key === TABS_KEY && newValue) {
      let message = null;
      try { message = JSON.parse(newValue); } catch (_) {}
      if (!message || message.tab === tab) return;
      const before = openElsewhere();
      if (message.type === 'gone') others.delete(message.tab); else others.set(message.tab, message.project);
      if (message.type === 'open') announce('here');
      if (before !== openElsewhere()) hooks.refresh('tabs');
    } else if (key === LIST_KEY) {
      if (find(active)) hooks.refresh('list');
      else { change(''); hooks.refresh('deleted'); }
    } else if (key === keyOf('script', active)) hooks.refresh('script');
  }

  const openElsewhere = () => [...others.values()].includes(active);

  /* ---------------------------------------------------------------- */
  /* Files                                                            */
  /* ---------------------------------------------------------------- */
  /*
   * Unknown fields are ignored on opening, and a higher version still opens with a notice, so a
   * later version can add data without breaking this one.
   */
  const PROJECT_FORMAT = 'kubejs-master-tool-project';
  const BACKUP_FORMAT = 'kubejs-master-tool-backup';
  const PROJECT_VERSION = 1;
  const BACKUP_VERSION = 2;
  const SCRIPT_MARK = '//@kubejs-master-tool ';

  function contents(project) {
    const data = Object.keys(DATA).map(kind => [kind, load(kind, project.id)]);
    return { name: nameOf(project), pack: project.pack || '', ...Object.fromEntries(data) };
  }

  const toFile = () => ({ format: PROJECT_FORMAT, version: PROJECT_VERSION, exportedAt: new Date().toISOString(), project: contents(current()) });

  /** `shared` is what belongs to the browser: { lang, history, favorites, collapsed }. */
  const toBackup = shared => ({ format: BACKUP_FORMAT, version: BACKUP_VERSION, exportedAt: new Date().toISOString(), ...shared, projects: list().map(contents) });

  /* Opened files are untrusted: only values of the expected type and size get through, never to be run or used as HTML. */
  const text = (value, max) => (typeof value === 'string' && value.length <= max ? value : '');
  const pairs = (value, keep, max) => Object.fromEntries((isObject(value) ? Object.entries(value) : [])
    .filter(([key, v]) => key.length <= 200 && key !== '__proto__' && keep(v, key)).slice(0, max));

  function cleanShaped(value) {
    if (!isObject(value)) return null;
    const keys = 'ABCDEFGH'.slice(0, Array.isArray(value.keys) && value.keys.length > 4 ? 8 : 4).split('');
    const cell = v => (keys.includes(v) ? v : ' ');
    const saved = isObject(value.keyValues) ? value.keyValues : {};
    return {
      keys,
      keyValues: Object.fromEntries(keys.map((k) => {
        const v = saved[k];
        return [k, typeof v === 'string' ? text(v, 2000) : { value: text(v?.value, 2000), tag: Boolean(v?.tag) }];
      })),
      grid: [0, 1, 2].map(r => [0, 1, 2].map(c => cell(value.grid?.[r]?.[c])))
    };
  }

  function cleanSnapshot(value) {
    if (!isObject(value)) return null;
    return {
      fields: pairs(value.fields, v => typeof v === 'boolean' || (typeof v === 'string' && v.length <= 2000), 2000),
      lists: pairs(value.lists, v => Number.isInteger(v) && v >= 0, 50),
      shaped: cleanShaped(value.shaped)
    };
  }

  const isEntry = e => isObject(e) && Boolean(text(e.code, 200000).trim());

  function cleanEntry(e) {
    const screen = text(e.screen, 60);
    return {
      id: uid(),
      // A screen this version does not have keeps its name, but "constructor" and the like are not screens.
      screen: screen in {} ? '' : screen,
      registry: ID_RE.test(text(e.registry, 200)) ? e.registry : '',
      code: e.code,
      snapshot: cleanSnapshot(e.snapshot)
    };
  }

  function cleanEntries(value) {
    return (Array.isArray(value) ? value : []).filter(isEntry).slice(0, 5000).map(cleanEntry);
  }

  function cleanHistory(value) {
    return (Array.isArray(value) ? value : []).filter(isEntry).slice(0, 500)
      .map((e) => { const { registry, ...entry } = cleanEntry(e); return { ...entry, pinned: e.pinned === true }; })
      .filter(e => e.snapshot && Object.hasOwn(SCREENS, e.screen));
  }

  function cleanDrafts(value) {
    const drafts = pairs(value, (v, screen) => Object.hasOwn(SCREENS, screen) && isObject(v), 200);
    return Object.fromEntries(Object.entries(drafts).map(([screen, snapshot]) => [screen, cleanSnapshot(snapshot)]));
  }

  function cleanProject(value) {
    const data = Object.entries(DATA).map(([kind, { clean }]) => [kind, clean(value[kind])]);
    return { name: text(value.name, 200), pack: text(value.pack, 300), ...Object.fromEntries(data) };
  }

  function cleanShared(data) {
    const strings = value => (Array.isArray(value) ? value : []).filter(v => typeof v === 'string').slice(0, 500);
    return {
      lang: data.lang === 'pt' || data.lang === 'en' ? data.lang : '',
      history: cleanHistory(data.history),
      favorites: strings(data.favorites),
      collapsed: strings(data.collapsed)
    };
  }

  const isNewer = (data, known) => Number(data.version) > known;

  /**
   * Reads a project file or a backup of any version. Returns { projects, shared, newer }, with
   * shared null for a single project. Throws when it is neither.
   */
  function parseFile(source) {
    const data = JSON.parse(source.replace(/^\uFEFF/, ''));
    if (!isObject(data)) throw new Error('format');
    if (isObject(data.project)) return { projects: [cleanProject(data.project)], shared: null, newer: isNewer(data, PROJECT_VERSION) };
    if (Array.isArray(data.projects)) {
      const projects = data.projects.filter(isObject).slice(0, 200).map(cleanProject);
      if (!projects.length) throw new Error('format');
      return { projects, shared: cleanShared(data), newer: isNewer(data, BACKUP_VERSION) };
    }
    // Backups from before projects: one script, one set of drafts.
    if (!Array.isArray(data.script) && !isObject(data.drafts)) throw new Error('format');
    return { projects: [cleanProject({ name: '', script: data.script, drafts: data.drafts })], shared: cleanShared(data), newer: false };
  }

  /* cyrb53: only tells whether the code changed, it protects nothing. Line endings and final blanks do not count. */
  function hashCode(code) {
    const source = code.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').trimEnd();
    let a = 0xdeadbeef;
    let b = 0x41c6ce57;
    for (let i = 0; i < source.length; i++) {
      const c = source.charCodeAt(i);
      a = Math.imul(a ^ c, 2654435761);
      b = Math.imul(b ^ c, 1597334677);
    }
    a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
    b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
    return (4294967296 * (2097151 & b) + (a >>> 0)).toString(36);
  }

  /** Adds one comment line that lets the downloaded script be opened here as forms again. */
  function signScript(code) {
    const { name, pack, script } = contents(current());
    const json = JSON.stringify({ version: PROJECT_VERSION, hash: hashCode(code), name, pack, script });
    // Plain ASCII: no character can end the comment early or be damaged by another editor's encoding.
    return `${code.trimEnd()}\n${SCRIPT_MARK}${json.replace(/[\u007f-\uffff]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)}\n`;
  }

  const markedLine = source => source.split(/\r\n?|\n/).filter(line => line.startsWith(SCRIPT_MARK)).pop() || '';
  const isMarked = source => Boolean(markedLine(source));

  /** Like parseFile, plus `edited` when the code no longer matches the forms. Null without the line. */
  function parseScript(source) {
    const line = markedLine(source);
    if (!line) return null;
    const data = JSON.parse(line.slice(SCRIPT_MARK.length));
    if (!isObject(data) || !Array.isArray(data.script)) throw new Error('format');
    const code = source.split(/\r\n?|\n/).filter(l => !l.startsWith(SCRIPT_MARK)).join('\n');
    return { projects: [cleanProject(data)], shared: null, newer: isNewer(data, PROJECT_VERSION), edited: hashCode(code) !== data.hash };
  }

  /* ---------------------------------------------------------------- */
  /** hooks: leave({ discard }), enter(), refresh(reason) with reason list, script, tabs or deleted. */
  function init(callbacks) {
    hooks = callbacks;
    tab = uid();
    recall();
    window.addEventListener('storage', onStorage);
    window.addEventListener('pagehide', () => announce('gone'));
    window.addEventListener('pageshow', () => announce('open'));
    announce('open');
  }

  return {
    init, list, current, nameOf, load, save, create, open, remove, openElsewhere,
    rename: (id, name) => update(id, { name: name.trim() === nameOf(find(id)) ? find(id).name : uniqueName(name) }),
    setPack: (id, pack) => update(id, { pack }),
    /** True when both are known and the project was made with another modpack. label is null without one loaded. */
    packDiffers: label => Boolean(label !== null && label !== undefined && current().pack && current().pack !== label),
    toFile, toBackup, parseFile, signScript, parseScript, isMarked
  };
})();
