/**
 * Tests for the modpack reader, ID search and icon resolution.
 * Run with: node web/tests/pack.test.js   (Node 22+, no dependencies; zips are built in memory)
 */
'use strict';

const assert = require('assert');
const zlib = require('zlib');
const PackImport = require('../pack-import.js');
const PackIcons = require('../pack-icons.js');
const IdSuggest = require('../id-suggest.js');
const VANILLA = require('../vanilla-data.js');

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */
function zip(files, { store = false, extra = 0 } = {}) {
  const local = [], central = [];
  let offset = 0;
  for (const [name, content] of Object.entries(files)) {
    const raw = Buffer.isBuffer(content) ? content : Buffer.from(typeof content === 'string' ? content : JSON.stringify(content));
    const data = store ? raw : zlib.deflateRawSync(raw);
    const path = Buffer.from(name);
    const head = Buffer.alloc(30 + extra);
    head.writeUInt32LE(0x04034b50, 0);
    head.writeUInt16LE(store ? 0 : 8, 8);
    head.writeUInt16LE(path.length, 26);
    head.writeUInt16LE(extra, 28);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0);
    entry.writeUInt16LE(store ? 0 : 8, 10);
    entry.writeUInt32LE(data.length, 20);
    entry.writeUInt32LE(raw.length, 24);
    entry.writeUInt16LE(path.length, 28);
    entry.writeUInt32LE(offset, 42);
    local.push(head.subarray(0, 30), path, head.subarray(30), data);
    central.push(entry, path);
    offset += head.length + path.length + data.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(Object.keys(files).length, 10);
  end.writeUInt32LE(dir.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...local, dir, end]);
}

