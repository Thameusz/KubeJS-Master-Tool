/**
 * ID suggestions for the recipe fields: search over vanilla + modpack entries, the dropdown,
 * and the small icons drawn inside filled fields and crafting grid slots.
 *
 * Fields opt in with data-ids: "item", "block", "fluid", "chemical", "recipe", "itemTag" or "fluidTag",
 * plus "|tag" when the field takes a typed "#tag". Fields next to a "#" checkbox accept tags too.
 * Everything is delegated from document, so rows created later work without extra wiring.
 */
var IdSuggest = (() => {
  const LIMIT = 50;
  const TAG_ROOM = 10;

  /* ---------------------------------------------------------------- */
  /* Index and search                                                 */
  /* ---------------------------------------------------------------- */
  function createIndex(normalize) {
    let sources = [];
    let lists = new Map();

    const entry = (kind, id, en = '', pt = '') => ({
      kind, id, en, pt,
      nid: id.toLowerCase(), npath: id.slice(id.indexOf(':') + 1).toLowerCase(),
      nen: normalize(en), npt: normalize(pt)
    });

    const pick = {
      item: s => s.items.filter(e => e[3] & 1),
      block: s => s.items.filter(e => e[3] & 2),
      fluid: s => s.fluids,
      chemical: s => s.chemicals,
      itemTag: s => s.tags.item.map(id => [id]),
      fluidTag: s => s.tags.fluid.map(id => [id]),
      chemicalTag: s => s.tags.chemical.map(id => [id]),
      // Modpacks saved before recipe IDs were read do not have them.
      recipe: s => (s.recipes || []).map(id => [id])
    };

    function list(kind) {
      if (lists.has(kind)) return lists.get(kind);
      const byId = new Map();
      for (const source of sources) {
        for (const [id, en, pt] of pick[kind](source)) if (!byId.has(id)) byId.set(id, entry(kind, id, en, pt));
      }
      // Shortest first: scanning in this order already yields the best matches first in each rank.
      const all = [...byId.values()].sort((a, b) => a.npath.length - b.npath.length || (a.nid < b.nid ? -1 : 1));
      const spaces = new Set(all.map(e => e.id.slice(0, e.id.indexOf(':'))));
      const result = { all, byId, spaces };
      lists.set(kind, result);
      return result;
    }

    function search(kind, text, limit = LIMIT) {
      const query = normalize(String(text).replace(/^#/, ''));
      const { all } = list(kind);
      if (!query) return all.slice(0, limit);
      const words = query.split(/\s+/);
      const path = words.join('_');
      const ranks = [[], [], [], [], []];
      for (const e of all) {
        if (!words.every(w => e.nid.includes(w) || e.nen.includes(w) || e.npt.includes(w))) continue;
        let rank = 4;
        if (e.nid === query || e.npath === path || e.nen === query || e.npt === query) rank = 0;
        else if (e.npath.startsWith(path) || e.nid.startsWith(path)) rank = 1;
        else if (e.nen.startsWith(query) || e.npt.startsWith(query)) rank = 2;
        else if (e.npath.includes(`_${path}`) || e.npath.includes(`/${path}`) || e.nen.includes(` ${query}`) || e.npt.includes(` ${query}`)) rank = 3;
        if (ranks[rank].length < limit) ranks[rank].push(e);
      }
      return ranks.flat().slice(0, limit);
    }

    /** Edits needed to turn one text into the other, or `max` + 1 once it is certain to take more. */
    function distance(a, b, max) {
      let row = Array.from({ length: b.length + 1 }, (_, i) => i);
      for (let i = 1; i <= a.length; i++) {
        const next = [i];
        for (let j = 1; j <= b.length; j++) {
          next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        }
        if (Math.min(...next) > max) return max + 1;
        row = next;
      }
      return row[b.length];
    }

    /** The ID of the same mod that looks like a typo of this one, or ''. */
    function nearest(kind, id) {
      const at = id.indexOf(':') + 1;
      const path = id.slice(at);
      let limit = path.length < 5 ? 1 : 2;
      let best = '';
      for (const e of list(kind).all) {
        if (Math.abs(e.npath.length - path.length) > limit || !e.id.startsWith(id.slice(0, at))) continue;
        const d = distance(path, e.npath, limit);
        if (d <= limit) { best = e.id; limit = d - 1; }
        if (limit < 1) break;
      }
      return best;
    }

    return {
      search,
      nearest,
      get: (kind, id) => list(kind).byId.get(id) || null,
      /** Whether anything of this kind is known for a mod; if not, a missing ID means nothing. */
      covers: (kind, ns) => list(kind).spaces.has(ns),
      setSources(next) { sources = next.filter(Boolean); lists = new Map(); }
    };
  }

  /* ---------------------------------------------------------------- */
  /* Field helpers                                                    */
  /* ---------------------------------------------------------------- */
  const FIELD = 'input[data-ids]';
  const TAG_OF = { item: 'itemTag', fluid: 'fluidTag', chemical: 'chemicalTag' };
  let index = null;
  let iconUrl = async () => '';

  function describe(input) {
    const [kind, extra] = input.dataset.ids.split('|');
    const label = TAG_OF[kind] && Array.from(input.parentElement.children).find(el => el.matches('label.check'));
    const box = label ? label.querySelector('input') : null;
    // A hidden checkbox means the field takes no tag right now (Replace, in output mode).
    const check = box && !label.hidden ? box : null;
    return { kind, box, check, tags: Boolean(TAG_OF[kind] && (check || extra === 'tag')), list: input.dataset.v === 'idList' };
  }

  /** In comma separated fields only the part around the caret is completed. */
  function segment(input, isList) {
    if (!isList) return { start: 0, end: input.value.length, text: input.value.trim() };
    const caret = input.selectionStart ?? input.value.length;
    const start = input.value.lastIndexOf(',', caret - 1) + 1;
    const comma = input.value.indexOf(',', caret);
    const end = comma < 0 ? input.value.length : comma;
    return { start, end, text: input.value.slice(start, end).trim() };
  }

  function suggestionsFor(input) {
    const field = describe(input);
    const { text } = segment(input, field.list);
    const tagKind = TAG_OF[field.kind];
    if (field.tags && (text.startsWith('#') || field.check?.checked)) return index.search(tagKind, text);
    if (text.startsWith('#')) return field.kind.endsWith('Tag') ? index.search(field.kind, text) : [];
    if (!field.tags) return index.search(field.kind, text);
    const tags = index.search(tagKind, text, TAG_ROOM);
    return [...index.search(field.kind, text, LIMIT - tags.length), ...tags];
  }

  /* ---------------------------------------------------------------- */
  /* Dropdown                                                         */
  /* ---------------------------------------------------------------- */
  let box = null, input = null, options = [], active = -1, observer = null, filling = false;

  const isOpen = () => Boolean(input);

  function ensureBox() {
    if (box) return;
    box = document.createElement('div');
    box.id = 'id-suggest';
    box.className = 'id-suggest';
    box.setAttribute('role', 'listbox');
    box.hidden = true;
    document.body.appendChild(box);
    // Keeps the focus (and the phone keyboard) in the field while a suggestion is tapped or scrolled.
    box.addEventListener('mousedown', e => e.preventDefault());
    box.addEventListener('click', (e) => {
      const row = e.target.closest('.id-opt');
      if (row) choose(options[Number(row.dataset.i)]);
    });
    if (typeof IntersectionObserver === 'function') {
      observer = new IntersectionObserver((rows) => {
        rows.filter(r => r.isIntersecting).forEach(r => { observer.unobserve(r.target); paintRowIcon(r.target); });
      }, { root: box, rootMargin: '80px' });
    }
  }

  function paintRowIcon(row) {
    const slot = row.querySelector('.id-icon');
    const option = options[Number(row.dataset.i)];
    if (!slot || !option) return;
    iconUrl(iconKind(option.kind), option.id).then((url) => {
      if (url) { slot.style.backgroundImage = `url(${url})`; slot.classList.remove('id-icon-none'); }
    });
  }

  const iconKind = kind => (kind === 'block' ? 'item' : kind);

  function open(target) {
    ensureBox();
    options = suggestionsFor(target);
    if (!options.length) { close(); return; }
    if (input !== target) close();
    input = target;
    active = -1;
    box.setAttribute('aria-label', t('ids.list'));
    box.innerHTML = options.map((o, i) => {
      const isTag = o.kind.endsWith('Tag');
      const name = (lang === 'pt' ? o.pt || o.en : o.en || o.pt);
      const id = escAttr(isTag ? `#${o.id}` : o.id);
      return `
        <div class="id-opt" role="option" id="id-opt-${i}" data-i="${i}" aria-selected="false">
          ${o.kind === 'recipe' ? '' : `<span class="id-icon ${isTag ? 'id-icon-tag' : 'id-icon-none'}" aria-hidden="true">${isTag ? '#' : ''}</span>`}
          <span class="id-opt-text">${name ? `<span class="id-opt-name">${escAttr(name)}</span>` : ''}<code class="id-opt-id">${id}</code></span>
        </div>`;
    }).join('');
    box.hidden = false;
    box.scrollTop = 0;
    input.setAttribute('aria-expanded', 'true');
    input.setAttribute('aria-controls', box.id);
    place();
    observer?.disconnect();
    box.querySelectorAll('.id-opt').forEach((row) => {
      if (!row.querySelector('.id-icon-none')) return;
      if (observer) observer.observe(row); else paintRowIcon(row);
    });
  }

  function place() {
    if (!input) return;
    const r = input.getBoundingClientRect();
    const view = window.visualViewport;
    const top = view ? view.offsetTop : 0;
    const height = view ? view.height : window.innerHeight;
    const width = Math.min(Math.max(r.width, 340), document.documentElement.clientWidth - 16);
    const below = top + height - r.bottom - 12, above = r.top - top - 12;
    const up = below < 180 && above > below;
    box.style.width = `${width}px`;
    box.style.maxHeight = `${Math.max(120, Math.min(320, up ? above : below))}px`;
    box.style.left = `${window.scrollX + Math.max(8, Math.min(r.left, document.documentElement.clientWidth - width - 8))}px`;
    box.style.top = `${window.scrollY + (up ? r.top - box.offsetHeight - 4 : r.bottom + 4)}px`;
  }

  function close() {
    if (!input) return;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    const closed = input;
    input = null;
    options = [];
    box.hidden = true;
    RecipeForm.resume(closed);
  }

  function move(step) {
    const rows = box.querySelectorAll('.id-opt');
    rows[active]?.setAttribute('aria-selected', 'false');
    active = (active + step + (active < 0 && step < 0 ? 1 : 0) + rows.length) % rows.length;
    rows[active].setAttribute('aria-selected', 'true');
    rows[active].scrollIntoView({ block: 'nearest' });
    input.setAttribute('aria-activedescendant', rows[active].id);
  }

  function choose(option) {
    if (!option || !input) return;
    const target = input;
    const field = describe(target);
    const isTag = option.kind.endsWith('Tag');
    const inline = isTag && field.tags && !field.check;
    const { start, end } = segment(target, field.list);
    const text = `${start > 0 ? ' ' : ''}${inline ? '#' : ''}${option.id}`;
    close();
    if (field.box && field.box.checked !== isTag) {
      field.box.checked = isTag;
      field.box.dispatchEvent(new Event('change', { bubbles: true }));
    }
    target.value = target.value.slice(0, start) + text + target.value.slice(end);
    target.setSelectionRange(start + text.length, start + text.length);
    // Same event as typing: autosaves the draft and clears the error state.
    filling = true;
    target.dispatchEvent(new Event('input', { bubbles: true }));
    filling = false;
  }

  function onKeydown(e) {
    if (e.isComposing || !e.target.matches?.(FIELD)) return;
    const arrow = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!isOpen()) {
      if (arrow === 1 && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); open(e.target); }
      return;
    }
    if (arrow) { e.preventDefault(); move(arrow); return; }
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (e.key === 'Enter' && !e.ctrlKey && !e.metaKey && active >= 0) { e.preventDefault(); choose(options[active]); return; }
    if (e.key === 'Enter' || e.key === 'Tab') close();
  }

  /* ---------------------------------------------------------------- */
  /* Icons in filled fields and grid slots                            */
  /* ---------------------------------------------------------------- */
  function idIn(el) {
    const field = describe(el);
    const id = el.value.trim();
    if (!id || field.list || field.kind === 'recipe' || field.kind.endsWith('Tag') || field.check?.checked || id.startsWith('#')) return null;
    return { kind: iconKind(field.kind), id, known: Boolean(index.get(field.kind, id)) };
  }

  function paint(el, wanted, cls, usePlaceholder) {
    const key = wanted ? `${wanted.kind}|${wanted.id}` : '';
    if (el.dataset.iconKey !== key) { el.dataset.iconKey = key; if (!key) clear(el, cls); }
    if (!key) return;
    iconUrl(wanted.kind, wanted.id).then((url) => {
      if (el.dataset.iconKey !== key) return;
      if (!url && !(usePlaceholder && wanted.known)) { clear(el, cls); return; }
      el.style.backgroundImage = url ? `url(${url})` : '';
      el.classList.add(cls);
      el.classList.toggle('id-icon-none', !url);
    });
  }

  function clear(el, cls) {
    el.style.backgroundImage = '';
    el.classList.remove(cls, 'id-icon-none');
  }

  let queued = false;
  /** Values also change from code (examples, drafts, history), so everything is re-read each time. */
  function refresh() {
    if (queued || !index) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      if (input && !document.contains(input)) close();
      const root = document.querySelector('#screen-root');
      root.querySelectorAll(FIELD).forEach(el => paint(el, idIn(el), 'has-id-icon', true));
      root.querySelectorAll('.grid-cell').forEach((cell) => {
        const source = slotKeyInput(cell);
        paint(cell, source ? idIn(source) : null, 'has-slot-icon', false);
      });
    });
  }

  function init(options_) {
    index = options_.index;
    iconUrl = options_.iconUrl;
    document.addEventListener('focusin', (e) => {
      if (!e.target.matches?.(FIELD)) return;
      e.target.setAttribute('role', 'combobox');
      e.target.setAttribute('aria-autocomplete', 'list');
      e.target.setAttribute('aria-expanded', String(input === e.target));
    });
    document.addEventListener('focusout', (e) => { if (e.target === input) close(); });
    document.addEventListener('input', (e) => {
      if (filling) return;
      if (!e.target.matches?.(FIELD)) { if (e.target === input) close(); return; }
      if (segment(e.target, describe(e.target).list).text) open(e.target); else close();
    });
    document.addEventListener('keydown', onKeydown, true);
    window.addEventListener('resize', place);
    window.visualViewport?.addEventListener('resize', place);
    ['input', 'change', 'click', 'contextmenu'].forEach(type => document.addEventListener(type, (e) => {
      if (e.target.closest?.('#screen-root')) refresh();
    }));
    refresh();
  }

  return { createIndex, init, refresh, close, describe, isOpenFor: el => input === el };
})();

if (typeof module !== 'undefined') module.exports = IdSuggest;
