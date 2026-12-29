/**
 * Item icons: resolves item models (parent chain, textures) from the imported jars and draws
 * them the way the inventory does. Best effort: whatever is drawn by mod code (block entities,
 * OBJ and custom model loaders) returns null and the UI shows a neutral placeholder instead.
 *
 * Model resolution and drawing are plain JS over pixel arrays, so they are tested in Node;
 * only PNG decoding/encoding is supplied by the browser.
 */
const PackIcons = (() => {
  const SIZE = 32;
  const COLS = 16;
  const PER_SHEET = COLS * COLS;

  /* ---------------------------------------------------------------- */
  /* Models                                                           */
  /* ---------------------------------------------------------------- */
  const cubeFaces = (tex) => {
    const faces = {};
    for (const [dir, texture] of Object.entries(tex)) faces[dir] = { texture };
    return faces;
  };
  const sides = { down: '#down', up: '#up', north: '#north', south: '#south', west: '#west', east: '#east' };
  const slabFaces = cubeFaces({ down: '#bottom', up: '#top', north: '#side', south: '#side', west: '#side', east: '#side' });
  const cube = textures => ({ parent: 'block/cube', textures });
  const facing = (textures, up, down) => cube({ particle: '#front', down, up, north: '#front', south: '#side', west: '#side', east: '#side', ...textures });

  /**
   * Shapes of the vanilla parent models mods build on, so their icons work even without the
   * Minecraft jar. When the jar was provided, its own models are used instead.
   */
  const BASE_MODELS = {
    'item/generated': { parent: 'builtin/generated' },
    'item/handheld': { parent: 'builtin/generated' },
    'item/handheld_rod': { parent: 'builtin/generated' },
    'block/block': { display: { gui: { rotation: [30, 225, 0], translation: [0, 0, 0], scale: [0.625, 0.625, 0.625] } } },
    'block/cube': { parent: 'block/block', elements: [{ from: [0, 0, 0], to: [16, 16, 16], faces: cubeFaces(sides) }] },
    'block/cube_all': cube({ down: '#all', up: '#all', north: '#all', south: '#all', west: '#all', east: '#all' }),
    'block/cube_column': cube({ down: '#end', up: '#end', north: '#side', south: '#side', west: '#side', east: '#side' }),
    'block/cube_bottom_top': cube({ down: '#bottom', up: '#top', north: '#side', south: '#side', west: '#side', east: '#side' }),
    'block/cube_top': cube({ down: '#side', up: '#top', north: '#side', south: '#side', west: '#side', east: '#side' }),
    'block/orientable': facing({}, '#top', '#top'),
    'block/orientable_with_bottom': facing({}, '#top', '#bottom'),
    'block/slab': { parent: 'block/block', elements: [{ from: [0, 0, 0], to: [16, 8, 16], faces: slabFaces }] },
    'block/stairs': {
      parent: 'block/block',
      display: { gui: { rotation: [30, 135, 0], translation: [0, 0, 0], scale: [0.625, 0.625, 0.625] } },
      elements: [{ from: [0, 0, 0], to: [16, 8, 16], faces: slabFaces }, { from: [8, 8, 0], to: [16, 16, 16], faces: slabFaces }]
    }
  };

  const LOADERS = /^(neo)?forge:(composite|separate_transforms|separate-perspective|item_layers|item-layers|elements)$/;

  const split = (ref) => {
    const at = ref.indexOf(':');
    return at < 0 ? ['minecraft', ref] : [ref.slice(0, at), ref.slice(at + 1)];
  };
  const full = ref => split(ref).join(':');

  /** Colours the game applies in code to grey textures. Only the ones that are known constants. */
  const GRASS = 0x7cbd6b, FOLIAGE = 0x48b518, LEATHER = 0xa06540, POTION = 0x385dc6;
  const TINTS = { spruce_leaves: 0x619961, birch_leaves: 0x80a755, mangrove_leaves: 0x92c648, lily_pad: 0x71c35c };
  for (const id of ['grass_block', 'short_grass', 'fern', 'tall_grass', 'large_fern']) TINTS[id] = GRASS;
  for (const id of ['oak_leaves', 'jungle_leaves', 'acacia_leaves', 'dark_oak_leaves', 'vine']) TINTS[id] = FOLIAGE;
  const LAYER_TINTS = { potion: { 0: POTION }, splash_potion: { 0: POTION }, lingering_potion: { 0: POTION }, tipped_arrow: { 0: POTION }, firework_star: { 1: 0x8a8a8a }, filled_map: { 1: 0x46402e } };
  for (const id of ['helmet', 'chestplate', 'leggings', 'boots', 'horse_armor']) LAYER_TINTS[`leather_${id}`] = { 0: LEATHER };

  /** "cyan_x" drawn with grey layers only means a mod tints it in code: a grey icon would be wrong. */
  const COLOR_NAME = /(^|[_/])(orange|magenta|light_blue|yellow|lime|pink|cyan|purple|blue|brown|green|red)(_|$)/;

  function vanillaTint(id) {
    const [ns, path] = split(id);
    if (ns !== 'minecraft') return () => undefined;
    // The vanilla list is complete: anything else really is drawn untinted.
    return index => LAYER_TINTS[path]?.[index] ?? (index === 0 ? TINTS[path] : undefined) ?? 0xffffff;
  }

  /** 1.21.4+ item definitions: walks to the model shown by default. Returns { model, tints } or null. */
  function pickDefinition(node, depth = 0) {
    if (!node || typeof node !== 'object' || depth > 16) return null;
    const type = String(node.type || '').replace(/^minecraft:/, '');
    if (type === 'model') return typeof node.model === 'string' ? { model: node.model, tints: node.tints || [] } : null;
    if (type === 'condition') return pickDefinition(node.on_false, depth + 1);
    if (type === 'select') return pickDefinition(node.fallback || node.cases?.[0]?.model, depth + 1);
    if (type === 'range_dispatch') return pickDefinition(node.fallback || node.entries?.[0]?.model, depth + 1);
    if (type === 'composite' && node.models?.length === 1) return pickDefinition(node.models[0], depth + 1);
    return null;
  }

  function definitionTint(tint) {
    if (!tint) return undefined;
    const type = String(tint.type || '').replace(/^minecraft:/, '');
    if (type === 'grass') return GRASS;
    const value = type === 'constant' ? tint.value : tint.default;
    if (Array.isArray(value)) return value.reduce((n, c) => (n << 8) | Math.round(c * 255), 0) & 0xffffff;
    return typeof value === 'number' ? value & 0xffffff : undefined;
  }

  /**
   * read(kind, 'ns:path') resolves to parsed JSON or null; kind is 'models' or 'items'.
   * Returns { layers: [{ texture, tint }] } or { parts: [{ element, textures }], gui, tint }, or null.
   */
  async function resolveItem(id, read) {
    let start = `${split(id)[0]}:item/${split(id)[1]}`;
    let tint = vanillaTint(id);
    const definition = await read('items', full(id));
    if (definition) {
      const picked = pickDefinition(definition.model);
      if (!picked) return null;
      start = full(picked.model);
      const known = tint;
      tint = index => definitionTint(picked.tints[index]) ?? known(index);
    }
    const model = await resolveModel(await read('models', start), start, read);
    return model && { ...model, tint, colored: COLOR_NAME.test(split(id)[1]) };
  }

  async function resolveModel(json, name, read, inherited = {}, depth = 0) {
    if (!json || depth > 4) return null;
    const textures = {};
    let elements = null, gui = null, loader = null, custom = null, flat = false;
    for (let step = 0; ; step++) {
      if (step > 32) return null;
      for (const [key, value] of Object.entries(json.textures || {})) {
        const ref = typeof value === 'string' ? value : value?.sprite;
        if (!(key in textures) && typeof ref === 'string') textures[key] = ref;
      }
      if (!elements && Array.isArray(json.elements)) elements = json.elements;
      gui = gui || json.display?.gui || null;
      if (!loader && json.loader) {
        loader = full(String(json.loader));
        custom = json;
        if (!LOADERS.test(loader)) return null;
      }
      if (!json.parent) break;
      const parent = full(String(json.parent));
      if (parent === 'minecraft:builtin/generated') { flat = !elements; break; }
      // Spawn eggs are two grey layers coloured by code we cannot see.
      if (parent.startsWith('minecraft:builtin/') || parent === 'minecraft:item/template_spawn_egg') return null;
      json = await read('models', parent) || (parent.startsWith('minecraft:') ? BASE_MODELS[parent.slice(10)] : null);
      if (!json) return null;
    }
    const scope = { ...inherited, ...textures };

    if (loader?.endsWith('composite')) {
      const parts = [];
      for (const [key, child] of Object.entries(custom.children || custom.parts || {})) {
        if (custom.visibility?.[key] === false) continue;
        const part = await resolveModel(child, name, read, scope, depth + 1);
        if (!part?.parts) return null;
        parts.push(...part.parts);
      }
      return parts.length ? { parts, gui } : null;
    }
    if (loader && /separate/.test(loader)) {
      return resolveModel(custom.perspectives?.gui || custom.base, name, read, scope, depth + 1);
    }
    if (elements) return elements.length ? { parts: elements.map(element => ({ element, textures: scope })), gui } : null;
    if (!flat) return null;
    const layers = [];
    for (let i = 0; scope[`layer${i}`]; i++) {
      const texture = textureRef(`#layer${i}`, scope);
      if (!texture) return null;
      layers.push({ texture, index: i });
    }
    return layers.length ? { layers } : null;
  }

  function textureRef(ref, textures) {
    for (let i = 0; ref && ref[0] === '#'; i++) {
      if (i > 16) return '';
      ref = textures[ref.slice(1)];
    }
    return ref ? full(ref) : '';
  }

  /* ---------------------------------------------------------------- */
  /* Drawing                                                          */
  /* ---------------------------------------------------------------- */
  const CORNERS = {
    down: [[0, 0, 1], [0, 0, 0], [1, 0, 0], [1, 0, 1]],
    up: [[0, 1, 0], [0, 1, 1], [1, 1, 1], [1, 1, 0]],
    north: [[1, 1, 0], [1, 0, 0], [0, 0, 0], [0, 1, 0]],
    south: [[0, 1, 1], [0, 0, 1], [1, 0, 1], [1, 1, 1]],
    west: [[0, 1, 0], [0, 0, 0], [0, 0, 1], [0, 1, 1]],
    east: [[1, 1, 1], [1, 0, 1], [1, 0, 0], [1, 1, 0]]
  };
  const SHADE = { up: 1, down: 0.5, north: 0.8, south: 0.8, west: 0.6, east: 0.6 };

  function defaultUv(dir, [x1, y1, z1], [x2, y2, z2]) {
    switch (dir) {
      case 'down': return [x1, 16 - z2, x2, 16 - z1];
      case 'up': return [x1, z1, x2, z2];
      case 'north': return [16 - x2, 16 - y2, 16 - x1, 16 - y1];
      case 'south': return [x1, 16 - y2, x2, 16 - y1];
      case 'west': return [z1, 16 - y2, z2, 16 - y1];
      default: return [16 - z2, 16 - y2, 16 - z1, 16 - y1];
    }
  }

  function rotate(p, axis, degrees) {
    const a = degrees * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    const [x, y, z] = p;
    if (axis === 'x') return [x, y * c - z * s, y * s + z * c];
    if (axis === 'y') return [x * c + z * s, y, z * c - x * s];
    return [x * c - y * s, x * s + y * c, z];
  }

  function rotateElement(p, rotation) {
    if (!rotation?.angle || !rotation.axis) return p;
    const o = rotation.origin || [8, 8, 8];
    let q = p.map((v, i) => v - o[i]);
    if (rotation.rescale) {
      const f = 1 / Math.cos(rotation.angle * Math.PI / 180);
      q = q.map((v, i) => ('xyz'[i] === rotation.axis ? v : v * f));
    }
    return rotate(q, rotation.axis, rotation.angle).map((v, i) => v + o[i]);
  }

  const isGrey = (img) => {
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      if (d[i + 3] && Math.max(d[i], d[i + 1], d[i + 2]) - Math.min(d[i], d[i + 1], d[i + 2]) > 8) return false;
    }
    return true;
  };

  const channels = tint => (tint === undefined ? [1, 1, 1] : [(tint >> 16 & 255) / 255, (tint >> 8 & 255) / 255, (tint & 255) / 255]);

  /** texture('ns:path') resolves to { width, height, data } (first frame, RGBA) or null. */
  async function draw(model, texture) {
    return model.layers ? drawLayers(model, texture) : drawParts(model, texture);
  }

  function over(out, o, r, g, b, a) {
    const inv = out[o + 3] / 255 * (1 - a);
    const total = a + inv;
    if (!total) return;
    out[o] = (r * a + out[o] * inv) / total;
    out[o + 1] = (g * a + out[o + 1] * inv) / total;
    out[o + 2] = (b * a + out[o + 2] * inv) / total;
    out[o + 3] = total * 255;
  }

  async function drawLayers(model, texture) {
    const out = new Uint8ClampedArray(SIZE * SIZE * 4);
    const images = await Promise.all(model.layers.map(layer => texture(layer.texture)));
    if (images.includes(null)) return null;
    if (model.colored && images.every(isGrey) && model.layers.every(l => model.tint?.(l.index) === undefined)) return null;
    for (const [i, layer] of model.layers.entries()) {
      const img = images[i];
      const [tr, tg, tb] = channels(model.tint?.(layer.index));
      for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
        const s = ((y * img.height / SIZE | 0) * img.width + (x * img.width / SIZE | 0)) * 4;
        const d = img.data;
        if (d[s + 3]) over(out, (y * SIZE + x) * 4, d[s] * tr, d[s + 1] * tg, d[s + 2] * tb, d[s + 3] / 255);
      }
    }
    return visible(out);
  }

  const visible = (out) => {
    for (let i = 3; i < out.length; i += 4) if (out[i]) return out;
    return null;
  };

  async function drawParts(model, texture) {
    const N = SIZE * 2;
    const gui = model.gui || {};
    const rot = gui.rotation || [0, 0, 0], move = gui.translation || [0, 0, 0], scale = gui.scale || [1, 1, 1];
    const project = (p) => {
      let q = p.map((v, i) => (v / 16 - 0.5) * scale[i]);
      q = rotate(rotate(rotate(q, 'z', rot[2]), 'y', rot[1]), 'x', rot[0]);
      return [(0.5 + q[0] + move[0] / 16) * N, (0.5 - q[1] - move[1] / 16) * N, q[2] + move[2] / 16];
    };

    const quads = [];
    for (const { element, textures } of model.parts) {
      const from = element.from, to = element.to;
      if (!Array.isArray(from) || !Array.isArray(to)) return null;
      for (const [dir, face] of Object.entries(element.faces || {})) {
        if (!CORNERS[dir] || !face) continue;
        const pts = CORNERS[dir].map(c => project(rotateElement(c.map((k, i) => (k ? to[i] : from[i])), element.rotation)));
        const cross = (pts[1][0] - pts[0][0]) * (pts[2][1] - pts[0][1]) - (pts[1][1] - pts[0][1]) * (pts[2][0] - pts[0][0]);
        if (cross >= -0.01) continue;
        const ref = textureRef(face.texture?.[0] === '#' ? face.texture : `#${face.texture}`, textures);
        const img = ref && await texture(ref);
        if (!img) return null;
        const tint = face.tintindex >= 0 ? model.tint?.(face.tintindex) : undefined;
        if (face.tintindex >= 0 && tint === undefined && isGrey(img)) return null;
        const uv = face.uv || defaultUv(dir, from, to);
        const turn = ((face.rotation || 0) / 90) & 3;
        const corner = (i) => {
          const k = (i + turn) & 3;
          return [k === 0 || k === 1 ? uv[0] : uv[2], k === 0 || k === 3 ? uv[1] : uv[3]];
        };
        const light = element.shade === false ? 1 : SHADE[dir];
        quads.push({ pts, img, uv: [corner(0), corner(1), corner(3)], color: channels(tint).map(c => c * light), z: (pts[0][2] + pts[2][2]) / 2 });
      }
    }
    if (!quads.length) return null;

    // Far to near, so translucent pixels blend over what is behind them.
    quads.sort((a, b) => a.z - b.z);
    const big = new Uint8ClampedArray(N * N * 4);
    const depth = new Float32Array(N * N).fill(-Infinity);
    for (const translucent of [false, true]) for (const q of quads) fill(q, N, big, depth, translucent);

    const out = new Uint8ClampedArray(SIZE * SIZE * 4);
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) {
      let r = 0, g = 0, b = 0, a = 0;
      for (const s of [0, 1, N, N + 1]) {
        const i = ((y * 2) * N + x * 2 + s) * 4, w = big[i + 3];
        r += big[i] * w; g += big[i + 1] * w; b += big[i + 2] * w; a += w;
      }
      if (!a) continue;
      const o = (y * SIZE + x) * 4;
      out[o] = r / a; out[o + 1] = g / a; out[o + 2] = b / a; out[o + 3] = a / 4;
    }
    return visible(out);
  }

  /** Every face projects to a parallelogram: walk its pixels and invert the mapping back to the texture. */
  function fill({ pts, img, uv, color }, N, out, depth, translucent) {
    const [p0, p1, , p3] = pts;
    const ax = p3[0] - p0[0], ay = p3[1] - p0[1], bx = p1[0] - p0[0], by = p1[1] - p0[1];
    const det = ax * by - ay * bx;
    if (Math.abs(det) < 1e-6) return;
    const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
    const x1 = Math.min(N - 1, Math.ceil(Math.max(...xs))), y1 = Math.min(N - 1, Math.ceil(Math.max(...ys)));
    const { width, height, data } = img;
    for (let y = Math.max(0, Math.floor(Math.min(...ys))); y <= y1; y++) {
      for (let x = Math.max(0, Math.floor(Math.min(...xs))); x <= x1; x++) {
        const dx = x + 0.5 - p0[0], dy = y + 0.5 - p0[1];
        const a = (dx * by - dy * bx) / det, b = (dy * ax - dx * ay) / det;
        if (a < 0 || a >= 1 || b < 0 || b >= 1) continue;
        const z = p0[2] + a * (p3[2] - p0[2]) + b * (p1[2] - p0[2]);
        const at = y * N + x;
        if (z < depth[at] - 1e-5) continue;
        const u = uv[0][0] + a * (uv[2][0] - uv[0][0]) + b * (uv[1][0] - uv[0][0]);
        const v = uv[0][1] + a * (uv[2][1] - uv[0][1]) + b * (uv[1][1] - uv[0][1]);
        const tx = Math.min(width - 1, Math.max(0, Math.floor(u * width / 16)));
        const ty = Math.min(height - 1, Math.max(0, Math.floor(v * height / 16)));
        const s = (ty * width + tx) * 4, alpha = data[s + 3];
        if (alpha < 26 || (alpha < 250) !== translucent) continue;
        if (!translucent) { depth[at] = z; out[at * 4 + 3] = 0; }
        over(out, at * 4, data[s] * color[0], data[s + 1] * color[1], data[s + 2] * color[2], alpha / 255);
      }
    }
  }

  /* ---------------------------------------------------------------- */
  /* Rendering a whole index                                          */
  /* ---------------------------------------------------------------- */
  /** Where fluids and chemicals keep a texture of their own. Shared textures tinted in code are skipped. */
  function findStill(id, paths) {
    const [ns, path] = split(id);
    const base = path.split('/').pop();
    return paths.get(`${ns}:${base}_still`) || paths.get(`${ns}:${base}`) || '';
  }

  function indexStills(resources) {
    const out = new Map();
    for (const path of resources.keys()) {
      const m = /^assets\/([^/]+)\/textures\/((?:.+\/)?([^/]+))\.png$/.exec(path);
      if (!m) continue;
      if (m[3].endsWith('_still') || /(^|\/)(fluids?|liquids?|gas(es)?|infuse_types?|chemicals?|pigments?)\/[^/]+$/.test(m[2])) {
        const key = `${m[1]}:${m[3]}`;
        if (!out.has(key)) out.set(key, `${m[1]}:${m[2]}`);
      }
    }
    return out;
  }

  /**
   * jobs: [{ key, kind: 'item' | 'fluid' | 'chemical', id }]
   * sources: resource maps in priority order ({ path -> { zip, entry } }).
   * io: { entryText, entryBytes, parseJson, decode(bytes, meta) -> image, onSheet(index, rgba) }
   * Returns { cells: { key: cell } }; each cell is a 32px square in a sheet of 16x16.
   */
  async function render(jobs, sources, io, { onProgress = () => {}, signal, pause = async () => {} } = {}) {
    const find = path => { for (const s of sources) if (s.has(path)) return s.get(path); return null; };
    const cached = (limit, load) => {
      const map = new Map();
      return (key) => {
        let hit = map.get(key);
        if (hit) map.delete(key);
        else hit = load(key).catch(() => null);
        map.set(key, hit);
        if (map.size > limit) map.delete(map.keys().next().value);
        return hit;
      };
    };
    const json = cached(1500, async path => {
      const r = find(path);
      return r ? io.parseJson(await io.entryText(r.zip, r.entry)) : null;
    });
    const read = (kind, ref) => { const [ns, path] = split(ref); return json(`assets/${ns}/${kind}/${path}.json`); };
    const texture = cached(1500, async ref => {
      const [ns, path] = split(ref);
      const file = `assets/${ns}/textures/${path}.png`;
      const r = find(file);
      if (!r) return null;
      return firstFrame(await io.decode(await io.entryBytes(r.zip, r.entry)), await json(`${file}.mcmeta`));
    });

    const stills = new Map();
    for (const s of [...sources].reverse()) for (const [k, v] of indexStills(s)) stills.set(k, v);
    const cells = {};
    const sheetSize = SIZE * COLS;
    let sheet = new Uint8ClampedArray(sheetSize * sheetSize * 4), used = 0, sheetNo = 0, done = 0, next = 0;

    async function place(key, rgba) {
      const col = used % COLS, row = used / COLS | 0;
      for (let y = 0; y < SIZE; y++) {
        sheet.set(rgba.subarray(y * SIZE * 4, (y + 1) * SIZE * 4), ((row * SIZE + y) * sheetSize + col * SIZE) * 4);
      }
      cells[key] = sheetNo * PER_SHEET + used;
      if (++used < PER_SHEET) return;
      const full = sheet, no = sheetNo++;
      sheet = new Uint8ClampedArray(sheetSize * sheetSize * 4);
      used = 0;
      await io.onSheet(no, full);
    }

    async function one({ key, kind, id }) {
      let model;
      if (kind === 'item') model = await resolveItem(id, read);
      else {
        const still = findStill(id, stills);
        if (!still) return;
        const water = id === 'minecraft:water' ? 0x3f76e4 : undefined;
        model = { layers: [{ texture: still, index: 0 }], tint: () => water };
      }
      const rgba = model && await draw(model, texture);
      if (rgba) await place(key, rgba);
    }

    const failures = [];
    await Promise.all(Array.from({ length: 32 }, async () => {
      while (next < jobs.length && !signal?.aborted && !failures.length) {
        const job = jobs[next++];
        // A malformed model only costs its own icon, but a failed save must stop the run.
        try { await one(job); } catch (err) { if (err.name === 'QuotaExceededError' || err.code === 'store') failures.push(err); }
        onProgress({ phase: 'icons', done: ++done, total: jobs.length });
        await pause();
      }
    }));
    if (failures.length) throw failures[0];
    if (used && !signal?.aborted) await io.onSheet(sheetNo, sheet);
    return { cells };
  }

  function firstFrame(img, meta) {
    const anim = meta?.animation;
    if (!anim && img.height <= img.width) return img;
    const width = Math.min(img.width, anim?.width || Math.min(img.width, img.height));
    const height = Math.min(img.height, anim?.height || Math.min(img.width, img.height));
    if (width === img.width && height === img.height) return img;
    const first = Array.isArray(anim?.frames) ? anim.frames[0] : 0;
    const frame = (typeof first === 'object' ? first?.index : first) || 0;
    const top = (frame + 1) * height <= img.height ? frame * height : 0;
    const data = new Uint8ClampedArray(width * height * 4);
    for (let y = 0; y < height; y++) data.set(img.data.subarray((top + y) * img.width * 4, ((top + y) * img.width + width) * 4), y * width * 4);
    return { width, height, data };
  }

  return { SIZE, COLS, PER_SHEET, resolveItem, draw, render, firstFrame };
})();

if (typeof module !== 'undefined') module.exports = PackIcons;