const input = (path, buffer) => ({ path, blob: new Blob([buffer]) });
const ids = list => list.map(e => e[0]);
const normalize = v => String(v || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();

const demo = {
  'META-INF/neoforge.mods.toml': '[[mods]]\nmodId="demo"\ndisplayName="Demo\'s Mod"\n[[dependencies.demo]]\nmodId="neoforge"\n',
  'assets/demo/lang/en_us.json': {
    'item.demo.gear': 'Gear', 'item.demo.gear.desc': 'Spins', 'item.demo.gear.tooltip.summary': 'A gear',
    'item.demo.part.small': 'Small Part', 'item.demo.old_note': 'Not an item',
    'block.demo.machine': '§6Machine', 'block.demo.wall_lamp': 'Wall Lamp', 'block.demo.molten_tin': 'Molten Tin',
    'fluid_type.demo.oil': 'Oil', 'fluid.demo.generic': 'Not registered',
    'chemical.demo.argon': 'Argon', 'chemical.demo.attribute.heat': 'Heat',
    'itemGroup.demo': 'Demo', 'demo.gui.title': 'Title', 'item.modifiers.hand': 'When in hand:'
  },
  'assets/demo/lang/pt_br.json': { 'item.demo.gear': 'Engrenagem', 'block.demo.machine': 'Máquina' },
  'assets/demo/models/item/gear.json': { parent: 'item/generated', textures: { layer0: 'demo:item/gear' } },
  'assets/demo/models/item/gear_spinning_0.json': {},
  'assets/demo/models/item/part/small.json': {},
  'assets/demo/models/item/upgrade_unit.json': {},
  'assets/demo/models/item/molten_tin_bucket.json': {},
  'assets/demo/models/item/machine.json': { parent: 'demo:block/machine' },
  'assets/demo/models/block/machine.json': { parent: 'minecraft:block/cube_all', textures: { all: 'demo:block/machine' } },
  'assets/demo/blockstates/machine.json': {},
  'assets/demo/blockstates/wall_lamp.json': {},
  'assets/demo/blockstates/molten_tin.json': {},
  'data/c/tags/item/gears/tin.json': { values: ['demo:gear', { id: 'demo:upgrade_unit', required: false }, '#c:other', 'missing:thing'] },
  'data/demo/tags/items/old.json': { values: [] },
  'data/c/tags/fluid/tin.json': { values: ['demo:molten_tin', 'demo:flowing_molten_tin'] },
  'data/demo/tags/mekanism/chemical/noble.json': { values: ['demo:argon', 'demo:neon'] },
  'data/demo/tags/block/mineable.json': { values: ['demo:machine'] }
};

const tests = [];
const check = (name, fn) => tests.push([name, fn]);

/* ------------------------------------------------------------------ */
/* Zip                                                                */
/* ------------------------------------------------------------------ */
check('zip reader handles deflated and stored entries, extra fields and filters', async () => {
  for (const options of [{}, { store: true }, { extra: 17 }]) {
    const archive = await PackImport.openZip(new Blob([zip({ 'a/b.txt': 'olá', 'c.bin': Buffer.alloc(5000, 7) }, options)]), p => p !== 'skip');
    assert.deepStrictEqual([...archive.entries.keys()], ['a/b.txt', 'c.bin']);
    assert.strictEqual(await PackImport.entryText(archive, archive.entries.get('a/b.txt')), 'olá');
    assert.strictEqual((await PackImport.entryBytes(archive, archive.entries.get('c.bin'))).length, 5000);
  }
  const filtered = await PackImport.openZip(new Blob([zip({ x: '1', y: '2' })]), p => p === 'y');
  assert.strictEqual(filtered.entries.size, 1);
});

check('zip reader rejects garbage, truncated files and corrupt data', async () => {
  await assert.rejects(PackImport.openZip(new Blob(['not a zip'])), { code: 'zip' });
  const good = zip(demo);
  await assert.rejects(PackImport.openZip(new Blob([good.subarray(0, good.length / 2)])), { code: 'zip' });
  const broken = zip({ 'a.txt': 'hello hello hello hello' });
  broken.fill(0xff, 35, 45);
  const archive = await PackImport.openZip(new Blob([broken]));
  await assert.rejects(PackImport.entryText(archive, archive.entries.get('a.txt')), { code: 'zip' });
});

check('JSON parsing accepts what Minecraft accepts and still rejects broken files', () => {
  assert.deepStrictEqual(PackImport.parseJson('\uFEFF{ // note\n "a": "x // y", /* b */ "c": [1, 2,], }'), { a: 'x // y', c: [1, 2] });
  assert.deepStrictEqual(PackImport.parseJson('{"a":"line\nbreak"}'), { a: 'line\nbreak' });
  assert.throws(() => PackImport.parseJson('{"a": oops'));
});

/* ------------------------------------------------------------------ */
/* Extraction                                                         */
/* ------------------------------------------------------------------ */
check('extracts items, blocks, fluids, chemicals and tags without tooltip or model noise', async () => {
  const { index, problems } = await PackImport.importPack([input('mods/demo.jar', zip(demo))]);
  assert.deepStrictEqual(problems, []);
  assert.deepStrictEqual(index.items, [
    ['demo:gear', 'Gear', 'Engrenagem', 1],
    ['demo:machine', 'Machine', 'Máquina', 3],
    ['demo:molten_tin', 'Molten Tin', '', 2],
    ['demo:part/small', 'Small Part', '', 1],
    ['demo:upgrade_unit', '', '', 1],
    ['demo:wall_lamp', 'Wall Lamp', '', 2]
  ]);
  assert.deepStrictEqual(index.fluids, [['demo:molten_tin', 'Molten Tin', ''], ['demo:oil', 'Oil', '']]);
  assert.deepStrictEqual(index.chemicals, [['demo:argon', 'Argon', ''], ['demo:neon', '', '']]);
  assert.deepStrictEqual(index.tags, { item: ['c:gears/tin', 'demo:old'], fluid: ['c:tin'], chemical: ['demo:noble'] });
  const mod = index.mods.find(m => m.ns === 'demo');
  assert.deepStrictEqual([mod.name, mod.items, mod.blocks, mod.fluids, mod.chemicals, mod.tags], ["Demo's Mod", 4, 2, 2, 2, 2]);
});

check('reads 1.21.4+ item definitions and models that live in another jar', async () => {
  const { index } = await PackImport.importPack([
    input('a.jar', zip({ 'assets/x/lang/en_us.json': { 'item.x.rod': 'Rod', 'item.x.hint': 'Hint' }, 'assets/x/items/coil.json': {} })),
    input('b.jar', zip({ 'assets/x/models/item/rod.json': {} }))
  ]);
  assert.deepStrictEqual(index.items, [['x:coil', '', '', 1], ['x:rod', 'Rod', '', 1]]);
});

check('finds nested jars once, and jars inside a zip', async () => {
  const inner = zip({ 'assets/lib/lang/en_us.json': { 'item.lib.bolt': 'Bolt' }, 'assets/lib/models/item/bolt.json': {} });
  const outer = zip({ 'META-INF/jarjar/lib.jar': inner, 'META-INF/jars/deep.jar': zip({ 'META-INF/jars/demo.jar': zip(demo) }) });
  const direct = await PackImport.importPack([input('outer.jar', outer), input('again.jar', outer)]);
  assert(ids(direct.index.items).includes('lib:bolt') && ids(direct.index.items).includes('demo:gear'));
  const zipped = await PackImport.importPack([input('pack.zip', zip({
    'Inst/minecraft/mods/outer.jar': outer, 'Inst/libraries/unused.jar': 'garbage', 'Inst/config/a.json': '{'
  }))]);
  assert.deepStrictEqual(ids(zipped.index.items), ids(direct.index.items));
  assert.deepStrictEqual(zipped.problems, []);
});

check('skips and reports corrupt jars and malformed JSON, keeping the rest', async () => {
  const { index, problems } = await PackImport.importPack([
    input('mods/broken.jar', Buffer.from('nope')),
    input('mods/demo.jar', zip({ ...demo, 'assets/demo/lang/pt_br.json': '{ broken', 'data/demo/tags/item/bad.json': '{' }))
  ]);
  assert.deepStrictEqual(problems.map(p => [p.name, p.code]).sort(), [['broken.jar', 'zip'], ['demo.jar', 'json'], ['demo.jar', 'json']]);
  assert(ids(index.items).includes('demo:gear'));
  assert(index.tags.item.includes('demo:bad'), 'the tag ID comes from the path, so it survives');
});

check('recognises the Minecraft jar and never lists it as a mod', async () => {
  const game = zip({
    'version.json': { id: '1.21.1' },
    'assets/minecraft/lang/en_us.json': { 'item.minecraft.stick': 'Stick' },
    'assets/minecraft/models/item/stick.json': { parent: 'item/handheld', textures: { layer0: 'item/stick' } },
    'assets/minecraft/textures/item/stick.png': 'png'
  });
  const { index, client, jarCount } = await PackImport.importPack([input('.minecraft/versions/1.21.1/1.21.1.jar', game), input('.minecraft/mods/demo.jar', zip(demo))]);
  assert.strictEqual(client.version, '1.21.1');
  assert.strictEqual(jarCount, 1);
  assert(!index.items.some(e => e[0].startsWith('minecraft:')));
  const bundle = PackImport.openBundle(await PackImport.bundleResources(client.zip));
  const stick = bundle.get('assets/minecraft/models/item/stick.json');
  assert.strictEqual(JSON.parse(await PackImport.entryText(stick.zip, stick.entry)).parent, 'item/handheld');
});

check('keeps what mods add to the minecraft namespace, without the game\'s own items', async () => {
  const backport = zip({
    'assets/minecraft/lang/en_us.json': { 'item.minecraft.stick': 'Better Stick', 'block.minecraft.pale_oak_log': 'Pale Oak Log' },
    'assets/minecraft/models/item/stick.json': {},
    'assets/minecraft/models/item/pale_oak_log.json': {},
    'assets/minecraft/blockstates/pale_oak_log.json': {}
  });
  const own = new Set(VANILLA.items.map(e => `minecraft:${e[0]}`));
  const { index } = await PackImport.importPack([input('mods/backport.jar', backport)], { vanilla: own });
  assert.deepStrictEqual(index.items, [['minecraft:pale_oak_log', 'Pale Oak Log', '', 3]]);
});

check('reads recipe IDs from the paths, of the mod and of what it changes in others', async () => {
  const jar = zip({
    'assets/demo/lang/en_us.json': { 'item.demo.gear': 'Gear' },
    'assets/demo/models/item/gear.json': {},
    'data/demo/recipe/crafting/gear.json': 'not even read',
    'data/demo/recipes/old_folder.json': {},
    'data/minecraft/recipe/stick.json': {},
    'data/demo/advancement/recipes/misc/gear.json': {},
    'data/demo/recipe/Bad Name.json': {}
  });
  const { index, problems } = await PackImport.importPack([input('mods/demo.jar', jar)]);
  assert.deepStrictEqual(index.recipes, ['demo:crafting/gear', 'demo:old_folder', 'minecraft:stick']);
  assert.deepStrictEqual(problems, []);
  const search = IdSuggest.createIndex(normalize);
  // A modpack saved before recipes were read has no list at all.
  const { recipes, ...old } = index;
  search.setSources([{ items: [], fluids: [], chemicals: [], tags: { item: [], fluid: [], chemical: [] }, recipes: VANILLA.recipes.map(r => `minecraft:${r}`) }, old]);
  assert.strictEqual(search.search('recipe', 'iron ingot from blasting')[0].id, 'minecraft:iron_ingot_from_blasting_iron_ore');
  assert(search.get('recipe', 'minecraft:chest'));
  search.setSources([index]);
  assert.deepStrictEqual(search.search('recipe', 'gear').map(e => e.id), ['demo:crafting/gear']);
});

check('only suggests a close ID when it is likely a typo', () => {
  const index = IdSuggest.createIndex(normalize);
  index.setSources([{ items: [['a:iron_ingot', '', '', 1], ['a:gold_ingot', '', '', 1], ['b:iron_ingots', '', '', 1], ['a:ice', '', '', 1]], fluids: [], chemicals: [], tags: { item: [], fluid: [], chemical: [] } }]);
  assert.strictEqual(index.nearest('item', 'a:iron_ingto'), 'a:iron_ingot');
  assert.strictEqual(index.nearest('item', 'b:iron_ingot'), 'b:iron_ingots');
  assert.strictEqual(index.nearest('item', 'a:copper_ingot'), '');
  assert.strictEqual(index.nearest('item', 'a:fire'), '');
  assert(index.covers('item', 'a') && !index.covers('item', 'c') && !index.covers('fluid', 'a'));
});

check('chooses mods and the game jar from a folder, not libraries', () => {
  assert.deepStrictEqual(PackImport.selectJars([
    '.minecraft/libraries/a/lib.jar', '.minecraft/mods/one.jar', '.minecraft/mods/old.jar.disabled',
    '.minecraft/versions/1.21.1/1.21.1.jar', '.minecraft/versions/neoforge-21.1.1/neoforge-21.1.1.jar'
  ]), ['.minecraft/mods/one.jar', '.minecraft/versions/1.21.1/1.21.1.jar']);
  assert.deepStrictEqual(PackImport.selectJars(['stuff/a.jar', 'stuff/b.txt']), ['stuff/a.jar']);
  assert.deepStrictEqual(PackImport.selectJars(['stuff/b.txt']), []);
});

check('.mrpack and CurseForge manifests are reported instead of ending with nothing', async () => {
  const listed = {
    name: 'Pack', files: [
      { path: 'mods/a.jar', fileSize: 10, downloads: ['https://cdn.modrinth.com/a.jar'] },
      { path: 'mods/b.jar', fileSize: 5, downloads: ['https://evil.example/b.jar', 'http://cdn.modrinth.com/b.jar'] },
      { path: 'resourcepacks/c.zip', fileSize: 5, downloads: ['https://cdn.modrinth.com/c.zip'] }
    ]
  };
  const mr = await PackImport.importPack([input('p.mrpack', zip({ 'modrinth.index.json': listed, 'overrides/mods/demo.jar': zip(demo) }))]);
  assert.deepStrictEqual(mr.manifests[0].files, [{ path: 'mods/a.jar', url: 'https://cdn.modrinth.com/a.jar', size: 10 }, { path: 'mods/b.jar', url: '', size: 5 }]);
  assert(ids(mr.index.items).includes('demo:gear'), 'bundled override jars are still read');
  const cf = await PackImport.importPack([input('p.zip', zip({ 'manifest.json': { minecraft: { version: '1.21.1' }, name: 'CF', files: [{}, {}] } }))]);
  assert.deepStrictEqual(cf.manifests, [{ type: 'curseforge', file: 'p.zip', name: 'CF', files: 2 }]);

  const got = await PackImport.downloadMods(mr.manifests[0].files, { fetchFn: async () => ({ ok: true, blob: async () => new Blob(['x']) }) });
  assert.deepStrictEqual([got.inputs.map(i => i.path), got.problems.map(p => p.name)], [['a.jar'], ['b.jar']]);
});

check('an aborted import rejects', async () => {
  const control = new AbortController();
  control.abort();
  await assert.rejects(PackImport.importPack([input('a.jar', zip(demo))], { signal: control.signal }), { code: 'aborted' });
});

/* ------------------------------------------------------------------ */
/* Search and vanilla data                                            */
/* ------------------------------------------------------------------ */
const mc = path => `minecraft:${path}`;
const vanilla = {
  items: VANILLA.items.map(([p, ...rest]) => [mc(p), ...rest]), fluids: VANILLA.fluids.map(([p, ...rest]) => [mc(p), ...rest]), chemicals: [],
  tags: { item: [...VANILLA.tags.item.map(mc), ...VANILLA.commonTags.item], fluid: VANILLA.tags.fluid.map(mc), chemical: [] }
};

check('vanilla data is complete for 1.21.1', () => {
  assert.strictEqual(VANILLA.version, '1.21.1');
  assert.strictEqual(VANILLA.items.filter(e => e[3] & 1).length, 1333, 'size of the 1.21.1 item registry');
  assert(VANILLA.items.every(e => e[1] && e[2]), 'every entry has EN and PT names');
  assert.deepStrictEqual(VANILLA.fluids.map(e => e[0]), ['lava', 'water']);
  assert(VANILLA.tags.item.includes('planks') && VANILLA.commonTags.item.includes('c:ingots/iron'));
});

check('search matches ID and names in both languages, ignoring accents', async () => {
  const index = IdSuggest.createIndex(normalize);
  const { index: pack } = await PackImport.importPack([input('demo.jar', zip(demo))]);
  index.setSources([vanilla, pack]);
  const first = (kind, text) => index.search(kind, text)[0]?.id;
  assert.strictEqual(first('item', 'iron_ingot'), 'minecraft:iron_ingot');
  assert.strictEqual(first('item', 'iron ingot'), 'minecraft:iron_ingot');
  assert.strictEqual(first('item', 'lingote de ferro'), 'minecraft:iron_ingot');
  assert.strictEqual(first('item', 'MAQUINA'), 'demo:machine');
  assert.strictEqual(first('item', 'demo:ge'), 'demo:gear');
  assert.strictEqual(first('itemTag', '#c:ingots/ir'), 'c:ingots/iron');
  assert.strictEqual(first('fluid', 'agua'), 'minecraft:water');
  assert.strictEqual(first('chemical', 'arg'), 'demo:argon');
  assert.strictEqual(first('block', 'wall lamp'), 'demo:wall_lamp');
  assert.deepStrictEqual(index.search('item', 'wall lamp'), []);
  index.setSources([vanilla]);
  assert.deepStrictEqual(index.search('item', 'demo:gear'), []);
});

check('search stays fast with 60 thousand entries', () => {
  const index = IdSuggest.createIndex(normalize);
  const items = Array.from({ length: 60000 }, (_, i) => [`big${i % 300}:some_item_${i}`, `Some Item ${i}`, `Algum Ítem ${i}`, 1]);
  index.setSources([vanilla, { items, fluids: [], chemicals: [], tags: { item: [], fluid: [], chemical: [] } }]);
  index.search('item', 'x');
  const start = performance.now();
  for (const q of ['a', 'item', 'algum item 59', 'some_item_59999', 'nothing here']) assert(index.search('item', q).length <= 50);
  assert((performance.now() - start) / 5 < 150, 'each search should take a few milliseconds');
});

/* ------------------------------------------------------------------ */
/* Icons                                                              */
/* ------------------------------------------------------------------ */
const solid = (r, g, b, a = 255) => {
  const data = new Uint8ClampedArray(16 * 16 * 4);
  for (let i = 0; i < data.length; i += 4) data.set([r, g, b, a], i);
  return { width: 16, height: 16, data };
};
const reader = files => async (kind, ref) => files[`${kind}/${ref}`] || null;
const pixel = (rgba, x, y) => [...rgba.subarray((y * PackIcons.SIZE + x) * 4, (y * PackIcons.SIZE + x) * 4 + 4)];

check('flat items stack their layers', async () => {
  const model = await PackIcons.resolveItem('demo:gear', reader({
    'models/demo:item/gear': { parent: 'item/generated', textures: { layer0: 'demo:item/a', layer1: 'demo:item/b' } }
  }));
  const top = solid(0, 0, 255);
  top.data.fill(0, 0, 8 * 16 * 4);
  const icon = await PackIcons.draw(model, async ref => (ref === 'demo:item/a' ? solid(255, 0, 0) : top));
  assert.deepStrictEqual(pixel(icon, 4, 4), [255, 0, 0, 255]);
  assert.deepStrictEqual(pixel(icon, 4, 28), [0, 0, 255, 255]);
});

check('blocks become an isometric cube with the right faces, even without the game jar', async () => {
  const model = await PackIcons.resolveItem('demo:machine', reader({
    'models/demo:item/machine': { parent: 'demo:block/machine' },
    'models/demo:block/machine': { parent: 'minecraft:block/cube_bottom_top', textures: { top: 'demo:block/top', side: '#s', s: 'demo:block/side', bottom: 'demo:block/bottom' } }
  }));
  const icon = await PackIcons.draw(model, async ref => ({ 'demo:block/top': solid(0, 255, 0), 'demo:block/side': solid(200, 0, 0), 'demo:block/bottom': solid(0, 0, 255) })[ref]);
  assert.deepStrictEqual(pixel(icon, 16, 7), [0, 255, 0, 255], 'top');
  const [left, right] = [pixel(icon, 8, 18), pixel(icon, 24, 18)];
  assert(left[0] > 100 && right[0] > 100 && left[0] !== right[0] && !left[1] && !right[2], 'two sides with different shading');
  assert.strictEqual(pixel(icon, 0, 0)[3], 0, 'transparent corners');
});

check('anything drawn by code stays without an icon', async () => {
  const resolve = files => PackIcons.resolveItem('demo:x', reader(files));
  assert.strictEqual(await resolve({}), null);
  assert.strictEqual(await resolve({ 'models/demo:item/x': { parent: 'builtin/entity' } }), null);
  assert.strictEqual(await resolve({ 'models/demo:item/x': { loader: 'neoforge:obj', model: 'demo:x.obj' } }), null);
  assert.strictEqual(await resolve({ 'models/demo:item/x': { parent: 'demo:item/missing' } }), null);
  assert.strictEqual(await resolve({ 'models/demo:item/x': { parent: 'demo:item/x' } }), null, 'parent loop');
  const tinted = await resolve({ 'models/demo:item/x': { textures: { a: 'demo:a' }, elements: [{ from: [0, 0, 0], to: [16, 16, 16], faces: { south: { texture: '#a', tintindex: 0 } } }] } });
  assert.strictEqual(await PackIcons.draw(tinted, async () => solid(120, 120, 120)), null, 'grey texture waiting for an unknown tint');
  assert(await PackIcons.draw(tinted, async () => solid(120, 20, 20)));
  assert.strictEqual(await PackIcons.draw(tinted, async () => null), null, 'missing texture');
  const pane = await PackIcons.resolveItem('demo:cyan_pane', reader({ 'models/demo:item/cyan_pane': { parent: 'item/generated', textures: { layer0: 'demo:glass' } } }));
  assert.strictEqual(await PackIcons.draw(pane, async () => solid(120, 120, 120)), null, 'a grey "cyan" item');
});

check('1.21.4+ definitions pick the default model and constant tints', async () => {
  const model = await PackIcons.resolveItem('demo:dust', reader({
    'items/demo:dust': { model: { type: 'minecraft:condition', on_true: {}, on_false: { type: 'minecraft:model', model: 'demo:item/plain', tints: [{ type: 'minecraft:constant', value: 0xff0000 }] } } },
    'models/demo:item/plain': { parent: 'item/generated', textures: { layer0: 'demo:item/plain' } }
  }));
  assert.deepStrictEqual(pixel(await PackIcons.draw(model, async () => solid(255, 255, 255)), 3, 3), [255, 0, 0, 255]);
  assert.strictEqual(await PackIcons.resolveItem('demo:chest', reader({ 'items/demo:chest': { model: { type: 'minecraft:special', base: 'demo:item/chest' } } })), null);
});

check('animated textures use only their first frame', () => {
  const strip = { width: 16, height: 48, data: new Uint8ClampedArray(16 * 48 * 4) };
  strip.data.fill(9, 16 * 16 * 4, 16 * 32 * 4);
  assert.deepStrictEqual([PackIcons.firstFrame(strip, null).height, PackIcons.firstFrame(strip, null).data[0]], [16, 0]);
  assert.strictEqual(PackIcons.firstFrame(strip, { animation: { frames: [{ index: 1, time: 2 }] } }).data[0], 9);
});

check('render fills sheets from the imported jars and skips what cannot be drawn', async () => {
  const { index, resources } = await PackImport.importPack([input('demo.jar', zip({ ...demo, 'assets/demo/textures/item/gear.png': 'x', 'assets/demo/textures/block/machine.png': 'x', 'assets/demo/textures/fluid/oil_still.png': 'x' }))]);
  const jobs = [...index.items.filter(e => e[3] & 1).map(e => ['item', e[0]]), ...index.fluids.map(e => ['fluid', e[0]])].map(([kind, id]) => ({ kind, id, key: `${kind}|${id}` }));
  const sheets = [];
  const { cells } = await PackIcons.render(jobs, [resources], {
    entryText: PackImport.entryText, entryBytes: PackImport.entryBytes, parseJson: PackImport.parseJson,
    decode: async () => solid(10, 200, 30), onSheet: async (no, rgba) => sheets.push([no, rgba.length])
  });
  assert.deepStrictEqual(Object.keys(cells).sort(), ['fluid|demo:oil', 'item|demo:gear', 'item|demo:machine']);
  assert.deepStrictEqual(sheets, [[0, 512 * 512 * 4]]);
});

(async () => {
  console.log('KubeJS Master Tool - modpack tests\n');
  for (const [name, fn] of tests) {
    await fn();
    console.log(`  ok  ${name}`);
  }
  console.log(`\n${tests.length} tests passed.`);
})().catch((err) => { console.error(err); process.exit(1); });
