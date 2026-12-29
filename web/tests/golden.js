/**
 * Generates code on every screen under many small changes, so two versions of the site can be compared.
 * Used by golden.test.js (fast set, against golden.json) and compare.js (full set, against a git revision).
 */
'use strict';

const crypto = require('crypto');
const { createSandbox, helpers } = require('./harness.js');

const TEXT_VALUES = ['', 'bad value', '0', '-1', 'mod:thing', '3', '#c:tag'];
const hash = code => (code ? crypto.createHash('sha1').update(code).digest('hex').slice(0, 10) : '');

/** Returns { name: { code, toast, errors } }; code is '' when Generate was refused. */
function collect(web, { full = false, langs = ['pt', 'en'] } = {}) {
  const ctx = createSandbox({ web });
  const { app, $, $$ } = helpers(ctx);
  const controls = () => $('#screen-root').querySelectorAll('input, select');
  const out = {};
  const generate = (name) => {
    app('setOutput(""); $("#toast-msg").textContent = ""');
    $('.screen-root .btn-primary').click();
    out[name] = {
      code: $('#code-output-text').textContent,
      toast: $('#toast-msg').textContent,
      errors: controls().map((el, i) => (el.classList.contains('input-error') ? i : -1)).filter(i => i >= 0).join()
    };
  };
  const set = (el, value) => {
    if (typeof value === 'boolean') el.checked = value; else el.value = value;
    el.dispatchEvent(new ctx.Event('input'));
    el.dispatchEvent(new ctx.Event('change'));
  };
  const get = el => (el.type === 'checkbox' ? el.checked : el.value);

  for (const lang of langs) {
    $(`.lang-btn[data-lang="${lang}"]`).click();
    for (const screen of $$('.nav-item').map(b => b.dataset.screen)) {
      const p = `${lang} ${screen} `;
      const example = () => {
        app(`localStorage.clear(); renderScreen('${screen}', {})`);
        $('.actions .btn-secondary').click();
      };
      app(`renderScreen('${screen}', {})`);
      generate(`${p}blank`);
      example();
      generate(`${p}example`);
      const label = (el, i) => (el.id ? `#${el.id}` : `${i}.${el.className.replace(/^(input|select) (mono )?/, '').split(' ')[0]}`);
      const count = controls().length;
      for (let i = 0; i < count; i++) {
        const probe = controls()[i];
        const name = label(probe, i);
        const values = probe.tagName === 'SELECT' ? probe.querySelectorAll('option').map(o => o.getAttribute('value') ?? o.textContent)
          : probe.type === 'checkbox' ? [true, false]
            : full ? TEXT_VALUES : [''];
        for (const value of values) {
          if (full) example();
          const el = controls()[i];
          const before = get(el);
          if (!full && before === value) continue;
          set(el, value);
          generate(`${p}${name}=${value}`);
          if (!full) set(el, before);
        }
      }
      // What a reload does: the draft goes through JSON and back into a fresh form.
      example();
      app(`renderScreen('${screen}', ${app('JSON.stringify(captureFormState())')})`);
      generate(`${p}restored`);
    }
  }
  return out;
}

module.exports = { collect, hash };
