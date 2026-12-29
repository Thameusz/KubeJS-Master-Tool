/**
 * Modpack reader: extracts item, block, fluid, chemical and tag IDs (plus their
 * EN/PT names) from mod jars. Everything runs locally, nothing is uploaded.
 *
 * Jars are zips: only the central directory and the few entries we need are read
 * through Blob.slice, so a pack with hundreds of mods never sits in memory.
 * No DOM here: the same code runs in Node for the tests and the vanilla data script.
 */
const PackImport = (() => {
  const MAX_ENTRY = 64 * 1024 * 1024;
  const MAX_DEPTH = 3;
  const EOCD = 0x06054b50, EOCD64 = 0x06064b50, EOCD64_LOCATOR = 0x07064b50, CENTRAL = 0x02014b50, LOCAL = 0x04034b50;

  class PackError extends Error {
    constructor(code, detail = '') {
      super(detail ? `${code}: ${detail}` : code);
      this.code = code;
      this.detail = detail;
    }
  }

  /* ---------------------------------------------------------------- */
  /* Zip                                                              */
  /* ---------------------------------------------------------------- */
  const u64 = (view, at) => view.getUint32(at, true) + view.getUint32(at + 4, true) * 0x100000000;

  async function readRange(blob, start, end) {
    return new Uint8Array(await blob.slice(start, end).arrayBuffer());
  }

  /** Reads the central directory. `keep(path)` limits which entries are retained. */
  async function openZip(blob, keep = () => true) {
    const tailStart = Math.max(0, blob.size - 65557);
    const tail = await readRange(blob, tailStart, blob.size);
    const tv = new DataView(tail.buffer, tail.byteOffset, tail.byteLength);
    let at = -1;
    for (let i = tail.length - 22; i >= 0; i--) {
      if (tv.getUint32(i, true) === EOCD) { at = i; break; }
    }
    if (at < 0) throw new PackError('zip');
    let size = tv.getUint32(at + 12, true);
    let offset = tv.getUint32(at + 16, true);
    if (at >= 20 && tv.getUint32(at - 20, true) === EOCD64_LOCATOR) {
      const start = u64(tv, at - 20 + 8);
      const rec = await readRange(blob, start, start + 56);
      const rv = new DataView(rec.buffer);
      if (rec.length < 56 || rv.getUint32(0, true) !== EOCD64) throw new PackError('zip');
      size = u64(rv, 40);
      offset = u64(rv, 48);
    }
    if (offset + size > blob.size) throw new PackError('zip');

    const dir = await readRange(blob, offset, offset + size);
    const dv = new DataView(dir.buffer);
    const decoder = new TextDecoder();
    const entries = new Map();
    let p = 0;
    while (p + 46 <= dir.length) {
      if (dv.getUint32(p, true) !== CENTRAL) throw new PackError('zip');
      const nameLen = dv.getUint16(p + 28, true);
      const extraLen = dv.getUint16(p + 30, true);
      const next = p + 46 + nameLen + extraLen + dv.getUint16(p + 32, true);
      const path = decoder.decode(dir.subarray(p + 46, p + 46 + nameLen)).replace(/\\/g, '/');
      if (!path.endsWith('/') && keep(path)) {
        const entry = {
          path,
          encrypted: Boolean(dv.getUint16(p + 8, true) & 1),
          method: dv.getUint16(p + 10, true),
          csize: dv.getUint32(p + 20, true),
          usize: dv.getUint32(p + 24, true),
          offset: dv.getUint32(p + 42, true)
        };
        // Zip64 extra field: only the values that overflowed are present, in order.
        const extraEnd = p + 46 + nameLen + extraLen;
        for (let x = p + 46 + nameLen; x + 4 <= extraEnd; x += 4 + dv.getUint16(x + 2, true)) {
          if (dv.getUint16(x, true) !== 1) continue;
          let v = x + 4;
          for (const key of ['usize', 'csize', 'offset']) {
            if (entry[key] === 0xffffffff && v + 8 <= extraEnd) { entry[key] = u64(dv, v); v += 8; }
          }
          break;
        }
        entries.set(path, entry);
      }
      p = next;
    }
    return { blob, entries };
  }

  async function inflate(blob) {
    if (typeof DecompressionStream !== 'function') throw new PackError('noInflate');
    return new Response(blob.stream().pipeThrough(new DecompressionStream('deflate-raw')));
  }

  /** Compressed bytes of an entry, as a slice (no copy). */
  async function entryRange(zip, entry) {
    if (entry.encrypted) throw new PackError('zip', entry.path);
    if (entry.raw) return zip.blob.slice(entry.offset, entry.offset + entry.csize);
    const head = await readRange(zip.blob, entry.offset, entry.offset + 30);
    const hv = new DataView(head.buffer);
    if (head.length < 30 || hv.getUint32(0, true) !== LOCAL) throw new PackError('zip', entry.path);
    const start = entry.offset + 30 + hv.getUint16(26, true) + hv.getUint16(28, true);
    if (start + entry.csize > zip.blob.size) throw new PackError('zip', entry.path);
    return zip.blob.slice(start, start + entry.csize);
  }

  async function entryBlob(zip, entry) {
    const raw = await entryRange(zip, entry);
    if (entry.method === 0) return raw;
    if (entry.method !== 8) throw new PackError('zip', entry.path);
    try {
      return await (await inflate(raw)).blob();
    } catch (err) {
      throw err instanceof PackError ? err : new PackError('zip', entry.path);
    }
  }

  async function entryBytes(zip, entry) {
    if (entry.usize > MAX_ENTRY) throw new PackError('zip', entry.path);
    return new Uint8Array(await (await entryBlob(zip, entry)).arrayBuffer());
  }

  async function entryText(zip, entry) {
    return new TextDecoder().decode(await entryBytes(zip, entry));
  }

  /** Mods ship JSON that Minecraft's lenient parser accepts: comments, trailing commas, raw control chars. */
  function parseJson(text) {
    const src = text.replace(/^\uFEFF/, '');
    try { return JSON.parse(src); } catch (_) {}
    const cleaned = src
      .replace(/"(?:[^"\\]|\\[\s\S])*"|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, m => (m[0] === '"'
        ? m.replace(/[\u0000-\u001f]/g, c => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`)
        : ' '))
      .replace(/("(?:[^"\\]|\\.)*")|,(\s*[}\]])/g, (m, str, end) => str || end);
    return JSON.parse(cleaned);
  }

  /* ---------------------------------------------------------------- */
  /* Extraction                                                       */
  /* ---------------------------------------------------------------- */
  const NS_RE = /^[a-z0-9_.-]+$/;
  const PATH_RE = /^[a-z0-9_./-]+$/;
  const LANG_RE = /^assets\/([^/]+)\/lang\/(en_us|pt_br)\.json$/i;
  const MODEL_RE = /^assets\/([^/]+)\/models\/(.+)\.json$/;
  const DEF_RE = /^assets\/([^/]+)\/items\/(.+)\.json$/;
  const STATE_RE = /^assets\/([^/]+)\/blockstates\/(.+)\.json$/;
  const TEXTURE_RE = /^assets\/([^/]+)\/textures\/(.+)\.png(\.mcmeta)?$/;
  const TAG_RE = /^data\/([^/]+)\/tags\/(items?|fluids?|mekanism\/chemical|gases|infuse_types|pigments|slurries)\/(.+)\.json$/;
  const RECIPE_RE = /^data\/([^/]+)\/recipes?\/(.+)\.json$/;
  const MOD_META_RE = /^(META-INF\/(neoforge\.)?mods\.toml|fabric\.mod\.json|quilt\.mod\.json)$/;
  const NESTED_RE = /^META-INF\/(jarjar|jars)\/.+\.jar$/i;
  const FLOWING_RE = /(^|\/)flowing_|_flowing$/;
  const CHEMICAL_LANG = new Set(['chemical', 'gas', 'infuse_type', 'pigment', 'slurry']);
  const TAG_KIND = { item: 'item', items: 'item', fluid: 'fluid', fluids: 'fluid' };

  const isResource = path => MODEL_RE.test(path) || DEF_RE.test(path) || TEXTURE_RE.test(path);
  const keepInJar = path => isResource(path) || LANG_RE.test(path) || STATE_RE.test(path)
    || TAG_RE.test(path) || RECIPE_RE.test(path) || MOD_META_RE.test(path) || NESTED_RE.test(path) || path === 'version.json';

  function cleanName(value) {
    if (typeof value !== 'string') return '';
    return value.replace(/§./g, '').replace(/%(\d+\$)?[sd]/g, '').replace(/\s+/g, ' ').trim();
  }

  /** Accumulates raw data from every jar; IDs are only decided in finalize(), once all jars were seen. */
  class Collector {
    constructor() {
      this.spaces = new Map();
      this.tags = { item: new Set(), fluid: new Set(), chemical: new Set() };
      this.refs = { item: new Set(), fluid: new Set(), chemical: new Set() };
      this.recipes = new Set();
      this.modNames = new Map();
      this.resources = new Map();
    }

    space(ns) {
      let s = this.spaces.get(ns);
      if (!s) {
        s = {
          lang: { item: new Map(), block: new Map(), fluid: new Map(), fluid_type: new Map(), chemical: new Map() },
          models: new Set(), defs: new Set(), states: new Set(), still: new Set(), ownLang: false
        };
        this.spaces.set(ns, s);
      }
      return s;
    }

    addPath(path, zip, entry) {
      let m;
      if ((m = MODEL_RE.exec(path))) {
        if (m[2].startsWith('item/')) this.space(m[1]).models.add(m[2].slice(5));
      } else if ((m = DEF_RE.exec(path))) this.space(m[1]).defs.add(m[2]);
      else if ((m = STATE_RE.exec(path))) this.space(m[1]).states.add(m[2]);
      else if ((m = TEXTURE_RE.exec(path))) {
        const still = m[2].match(/([^/]+)_still$/);
        if (still) this.space(m[1]).still.add(still[1]);
      } else {
        // The path is the whole ID, so recipe files are never opened.
        if ((m = RECIPE_RE.exec(path)) && NS_RE.test(m[1]) && PATH_RE.test(m[2])) this.recipes.add(`${m[1]}:${m[2]}`);
        return;
      }
      if (isResource(path) && !this.resources.has(path)) this.resources.set(path, { zip, entry });
    }

    /** fileNs is the namespace folder the file came from: mods also translate keys of other mods. */
    addLang(fileNs, locale, json) {
      const slot = locale === 'pt_br' ? 1 : 0;
      for (const key of Object.keys(json)) {
        const a = key.indexOf('.');
        const b = key.indexOf('.', a + 1);
        if (a < 1 || b < 0) continue;
        const type = key.slice(0, a);
        const group = CHEMICAL_LANG.has(type) ? 'chemical' : type;
        const ns = key.slice(a + 1, b);
        if (!['item', 'block', 'fluid', 'fluid_type', 'chemical'].includes(group) || !NS_RE.test(ns)) continue;
        const name = cleanName(json[key]);
        if (!name) continue;
        const space = this.space(ns);
        if (ns === fileNs) space.ownLang = true;
        const map = space.lang[group];
        const path = key.slice(b + 1);
        const names = map.get(path) || ['', ''];
        if (!names[slot]) names[slot] = name;
        map.set(path, names);
      }
    }

    addTag(kind, id, json) {
      this.tags[kind].add(id);
      for (const value of Array.isArray(json?.values) ? json.values : []) {
        const ref = typeof value === 'string' ? value : value?.id;
        if (typeof ref === 'string' && !ref.startsWith('#') && ref.includes(':')) this.refs[kind].add(ref);
      }
    }

    /**
     * Lang files mix real entries with tooltips and descriptions, and models/item mixes items
     * with model parts. An item therefore needs an item model (the game requires one) plus
     * either a name or a mention in an item tag.
     * `vanilla` holds the game's own IDs, which are left out: mods retexture and rename them.
     */
    finalize({ vanilla = new Set() } = {}) {
      const items = [], fluids = [], chemicals = [];
      const refsOf = (kind) => {
        const out = new Map();
        for (const id of this.refs[kind]) {
          const [ns, path] = id.split(':');
          if (!out.has(ns)) out.set(ns, new Set());
          out.get(ns).add(path);
        }
        return out;
      };
      const itemRefs = refsOf('item'), fluidRefs = refsOf('fluid'), chemicalRefs = refsOf('chemical');
      const none = new Set();

      for (const [ns, s] of this.spaces) {
        if (!NS_RE.test(ns)) continue;
        const hasModels = s.models.size + s.defs.size > 0;
        if (!hasModels && !s.ownLang) continue;
        const isItem = path => s.models.has(path) || s.defs.has(path);
        const found = new Map();
        const put = (path, names, flag) => {
          const cur = found.get(path);
          if (cur) cur.flags |= flag;
          else if (PATH_RE.test(path)) found.set(path, { names, flags: flag });
        };
        // Description keys turn "/" into ".", so a dotted key may be a nested ID or just a tooltip.
        const resolve = (key, known) => {
          if (known(key)) return key;
          const nested = key.replace(/\./g, '/');
          return nested !== key && known(nested) ? nested : '';
        };

        for (const [key, names] of s.lang.item) {
          const path = hasModels ? resolve(key, isItem) : (key.includes('.') ? '' : key);
          if (path) put(path, names, 1);
        }
        for (const [key, names] of s.lang.block) {
          const asItem = hasModels ? resolve(key, isItem) : (key.includes('.') ? '' : key);
          const asBlock = s.states.size ? resolve(key, p => s.states.has(p)) : asItem;
          if (asItem) put(asItem, names, 1);
          if (asBlock) put(asBlock, names, 2);
        }
        for (const path of s.defs) put(path, ['', ''], 1);
        for (const path of itemRefs.get(ns) || none) if (isItem(path)) put(path, ['', ''], 1);
        for (const [path, e] of found) if (!vanilla.has(`${ns}:${path}`)) items.push([`${ns}:${path}`, e.names[0], e.names[1], e.flags]);

        const fluidPaths = new Set();
        const isFluid = p => fluidRefs.get(ns)?.has(p) || s.still.has(p) || s.models.has(`${p}_bucket`) || s.defs.has(`${p}_bucket`);
        for (const p of fluidRefs.get(ns) || none) fluidPaths.add(p);
        for (const p of s.lang.fluid_type.keys()) if (!p.includes('.')) fluidPaths.add(p);
        for (const p of s.lang.fluid.keys()) if (!p.includes('.') && isFluid(p)) fluidPaths.add(p);
        for (const p of s.lang.block.keys()) {
          if (!found.has(p) || found.get(p).flags & 1 || p === 'powder_snow') continue;
          if (s.models.has(`${p}_bucket`) || s.defs.has(`${p}_bucket`)) fluidPaths.add(p);
        }
        for (const p of fluidPaths) {
          if (!PATH_RE.test(p) || FLOWING_RE.test(p) || vanilla.has(`${ns}:${p}`)) continue;
          const names = s.lang.fluid_type.get(p) || s.lang.fluid.get(p) || s.lang.block.get(p) || ['', ''];
          fluids.push([`${ns}:${p}`, names[0], names[1]]);
        }

        const chemPaths = new Set(chemicalRefs.get(ns) || none);
        for (const p of s.lang.chemical.keys()) if (!p.includes('.') && p !== 'empty') chemPaths.add(p);
        for (const p of chemPaths) {
          if (!PATH_RE.test(p)) continue;
          const names = s.lang.chemical.get(p) || ['', ''];
          chemicals.push([`${ns}:${p}`, names[0], names[1]]);
        }
      }

      const byId = (a, b) => (a[0] < b[0] ? -1 : 1);
      const tags = {};
      for (const kind of Object.keys(this.tags)) tags[kind] = [...this.tags[kind]].sort();
      const index = { items: items.sort(byId), fluids: fluids.sort(byId), chemicals: chemicals.sort(byId), tags, recipes: [...this.recipes].sort() };
      index.mods = this.countMods(index);
      return index;
    }

    countMods({ items, fluids, chemicals, tags }) {
      const mods = new Map();
      const bump = (id, key) => {
        const ns = id.slice(0, id.indexOf(':'));
        if (!mods.has(ns)) mods.set(ns, { ns, name: this.modNames.get(ns) || '', items: 0, blocks: 0, fluids: 0, chemicals: 0, tags: 0 });
        mods.get(ns)[key]++;
      };
      items.forEach(e => bump(e[0], e[3] & 1 ? 'items' : 'blocks'));
      fluids.forEach(e => bump(e[0], 'fluids'));
      chemicals.forEach(e => bump(e[0], 'chemicals'));
      Object.values(tags).forEach(list => list.forEach(id => bump(id, 'tags')));
      return [...mods.values()].sort((a, b) => b.items - a.items || b.tags - a.tags || (a.ns < b.ns ? -1 : 1));
    }
  }

  function readModNames(path, text, names) {
    const add = (id, name) => { if (id && name && !names.has(id)) names.set(id, name); };
    if (path.endsWith('.toml')) {
      for (const block of text.split(/^\s*\[\[\s*mods\s*\]\]/m).slice(1)) {
        const own = block.split(/^\s*\[/m)[0];
        const get = key => (own.match(new RegExp(`^\\s*${key}\\s*=\\s*(["'])(.*?)\\1`, 'm')) || [])[2];
        add(get('modId'), get('displayName'));
      }
      return;
    }
    const json = parseJson(text);
    if (json.quilt_loader) add(json.quilt_loader.id, json.quilt_loader.metadata?.name);
    else add(json.id, json.name);
  }

  /* ---------------------------------------------------------------- */
  /* Import                                                           */
  /* ---------------------------------------------------------------- */
  const CLIENT_NAME_RE = /(^|\/)(minecraft-)?\d+\.\d+(\.\d+)?(-client)?\.jar$/i;
  const isJar = path => /\.jar$/i.test(path);
  const isContainer = path => /\.(zip|mrpack)$/i.test(path);

  /** From everything in a chosen folder or zip, keeps the mods and the game jar, not libraries. */
  function selectJars(paths) {
    const jars = paths.filter(p => isJar(p) && !/(^|\/)(__MACOSX|\.git)\//.test(p));
    const mods = jars.filter(p => /(^|\/)mods\//i.test(p));
    const client = jars.filter(p => CLIENT_NAME_RE.test(p) && !mods.includes(p));
    const chosen = mods.length ? [...mods, ...client] : jars.filter(p => !/(^|\/)libraries\//i.test(p) || client.includes(p));
    if (chosen.length) return chosen;
    return paths.filter(isContainer);
  }

  /** What a .mrpack or CurseForge zip only references instead of bundling. */
  const MRPACK_HOSTS = new Set(['cdn.modrinth.com', 'github.com', 'raw.githubusercontent.com', 'gitlab.com']);
  function readMrpackIndex(json) {
    const files = [];
    for (const f of Array.isArray(json?.files) ? json.files : []) {
      const path = String(f?.path || '');
      if (!/^mods\/.+\.jar$/i.test(path)) continue;
      const url = (Array.isArray(f.downloads) ? f.downloads : []).find(u => {
        try { const x = new URL(u); return x.protocol === 'https:' && MRPACK_HOSTS.has(x.hostname); } catch (_) { return false; }
      });
      files.push({ path, url: url || '', size: Number(f.fileSize) || 0 });
    }
    return { name: String(json?.name || ''), files };
  }

  async function mapLimit(list, limit, fn) {
    let next = 0;
    await Promise.all(Array.from({ length: Math.min(limit, list.length) }, async () => {
      while (next < list.length) { const i = next++; await fn(list[i], i); }
    }));
  }

  function checkAbort(signal) {
    if (signal?.aborted) throw new PackError('aborted');
  }

  /**
   * inputs: [{ path, blob }]. Returns { index, resources, client, manifests, problems, jarCount }.
   * `client` is set when the official Minecraft client jar is among the inputs; its IDs are left
   * out (the bundled vanilla data covers them) and only its models and textures are used.
   * `vanilla` is a Set with the game's own IDs. Mods that bring back newer Minecraft items add to the
   * same namespace, so it cannot be skipped as a whole.
   */
  async function importPack(inputs, { onProgress = () => {}, signal, vanilla } = {}) {
    const collector = new Collector();
    const problems = [];
    const manifests = [];
    const clients = [];
    const nestedSeen = new Set();
    let done = 0, jarCount = 0;
    const report = (name, code, detail = '') => problems.push({ name, code, detail });

    async function readJar(name, blob, depth) {
      const zip = await openZip(blob, keepInJar);
      if (zip.entries.has('version.json') && zip.entries.has('assets/minecraft/lang/en_us.json')) {
        let version = '';
        try { version = String(parseJson(await entryText(zip, zip.entries.get('version.json'))).id || ''); } catch (_) {}
        clients.push({ version, zip });
        return;
      }
      jarCount += depth === 0 ? 1 : 0;
      const nested = [];
      for (const [path, entry] of zip.entries) {
        let m;
        try {
          if (NESTED_RE.test(path)) {
            const key = `${path.split('/').pop()}:${entry.usize}`;
            if (depth < MAX_DEPTH && !nestedSeen.has(key)) { nestedSeen.add(key); nested.push(entry); }
          } else if ((m = LANG_RE.exec(path))) {
            collector.addLang(m[1], m[2].toLowerCase(), parseJson(await entryText(zip, entry)));
          } else if ((m = TAG_RE.exec(path))) {
            const kind = TAG_KIND[m[2]] || 'chemical';
            const id = `${m[1]}:${m[3]}`;
            if (!NS_RE.test(m[1]) || !PATH_RE.test(m[3])) continue;
            collector.tags[kind].add(id);
            collector.addTag(kind, id, parseJson(await entryText(zip, entry)));
          } else if (MOD_META_RE.test(path)) {
            readModNames(path, await entryText(zip, entry), collector.modNames);
          } else collector.addPath(path, zip, entry);
        } catch (err) {
          if (err.code === 'noInflate') throw err;
          report(name, err.code === 'zip' ? 'zip' : 'json', path);
        }
      }
      for (const entry of nested) {
        checkAbort(signal);
        await guard(`${name} > ${entry.path.split('/').pop()}`, async label => readJar(label, await entryBlob(zip, entry), depth + 1));
      }
    }

    async function readContainer(name, blob) {
      const zip = await openZip(blob, () => true);
      const root = path => path.split('/').length <= 2;
      for (const [path, entry] of zip.entries) {
        if (!root(path)) continue;
        const file = path.split('/').pop();
        if (file !== 'modrinth.index.json' && file !== 'manifest.json') continue;
        let json;
        try { json = parseJson(await entryText(zip, entry)); } catch (_) { report(name, 'json', path); continue; }
        if (file === 'modrinth.index.json') manifests.push({ type: 'modrinth', file: name, ...readMrpackIndex(json) });
        else if (Array.isArray(json?.files) && json.minecraft) {
          manifests.push({ type: 'curseforge', file: name, name: String(json.name || ''), files: json.files.length });
        }
      }
      const jars = selectJars([...zip.entries.keys()]).filter(isJar);
      if (!jars.length && [...zip.entries.keys()].some(p => /^(assets|data)\//.test(p))) return readJar(name, blob, 0);
      await mapLimit(jars, 2, async path => {
        checkAbort(signal);
        await guard(path.split('/').pop(), async label => readJar(label, await entryBlob(zip, zip.entries.get(path)), 0));
      });
    }

    async function guard(name, fn) {
      try { await fn(name); } catch (err) {
        if (err.code === 'aborted' || err.code === 'noInflate') throw err;
        report(name, 'zip', err.detail || '');
      }
    }

    onProgress({ phase: 'read', done, total: inputs.length });
    await mapLimit(inputs, 4, async ({ path, blob }) => {
      checkAbort(signal);
      const name = path.split('/').pop();
      await guard(name, () => (isContainer(path) ? readContainer(name, blob) : readJar(name, blob, 0)));
      onProgress({ phase: 'read', done: ++done, total: inputs.length, name });
    });
    checkAbort(signal);

    const client = clients.find(c => c.version === '1.21.1') || clients[0] || null;
    const index = collector.finalize({ vanilla });
    return { index, resources: collector.resources, client, manifests, problems, jarCount };
  }

  /** Downloads the mods a .mrpack lists. Failures are reported, not thrown. */
  async function downloadMods(files, { onProgress = () => {}, signal, fetchFn = fetch } = {}) {
    const inputs = [], problems = [];
    let done = 0;
    onProgress({ phase: 'download', done, total: files.length });
    await mapLimit(files, 4, async file => {
      checkAbort(signal);
      const name = file.path.split('/').pop();
      try {
        if (!file.url) throw new Error('url');
        const res = await fetchFn(file.url, { signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
        if (!res.ok) throw new Error(String(res.status));
        inputs.push({ path: name, blob: await res.blob() });
      } catch (_) {
        checkAbort(signal);
        problems.push({ name, code: 'download', detail: '' });
      }
      onProgress({ phase: 'download', done: ++done, total: files.length, name });
    });
    checkAbort(signal);
    return { inputs, problems };
  }

  /**
   * Copies the game's models and item/block textures (still compressed) into one small blob that
   * can be stored, so later imports find vanilla parents without the 25 MB jar.
   */
  async function bundleResources(zip) {
    const wanted = [...zip.entries.values()].filter(e => MODEL_RE.test(e.path) || DEF_RE.test(e.path)
      || /^assets\/minecraft\/textures\/(item|block)\/.+\.png(\.mcmeta)?$/.test(e.path));
    const parts = new Array(wanted.length);
    await mapLimit(wanted, 16, async (entry, i) => { parts[i] = await (await entryRange(zip, entry)).arrayBuffer(); });
    let offset = 0;
    const entries = wanted.map((e, i) => {
      const row = [e.path, e.method, parts[i].byteLength, e.usize, offset];
      offset += parts[i].byteLength;
      return row;
    });
    return { entries, blob: new Blob(parts) };
  }

  function openBundle({ entries, blob }) {
    const zip = { blob };
    return new Map(entries.map(([path, method, csize, usize, offset]) => [path, { zip, entry: { path, method, csize, usize, offset, raw: true } }]));
  }

  return { bundleResources, openBundle, PackError, Collector, openZip, entryBlob, entryBytes, entryText, entryRange, parseJson, selectJars, importPack, downloadMods, readMrpackIndex };
})();

if (typeof module !== 'undefined') module.exports = PackImport;
