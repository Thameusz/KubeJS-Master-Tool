/**
 * Connects the open recipe form to TanStack Form: one FormApi per opened screen, one FieldApi per
 * field with a rule. The page stays the source of truth: generators keep reading it, and sync()
 * brings the form up to date after code changes values (examples, drafts, suggestions, rows).
 *
 * TanStack decides when a check runs (debounced while typing, at once on blur and Generate) and
 * holds its result; field-rules.js decides what is wrong; show() writes it next to the field.
 */
var RecipeForm = (() => {
  const { FormApi, FieldApi } = TanStackForm;
  const DEBOUNCE_MS = 400;

  let form = null;
  let unmountForm = () => {};
  let root = null;
  let seq = 0;
  /** element -> { field, stop } */
  const bound = new Map();
  /** Fields the user edited, or that Generate already complained about: only these may be told they are blank. */
  let edited = new WeakSet();

  /* Every check writes to the same slot, so the newest result always replaces the previous one. */
  const validationLogic = ({ validators, event, form: owner, runValidation }) => {
    if (!validators) return runValidation({ form: owner, validators: [] });
    const fn = event.type !== 'change' ? (event.async ? undefined : validators.now)
      : event.async ? validators.onDynamicAsync : validators.onDynamic;
    return runValidation({ form: owner, validators: [{ fn, cause: 'dynamic' }] });
  };

  function issueOf(el) {
    if (!el.isConnected) return undefined;
    const error = FieldRules.errorOf(el);
    if (error) return FieldRules.isBlank(el) && !el.validity?.badInput && !edited.has(el) ? undefined : { level: 'error', text: error };
    const warning = FieldRules.warningOf(el);
    return warning ? { level: 'warning', text: warning } : undefined;
  }

  const shown = field => field.state.meta.errorMap.onDynamic;
  const check = (field, cause) => field.validate(cause, { skipFormValidation: true });

  /* ---------------------------------------------------------------- */
  /* Messages                                                         */
  /* ---------------------------------------------------------------- */
  const childOf = (box, el) => { let node = el; while (node.parentElement !== box) node = node.parentElement; return node; };

  /** Outside any label (it would become part of the field's name) and never a direct child of a row list. */
  function place(message, el) {
    const row = el.closest('.field-row, .ing-row, .output-row, .key-row, .step-value-wrap');
    const after = row ? childOf(row, el) : el.closest('label.field') || childOf(el.closest('.field'), el);
    after.parentElement.insertBefore(message, after.nextElementSibling);
  }

  function show(el, issue) {
    const id = `issue-${bound.get(el)?.field.name}`;
    let message = el.isConnected ? document.getElementById(id) : null;
    el.classList.toggle('input-error', issue?.level === 'error');
    el.classList.toggle('input-warning', issue?.level === 'warning');
    if (issue?.level === 'error') el.setAttribute('aria-invalid', 'true'); else el.removeAttribute('aria-invalid');
    if (!issue) {
      message?.remove();
      el.removeAttribute('aria-describedby');
      return;
    }
    if (!message) {
      message = document.createElement('p');
      message.id = id;
      place(message, el);
      el.setAttribute('aria-describedby', id);
    }
    message.className = `field-issue field-issue-${issue.level}`;
    message.innerHTML = '<span class="field-issue-icon" aria-hidden="true"></span><span class="sr-only"></span><span></span>';
    const [icon, kind, text] = message.children;
    icon.textContent = issue.level === 'error' ? '✕' : '⚠';
    kind.textContent = `${t(`issue.${issue.level}`)} `;
    text.textContent = issue.text;
  }

  /* ---------------------------------------------------------------- */
  /* Fields                                                           */
  /* ---------------------------------------------------------------- */
  function bind(el) {
    const now = () => issueOf(el);
    // While suggestions are open the ID is still being chosen: a message may go away, but none appears or changes.
    const whileTyping = () => {
      const next = now();
      return next && window.IdSuggest?.isOpenFor(el) ? shown(field) : next;
    };
    const field = new FieldApi({
      form,
      // Never the position or the id: rows move, and a removed field must not hand its state to another.
      name: `f${++seq}`,
      validators: {
        now,
        // Every keystroke: updates or clears what is already on screen, never adds something new.
        onDynamic: () => (shown(field) ? whileTyping() : undefined),
        // After the pause.
        onDynamicAsync: whileTyping,
        onDynamicAsyncDebounceMs: DEBOUNCE_MS
      }
    });
    const unmount = field.mount();
    field.setMeta(meta => ({ ...meta, isTouched: true }));
    let last;
    const subscription = field.store.subscribe(() => {
      const issue = shown(field);
      if (issue === last || !bound.has(el)) return;
      last = issue;
      show(el, issue);
    });
    bound.set(el, {
      field,
      stop() {
        if (last && el.isConnected) show(el, undefined);
        subscription.unsubscribe();
        unmount();
        bound.delete(el);
      }
    });
  }

  /** Follows what code did to the page: rows added or removed, values and rules changed. */
  function sync() {
    if (!root) return;
    const live = new Set($$('input[data-v]', root));
    for (const [el, entry] of [...bound]) if (!live.has(el)) entry.stop();
    for (const el of live) {
      const isNew = !bound.has(el);
      if (isNew) bind(el);
      const { field } = bound.get(el);
      if (!isNew && field.state.value === el.value) continue;
      field.setValue(el.value, { dontValidate: true });
      if (FieldRules.isBlank(el)) edited.delete(el);
      if (!isNew || !FieldRules.isBlank(el)) check(field, 'blur');
    }
  }

  function start(nextRoot) {
    for (const entry of [...bound.values()]) entry.stop();
    unmountForm();
    root = nextRoot;
    edited = new WeakSet();
    form = new FormApi({ defaultValues: {}, validationLogic });
    unmountForm = form.mount();
    sync();
  }

  /** The user typed, or changed a select or checkbox. */
  function change(target, event) {
    if (!bound.has(target)) sync();
    const own = bound.get(target)?.field;
    if (own && event === 'change') { blur(target); return; }
    if (own) {
      edited.add(target);
      own.setValue(target.value, { dontValidate: true });
    }
    // Other fields may depend on this one: an amount on its ID, a kind on its select, a tag on its checkbox.
    for (const [el, { field }] of bound) if (el === target || !own || edited.has(el) || shown(field)) check(field, 'change');
  }

  function blur(target) {
    const entry = bound.get(target);
    if (entry) check(entry.field, 'blur');
  }

  /** Buttons inside the form: grid slots, add, remove, reorder. */
  function click() {
    sync();
    for (const { field } of [...bound.values()]) if (shown(field)) check(field, 'blur');
  }

  /** Checks everything against the page as it is now. Returns the first field with an error, or null. */
  function submit() {
    sync();
    let first = null;
    for (const el of $$('input[data-v]', root)) {
      edited.add(el);
      const { field } = bound.get(el);
      check(field, 'submit');
      if (!first && shown(field)?.level === 'error') first = { el, text: shown(field).text };
    }
    return first;
  }

  /** The loaded modpack changed, so warnings may appear or go away. */
  function recheck() {
    for (const [el, { field }] of [...bound]) if (!window.IdSuggest?.isOpenFor(el)) check(field, 'blur');
  }

  return {
    start, change, blur, click, submit, recheck,
    /** The suggestions of this field closed without a choice: check it after the usual pause. */
    resume: (el) => { if (bound.has(el)) check(bound.get(el).field, 'change'); },
    isEdited: el => edited.has(el),
    /** Puts back what isEdited said, for a form drawn again in another language. */
    markEdited: (el) => { edited.add(el); blur(el); }
  };
})();
