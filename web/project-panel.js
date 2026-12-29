/**
 * Projects panel in the top bar: list, create, rename, delete, open and save files.
 * The data itself is handled by projects.js.
 */
var ProjectPanel = (() => {
  const MAX_FILE = 20 * 1024 * 1024;

  let notices = [];
  let renaming = '';
  /** History, favorites and language of the last opened backup, until the user decides about them. */
  let pendingShared = null;
  let warnedAboutTabs = false;

  const note = (type, key, vars, action = '') => notices.push({ type, key, vars, action });
  const packLabel = () => window.PackPanel?.known()?.label ?? null;

  /* ---------------------------------------------------------------- */
  /* Panel                                                            */
  /* ---------------------------------------------------------------- */
  function recipes(n) {
    return t('project.recipes', { n }).split('|')[n === 1 ? 0 : 1];
  }

  function noticeHtml(n) {
    const button = n.action ? `<button type="button" class="btn btn-secondary btn-sm" data-action="${n.action}">${t(`project.action.${n.action}`)}</button>` : '';
    const vars = Object.fromEntries(Object.entries(n.vars || {}).map(([k, v]) => [k, escAttr(v)]));
    return `<div class="pack-notice pack-notice-${n.type}"><span>${t(n.key, vars)}</span>${button}</div>`;
  }

  function rowHtml(project, active) {
    const id = escAttr(project.id);
    if (renaming === project.id) {
      return `
        <li class="project-row"><form class="project-rename" data-id="${id}">
          <input type="text" class="input input-sm" maxlength="60" value="${escAttr(Projects.nameOf(project))}" aria-label="${escAttr(t('project.name'))}">
          <button type="submit" class="btn btn-secondary btn-sm">${t('project.saveName')}</button>
        </form></li>`;
    }
    const button = (action, label, icon) => `<button type="button" class="btn-icon" data-action="${action}" data-id="${id}" title="${escAttr(label)}" aria-label="${escAttr(`${label}: ${Projects.nameOf(project)}`)}">${icon}</button>`;
    const meta = [recipes(Projects.load('script', project.id).length), project.pack ? `${t('pack.title')}: ${escAttr(project.pack)}` : ''].filter(Boolean).join(' · ');
    return `
      <li class="project-row${active ? ' active' : ''}">
        <button type="button" class="project-open" data-action="open" data-id="${id}"${active ? ' aria-current="true"' : ''}>
          <span class="project-row-name">${escAttr(Projects.nameOf(project))}</span>
          <span class="project-row-meta">${active ? `${t('project.isOpen')} · ` : ''}${meta}</span>
        </button>
        ${button('rename', t('project.rename'), '&#9998;')}
        ${button('delete', t('project.delete'), '&times;')}
      </li>`;
  }

  function render() {
    const project = Projects.current();
    const twice = Projects.openElsewhere();
    const label = packLabel();
    $('#project-name').textContent = Projects.nameOf(project);
    $('#btn-project').classList.toggle('has-warning', twice);
    const fixed = [];
    if (twice) fixed.push({ type: 'warn', key: 'project.twoTabs' });
    if (Projects.packDiffers(label)) fixed.push({ type: 'warn', key: 'project.otherPack', vars: { made: project.pack, loaded: label || t('project.packUnnamed') }, action: 'usePack' });
    $('#project-notices').innerHTML = [...notices, ...fixed].map(noticeHtml).join('');
    $('#project-list').innerHTML = Projects.list().map(p => rowHtml(p, p.id === project.id)).join('');
    const input = $('.project-rename input');
    if (input) { input.focus(); input.select?.(); }
  }

  function show() {
    renaming = '';
    render();
    $('#project-popover').hidden = false;
    $('#btn-project').setAttribute('aria-expanded', 'true');
  }

  function close() {
    if ($('#project-popover').hidden) return;
    $('#project-popover').hidden = true;
    $('#btn-project').setAttribute('aria-expanded', 'false');
    // An offer that was not answered yet stays.
    notices = notices.filter(n => n.action);
    renaming = '';
  }

  /** The list is drawn again after each action, so the focus has to be put back. */
  const focusActive = () => $('.project-row.active .project-open')?.focus();

  /* ---------------------------------------------------------------- */
  /* Actions                                                          */
  /* ---------------------------------------------------------------- */
  function create() {
    notices = [];
    const id = Projects.create({ pack: packLabel() || '' });
    if (!savedOrWarn(Boolean(id))) return;
    Projects.open(id);
    renaming = id;
    render();
  }

  function finishRename(name) {
    const id = renaming;
    if (!id) return;
    renaming = '';
    if (name.trim()) savedOrWarn(Projects.rename(id, name));
    render();
  }

  function remove(id) {
    const project = Projects.list().find(p => p.id === id);
    if (!project) return;
    const n = Projects.load('script', id).length;
    if (!confirm(t('project.confirmDelete', { name: Projects.nameOf(project), n: recipes(n) }))) return;
    notices = [];
    Projects.remove(id);
    render();
    showToast(t('project.deleted'));
  }

  function download(content, type, name) {
    const url = URL.createObjectURL(new Blob([content], { type: `${type};charset=utf-8` }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    // Not a click outside the panels, which would close them.
    a.addEventListener('click', e => e.stopPropagation());
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /** What was typed in the last moment is still only on the form. */
  function saveOpenForm() {
    if (!editingScriptId) saveDraft(currentScreen);
  }

  function saveProject() {
    saveOpenForm();
    const file = Projects.nameOf(Projects.current()).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase();
    download(JSON.stringify(Projects.toFile(), null, 2), 'application/json', `${file || 'projeto'}.kubejs-project.json`);
    showToast(t('project.fileSaved'));
  }

  function saveBackup() {
    saveOpenForm();
    const shared = { lang, history: loadHistory(), favorites: [...navFavorites], collapsed: [...navCollapsed] };
    download(JSON.stringify(Projects.toBackup(shared), null, 2), 'application/json', 'kubejs-master-tool-backup.json');
    showToast(t('project.backupSaved'));
  }

  function saveScriptFile() {
    const code = buildScript();
    if (!code) { showToast(t('script.empty'), 'error'); return; }
    download(Projects.signScript(code), 'text/javascript', 'recipes.js');
  }

  /** Opens a project file, a backup or a recipes.js. Always adds projects, never replaces one. */
  function openText(source, fileName) {
    notices = [];
    pendingShared = null;
    let found = null;
    try {
      const isJson = /^\s*\{/.test(source.replace(/^\uFEFF/, ''));
      found = isJson ? Projects.parseFile(source) : Projects.parseScript(source);
    } catch (_) {
      note('error', 'project.badFile', { file: fileName });
      show();
      return;
    }
    if (!found) {
      note('error', 'project.noForms', { file: fileName });
      show();
      return;
    }
    const fallback = fileName.replace(/(\.kubejs-project)?\.\w+$/, '');
    const ids = [];
    for (const project of found.projects) {
      const id = Projects.create({ ...project, name: project.name || fallback });
      if (!id) {
        // All or nothing: half a backup would look like a complete one.
        ids.forEach(Projects.remove);
        note('error', 'project.noRoom', { file: fileName });
        show();
        return;
      }
      ids.push(id);
    }
    Projects.open(ids[0]);
    if (ids.length > 1) note('info', 'project.openedMany', { n: ids.length });
    else note('info', 'project.opened', { name: Projects.nameOf(Projects.current()), n: recipes(found.projects[0].script.length) });
    if (found.edited) note('warn', 'project.edited', { file: fileName });
    if (found.newer) note('warn', 'project.newer', { file: fileName });
    if (found.shared && (found.shared.history.length || found.shared.favorites.length)) {
      pendingShared = found.shared;
      note('info', 'project.shared', {}, 'addShared');
    }
    show();
  }

  async function openFile(file) {
    if (file.size > MAX_FILE) {
      notices = [];
      note('error', 'project.badFile', { file: file.name });
      show();
      return;
    }
    openText(await file.text(), file.name);
  }

  /** Adds to what the browser has; the user's own history and favorites stay. */
  function addShared() {
    const { lang: wanted, history, favorites, collapsed } = pendingShared;
    pendingShared = null;
    notices = notices.filter(n => n.action !== 'addShared');
    const mine = loadHistory();
    const codes = new Set(mine.map(e => e.code));
    const saved = saveHistory(sortHistory([...mine, ...history.filter(e => !codes.has(e.code))]));
    setNavFavorites([...navFavorites, ...favorites]);
    setNavCollapsed([...navCollapsed, ...collapsed]);
    if (wanted) setLanguage(wanted);
    renderHistory();
    render();
    if (savedOrWarn(saved)) showToast(t('project.sharedAdded'));
  }

  function usePack() {
    if (savedOrWarn(Projects.setPack(Projects.current().id, packLabel()))) RecipeForm.recheck();
    render();
    window.PackPanel?.render();
  }

  /* ---------------------------------------------------------------- */
  /* Modpack                                                          */
  /* ---------------------------------------------------------------- */
  /** A project without a modpack takes the loaded one as soon as it has recipes made with it. */
  function adoptPack() {
    const label = packLabel();
    const project = Projects.current();
    if (label && !project.pack) { Projects.setPack(project.id, label); render(); }
  }

  /** After an import: an empty project simply follows the new modpack; one with recipes keeps its own until the user says so. */
  function packImported() {
    const project = Projects.current();
    if (packLabel() !== null && !Projects.load('script').length && project.pack !== packLabel()) Projects.setPack(project.id, packLabel());
    render();
  }

  /** Projects.js calls this when something changed in another tab. */
  function refresh(reason) {
    if (reason === 'deleted') showToast(t('project.deletedElsewhere'), 'error');
    if (reason === 'tabs') {
      if (Projects.openElsewhere() && !warnedAboutTabs) { warnedAboutTabs = true; showToast(t('project.twoTabsShort'), 'error'); }
      if (!Projects.openElsewhere()) warnedAboutTabs = false;
    }
    if (reason === 'script') renderScript();
    if (!renaming) render();
  }

  function init() {
    const actions = {
      open: (id) => { notices = []; Projects.open(id); render(); focusActive(); },
      rename: (id) => { renaming = id; render(); },
      delete: remove, addShared, usePack
    };
    $('#btn-project').addEventListener('click', () => ($('#project-popover').hidden ? show() : close()));
    $('#btn-project-close').addEventListener('click', close);
    $('#btn-project-new').addEventListener('click', create);
    $('#btn-project-open').addEventListener('click', () => $('#project-file').click());
    $('#btn-project-save').addEventListener('click', saveProject);
    $('#btn-project-backup').addEventListener('click', saveBackup);
    $('#project-file').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      e.target.value = '';
      if (file) openFile(file);
    });
    $('#project-popover').addEventListener('click', (e) => {
      const button = e.target.closest('[data-action]');
      if (button) actions[button.dataset.action](button.dataset.id);
    });
    $('#project-popover').addEventListener('submit', (e) => {
      e.preventDefault();
      finishRename(e.target.querySelector('input').value);
      focusActive();
    });
    $('#project-popover').addEventListener('focusout', (e) => {
      if (e.target.matches('.project-rename input') && !e.relatedTarget?.closest?.('.project-rename')) finishRename(e.target.value);
    });
    $('#project-popover').addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !renaming) return;
      e.stopPropagation();
      renaming = '';
      render();
      focusActive();
    });
    // composedPath: the button that was clicked may already have been drawn again.
    document.addEventListener('click', (e) => {
      if (!$('#project-popover').hidden && !e.composedPath().includes($('.project-wrap'))) close();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
    render();
  }

  return { init, render, close, openText, saveScriptFile, saveBackup, saveProject, adoptPack, packImported, usePack, refresh };
})();
