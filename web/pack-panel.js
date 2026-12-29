/**
 * Modpack panel: import, storage (IndexedDB) and removal of the ID index and its icons.
 * IDs are saved and usable before icons start, so a slow or failed icon pass never costs them.
 */
var PackPanel = (() => {
  const { importPack, downloadMods, bundleResources, openBundle, entryText, entryBytes, parseJson } = PackImport;

  /* ---------------------------------------------------------------- */
  /* Storage                                                          */
  /* ---------------------------------------------------------------- */
  const DB = 'kubejs-master-tool';
  const STORE = 'pack';
  const memory = new Map();
  let db = null;
  let persistent = false;

  const done = req => new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

  async function openStore() {
    try {
      const req = indexedDB.open(DB, 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      db = await done(req);
      db.onversionchange = () => db.close();
      persistent = true;
    } catch (_) { db = null; }
  }

  /** Runs one transaction; without IndexedDB (private windows, blocked storage) data lives until reload. */
  function tx(mode, run, fallback) {
    if (!db) return Promise.resolve(fallback());
    return new Promise((resolve, reject) => {
      const t9n = db.transaction(STORE, mode);
      const req = run(t9n.objectStore(STORE));
      t9n.oncomplete = () => resolve(req?.result);
      t9n.onabort = t9n.onerror = () => reject(Object.assign(t9n.error || new Error('store'), { code: 'store' }));
    });
  }

  const load = key => tx('readonly', s => s.get(key), () => memory.get(key)).catch(() => undefined);
  const save = (key, value) => tx('readwrite', s => s.put(value, key), () => { memory.set(key, value); });
  const drop = (from, to) => tx('readwrite', s => s.delete(IDBKeyRange.bound(from, to)), () => {
    for (const key of [...memory.keys()]) if (key >= from && key <= to) memory.delete(key);
  }).catch(() => {});
  const dropIcons = source => drop(`icons:${source}`, `icons:${source};`);

  /* ---------------------------------------------------------------- */
  /* State                                                            */
  /* ---------------------------------------------------------------- */
  const index = IdSuggest.createIndex(value => normalizeNavText(value));
  const vanillaIndex = (() => {
    const id = path => `minecraft:${path}`;
    const full = list => list.map(([path, ...rest]) => [id(path), ...rest]);
    const { items, fluids, tags, commonTags, recipes } = VANILLA_DATA;
    return { items: full(items), fluids: full(fluids), chemicals: [], recipes: recipes.map(id), tags: { item: [...tags.item.map(id), ...commonTags.item], fluid: [...tags.fluid.map(id), ...commonTags.fluid], chemical: [] } };
  })();

  const vanillaIds = new Set([...vanillaIndex.items, ...vanillaIndex.fluids].map(e => e[0]));

  let pack = null;
  /** False until the saved modpack was looked up, so its IDs are not called unknown while it loads. */
  let ready = false;
  const icons = { pack: null, vanilla: null };
  let vanillaGame = null;
  let job = null;
  let notices = [];
  let pendingDownload = null;
  let lastInputs = null;

  /* ---------------------------------------------------------------- */
  /* Icons                                                            */
  /* ---------------------------------------------------------------- */
  const urls = new Map();
  const sheets = new Map();

  function forgetIcons() { urls.clear(); sheets.clear(); }

  function canvas(width, height) {
    const el = document.createElement('canvas');
    el.width = width;
    el.height = height;
    return el;
  }

  function sheet(source, no) {
    const key = `icons:${source}:${no}`;
    let hit = sheets.get(key);
    if (!hit) {
      hit = load(key).then(blob => (blob ? createImageBitmap(blob) : null)).catch(() => null);
      sheets.set(key, hit);
      if (sheets.size > 16) sheets.delete(sheets.keys().next().value);
    }
    return hit;
  }

  /** Data URL of one icon, or '' when it could not be resolved at import time. */
  function iconUrl(kind, id) {
    const key = `${kind}|${id}`;
    const source = icons.vanilla?.cells[key] !== undefined ? 'vanilla' : 'pack';
    const cell = icons[source]?.cells[key];
    if (cell === undefined) return Promise.resolve('');
    if (!urls.has(key)) {
      if (urls.size > 1500) urls.clear();
      urls.set(key, sheet(source, Math.floor(cell / PackIcons.PER_SHEET)).then((image) => {
        if (!image) return '';
        const { SIZE, COLS, PER_SHEET } = PackIcons;
        const at = cell % PER_SHEET;
        const el = canvas(SIZE, SIZE);
        el.getContext('2d').drawImage(image, (at % COLS) * SIZE, Math.floor(at / COLS) * SIZE, SIZE, SIZE, 0, 0, SIZE, SIZE);
        return el.toDataURL();
      }));
    }
    return urls.get(key);
  }

  let decodeCtx = null;
  async function decode(bytes) {
    const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }), { colorSpaceConversion: 'none' });
    const { width, height } = bitmap;
    if (!decodeCtx || decodeCtx.canvas.width < width || decodeCtx.canvas.height < height) {
      decodeCtx = canvas(Math.max(64, width), Math.max(64, height)).getContext('2d', { willReadFrequently: true });
    }
    decodeCtx.clearRect(0, 0, width, height);
    decodeCtx.drawImage(bitmap, 0, 0);
    bitmap.close();
    return decodeCtx.getImageData(0, 0, width, height);
  }

  /** Hands control back to the browser often enough for typing and scrolling to stay smooth. */
  function pacer() {
    let last = performance.now();
    return async () => {
      if (performance.now() - last < 12) return;
      await new Promise(resolve => setTimeout(resolve));
      last = performance.now();
    };
  }

  async function buildIcons(source, data, resources, signal) {
    const jobs = [
      ...data.items.filter(e => e[3] & 1).map(e => ({ kind: 'item', id: e[0] })),
      ...data.fluids.map(e => ({ kind: 'fluid', id: e[0] })),
      ...data.chemicals.map(e => ({ kind: 'chemical', id: e[0] }))
    ].map(j => ({ ...j, key: `${j.kind}|${j.id}` }));
    await dropIcons(source);
    icons[source] = null;
    forgetIcons();
    let bytes = 0;
    const side = PackIcons.SIZE * PackIcons.COLS;
    const onSheet = async (no, rgba) => {
      const el = canvas(side, side);
      el.getContext('2d').putImageData(new ImageData(rgba, side, side), 0, 0);
      const blob = await new Promise(resolve => el.toBlob(resolve, 'image/png'));
      if (!blob) throw Object.assign(new Error('store'), { code: 'store' });
      bytes += blob.size;
      await save(`icons:${source}:${no}`, blob);
    };
    try {
      const { cells } = await PackIcons.render(jobs, resources, { entryText, entryBytes, parseJson, decode, onSheet },
        { signal, onProgress: progress, pause: pacer() });
      if (signal.aborted) throw Object.assign(new Error('aborted'), { code: 'aborted' });
      const record = { cells, total: jobs.length, bytes, game: Boolean(vanillaGame) };
      await save(`icons:${source}`, record);
      icons[source] = record;
    } catch (err) {
      await dropIcons(source);
      if (err.code === 'aborted') throw err;
      note('error', 'pack.iconsDropped');
    }
    forgetIcons();
    IdSuggest.refresh();
  }

  /* ---------------------------------------------------------------- */
  /* Import                                                           */
  /* ---------------------------------------------------------------- */
  const note = (type, key, vars) => notices.push({ type, key, vars });

  function applySources() {
    index.setSources([vanillaIndex, pack]);
    IdSuggest.refresh();
    RecipeForm.recheck();
  }

  async function run(work) {
    if (job) { showToast(t('pack.busy'), 'error'); return; }
    const control = new AbortController();
    job = { control, phase: 'read', done: 0, total: 0 };
    notices = [];
    render();
    try {
      await work(control.signal);
    } catch (err) {
      if (err.code === 'aborted') note('info', job.phase === 'icons' ? 'pack.iconsCancelled' : 'pack.cancelled');
      else if (err.code === 'noInflate') note('error', 'pack.noInflate');
      else if (err.code === 'dropFolder') note('error', 'pack.dropFolder');
      else { console.error(err); note('error', 'pack.failed'); }
    }
    job = null;
    render();
  }

  let progressQueued = false;
  function progress(state) {
    if (!job) return;
    Object.assign(job, { name: '' }, state);
    if (progressQueued) return;
    progressQueued = true;
    setTimeout(() => { progressQueued = false; renderProgress(); }, 60);
  }

  async function importInputs(inputs, label, signal, extraProblems = [], downloaded = false) {
    pendingDownload = null;
    const result = await importPack(inputs, { onProgress: progress, signal, vanilla: vanillaIds });
    const problems = [...extraProblems, ...result.problems];
    const { index: found, manifests, client } = result;
    const hasIds = found.items.length + found.fluids.length + found.chemicals.length > 0
      || Object.values(found.tags).some(list => list.length);

    for (const m of manifests) {
      if (m.type === 'curseforge') note('warn', 'pack.curseforge', { n: num(m.files) });
      else if (!downloaded && m.files.length) {
        const files = m.files.filter(f => f.url);
        note('warn', 'pack.mrpack', { n: num(m.files.length) });
        if (files.length) pendingDownload = { files, inputs, label: m.name || label, size: files.reduce((n, f) => n + f.size, 0) };
      }
    }
    if (!hasIds && !client && !manifests.length) note('error', result.jarCount ? 'pack.noIds' : 'pack.noJars');
    if (problems.length) notices.push({ type: 'warn', key: 'pack.problems', vars: { n: num(problems.length) }, problems });

    if (hasIds) {
      ready = true;
      pack = { ...found, label, jars: result.jarCount, savedAt: Date.now() };
      // Clear the old pack first: if saving fails, a reload must not bring it back.
      await drop('index', 'index');
      await dropIcons('pack');
      icons.pack = null;
      forgetIcons();
      try {
        await save('index', pack);
        if (!persistent) note('warn', 'pack.notSaved');
      } catch (_) { note('warn', 'pack.notSaved'); }
      applySources();
      ProjectPanel.packImported();
      showToast(t('pack.loaded', { n: num(found.items.filter(e => e[3] & 1).length) }));
    }
    render();

    if (client) {
      vanillaGame = { version: client.version, ...(await bundleResources(client.zip)) };
      await save('game', vanillaGame).catch(() => note('warn', 'pack.notSaved'));
    }
    const game = vanillaGame ? openBundle(vanillaGame) : null;
    if (client) await buildIcons('vanilla', vanillaIndex, [game], signal);
    if (hasIds) await buildIcons('pack', pack, game ? [result.resources, game] : [result.resources], signal);
    else if (client && pack && !icons.pack?.game) {
      // Mods imported before the game jar: finish the icons that depend on vanilla models.
      if (lastInputs) {
        const again = await importPack(lastInputs, { onProgress: progress, signal });
        await buildIcons('pack', pack, [again.resources, game], signal);
      } else note('info', 'pack.reimport');
    }
    if (hasIds) lastInputs = game ? null : inputs;
    else if (client) lastInputs = null;
  }

  const relative = file => file.webkitRelativePath || file.name;

  /** Scripts in the instance that were downloaded from this site: they can be opened as projects. */
  const SCRIPT_PATH = /(^|\/)kubejs\/server_scripts\/.+\.js$/i;

  async function findProjects(files) {
    const found = [];
    for (const { path, blob } of files.filter(f => SCRIPT_PATH.test(f.path) && f.blob.size < 20e6)) {
      const source = await blob.text();
      if (Projects.isMarked(source)) found.push({ name: path.split('/').pop(), source });
    }
    if (found.length) notices.push({ type: 'info', key: 'project.found', found });
    return found.length > 0;
  }

  /** Files from a picker or drop: [{ path, blob }] -> only the jars and archives worth reading. */
  function importFiles(files) {
    if (!files.length) return;
    const chosen = new Set(PackImport.selectJars(files.map(f => f.path)));
    const inputs = files.filter(f => chosen.has(f.path) || /\.(zip|mrpack)$/i.test(f.path) && !f.path.includes('/'));
    const root = files[0].path.split('/');
    const label = root.length > 1 ? root[0] : files.length === 1 ? files[0].path : '';
    run(async (signal) => {
      const hasProjects = await findProjects(files);
      if (!inputs.length) { if (!hasProjects) note('error', 'pack.noJars'); return; }
      await importInputs(inputs, label, signal);
    });
  }

  function startDownload() {
    if (!pendingDownload) return;
    const { files, inputs, label } = pendingDownload;
    run(async (signal) => {
      const got = await downloadMods(files, { onProgress: progress, signal });
      await importInputs([...inputs, ...got.inputs], label, signal, got.problems, true);
    });
  }

  async function removePack() {
    pack = null;
    icons.pack = null;
    lastInputs = null;
    pendingDownload = null;
    notices = [];
    await drop('index', 'index');
    await dropIcons('pack');
    forgetIcons();
    applySources();
    render();
    ProjectPanel.render();
    showToast(t('pack.removed'));
  }

  async function removeGame() {
    vanillaGame = null;
    icons.vanilla = null;
    await drop('game', 'game');
    await dropIcons('vanilla');
    forgetIcons();
    IdSuggest.refresh();
    render();
  }

  /* ---------------------------------------------------------------- */
  /* Drag and drop                                                    */
  /* ---------------------------------------------------------------- */
  async function walk(entry, path, out) {
    if (entry.isFile) {
      if (!/\.(jar|zip|mrpack)$/i.test(entry.name) && !SCRIPT_PATH.test(path + entry.name)) return;
      const blob = await new Promise((resolve, reject) => entry.file(resolve, reject));
      out.push({ path: path + entry.name, blob });
      return;
    }
    const reader = entry.createReader();
    for (;;) {
      const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
      if (!batch.length) return;
      for (const child of batch) await walk(child, `${path}${entry.name}/`, out);
    }
  }

  async function onDrop(transfer) {
    const files = Array.from(transfer.files || []);
    const entries = Array.from(transfer.items || []).map(item => item.webkitGetAsEntry?.()).filter(Boolean);
    if (!entries.some(e => e.isDirectory)) {
      importFiles(files.map(f => ({ path: f.name, blob: f })));
      return;
    }
    const out = [];
    try {
      for (const entry of entries) await walk(entry, '', out);
    } catch (_) {
      // Some browsers refuse to read dropped folders on file:// pages.
      run(async () => { throw Object.assign(new Error('drop'), { code: 'dropFolder' }); });
      return;
    }
    if (out.length) importFiles(out);
    else run(async () => { note('error', 'pack.noJars'); });
  }

  /* ---------------------------------------------------------------- */
  /* Panel                                                            */
  /* ---------------------------------------------------------------- */
  const num = n => Number(n).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US');
  const megabytes = n => `${(n / 1e6).toLocaleString(lang === 'pt' ? 'pt-BR' : 'en-US', { maximumFractionDigits: 1 })} MB`;

  function counts(e) {
    return ['items', 'blocks', 'fluids', 'chemicals', 'tags', 'recipes'].filter(k => e[k])
      .map(k => t(`pack.n.${k}`, { n: num(e[k]) }).split('|')[e[k] === 1 ? 0 : 1]).join(' · ');
  }

  function totals(data) {
    return {
      items: data.items.filter(e => e[3] & 1).length,
      fluids: data.fluids.length,
      chemicals: data.chemicals.length,
      tags: Object.values(data.tags).reduce((n, list) => n + list.length, 0),
      recipes: data.recipes?.length || 0
    };
  }

  function iconLine(record) {
    return record ? `<span>${t('pack.icons', { n: num(Object.keys(record.cells).length), total: num(record.total), size: megabytes(record.bytes) })}</span>` : '';
  }

  function noticeHtml(n) {
    const detail = n.problems ? `
      <details><summary>${t('pack.problemsShow')}</summary>
        <ul>${n.problems.slice(0, 100).map(p => `<li><code>${escAttr(p.name)}</code> ${t(`pack.problem.${p.code}`)}${p.detail ? ` <code>${escAttr(p.detail)}</code>` : ''}</li>`).join('')}</ul>
      </details>` : '';
    const action = n.key === 'pack.mrpack' && pendingDownload ? `
      <button type="button" class="btn btn-secondary btn-sm" id="btn-pack-download">${t('pack.download', { n: num(pendingDownload.files.length), size: megabytes(pendingDownload.size) })}</button>` : '';
    const projects = (n.found || []).map((f, i) => `
      <button type="button" class="btn btn-secondary btn-sm" data-found="${i}">${escAttr(f.name)}</button>`).join('');
    return `<div class="pack-notice pack-notice-${n.type}"><span>${t(n.key, n.vars)}</span>${detail}${action}${projects}</div>`;
  }

  function packHtml() {
    if (!pack) return `<div class="history-empty">${t('pack.empty')}</div>`;
    const own = pack.mods.filter(m => m.items || m.blocks || m.fluids || m.chemicals);
    const others = pack.mods.filter(m => !own.includes(m));
    const rows = own.map(m => `
      <li><span class="pack-mod-name">${escAttr(m.name || m.ns)}</span><span class="pack-mod-counts">${counts(m)}</span></li>`);
    if (others.length) {
      rows.push(`<li><span class="pack-mod-name">${t('pack.otherTags')}</span><span class="pack-mod-counts">${counts({ tags: others.reduce((n, m) => n + m.tags, 0) })}</span></li>`);
    }
    return `
      <div class="pack-source">
        <div class="pack-source-head">
          <strong>${escAttr(pack.label || t('pack.title'))}</strong>
          <button type="button" class="btn-ghost btn-sm" id="btn-pack-remove"${job ? ' disabled' : ''}>${t('common.remove')}</button>
        </div>
        <span>${counts(totals(pack))}</span>
        ${pack.recipes ? '' : `<div class="pack-notice pack-notice-warn"><span>${t('pack.noRecipes')}</span></div>`}
        ${iconLine(icons.pack) || (job ? '' : `<span>${t('pack.noIcons')}</span>`)}
        <ul class="pack-mods">${rows.join('')}</ul>
      </div>`;
  }

  function vanillaHtml() {
    return `
      <div class="pack-source">
        <div class="pack-source-head">
          <strong>Vanilla ${VANILLA_DATA.version}</strong>
          ${vanillaGame ? `<button type="button" class="btn-ghost btn-sm" id="btn-pack-remove-game"${job ? ' disabled' : ''}>${t('pack.removeIcons')}</button>` : ''}
        </div>
        <span>${counts(totals(vanillaIndex))}</span>
        ${iconLine(icons.vanilla)}
        ${vanillaGame ? '' : `<span class="field-hint">${t('pack.gameHint', { v: VANILLA_DATA.version })}</span>`}
      </div>`;
  }

  function render() {
    if (!$('#pack-status')) return;
    $('#pack-notices').innerHTML = notices.map(noticeHtml).join('');
    $('#pack-status').innerHTML = packHtml() + vanillaHtml();
    $('#btn-pack-download')?.addEventListener('click', startDownload);
    $('#btn-pack-remove')?.addEventListener('click', removePack);
    $$('[data-found]', $('#pack-notices')).forEach(button => button.addEventListener('click', (e) => {
      const { name, source } = notices.find(n => n.found).found[Number(button.dataset.found)];
      e.stopPropagation();
      close();
      ProjectPanel.openText(source, name);
    }));
    $('#btn-pack-remove-game')?.addEventListener('click', removeGame);
    $('#btn-pack-folder').disabled = $('#btn-pack-files').disabled = Boolean(job);
    renderProgress();
  }

  function renderProgress() {
    $('#btn-pack').classList.toggle('busy', Boolean(job));
    $('#pack-progress').hidden = !job;
    if (!job) return;
    $('#pack-progress-text').textContent = t(`pack.phase.${job.phase}`, { done: num(job.done), total: num(job.total) });
    $('#pack-progress-name').textContent = job.name || '';
    const bar = $('#pack-progress-bar');
    bar.max = job.total || 1;
    bar.value = job.done;
  }

  function openPanel() {
    render();
    $('#pack-popover').hidden = false;
    $('#btn-pack').setAttribute('aria-expanded', 'true');
  }

  function close() {
    $('#pack-popover').hidden = true;
    $('#btn-pack').setAttribute('aria-expanded', 'false');
  }

  async function init() {
    index.setSources([vanillaIndex]);
    IdSuggest.init({ index, iconUrl });

    $('#btn-pack').addEventListener('click', () => ($('#pack-popover').hidden ? openPanel() : close()));
    $('#btn-pack-close').addEventListener('click', close);
    $('#btn-pack-folder').addEventListener('click', () => $('#pack-folder-input').click());
    $('#btn-pack-files').addEventListener('click', () => $('#pack-files-input').click());
    $('#btn-pack-cancel').addEventListener('click', () => job?.control.abort());
    for (const sel of ['#pack-folder-input', '#pack-files-input']) {
      $(sel).addEventListener('change', (e) => {
        const files = Array.from(e.target.files || []).map(f => ({ path: relative(f), blob: f }));
        e.target.value = '';
        importFiles(files);
      });
    }
    // composedPath: buttons inside the panel may already be re-rendered when this runs.
    document.addEventListener('click', (e) => {
      if (!$('#pack-popover').hidden && !e.composedPath().includes($('.pack-wrap'))) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });

    const hasFiles = e => Array.from(e.dataTransfer?.types || []).includes('Files');
    document.addEventListener('dragover', (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      if ($('#pack-popover').hidden) openPanel();
      $('#pack-drop').classList.add('active');
    });
    document.addEventListener('dragleave', (e) => { if (!e.relatedTarget) $('#pack-drop').classList.remove('active'); });
    document.addEventListener('drop', (e) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      $('#pack-drop').classList.remove('active');
      onDrop(e.dataTransfer);
    });

    await openStore();
    const [savedIndex, savedGame, packIcons, gameIcons] = await Promise.all(['index', 'game', 'icons:pack', 'icons:vanilla'].map(load));
    ready = true;
    if (job) return;
    pack = savedIndex || null;
    vanillaGame = savedGame || null;
    icons.pack = packIcons || null;
    icons.vanilla = gameIcons || null;
    applySources();
    render();
    ProjectPanel.render();
  }

  /** What the warnings check against; label is null without a modpack, when only vanilla is known. */
  const known = () => (ready ? { index, label: pack ? pack.label || '' : null } : null);

  return { init, render, close, known };
})();
