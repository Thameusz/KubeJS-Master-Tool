/**
 * What is wrong with a field: an error (missing or malformed, blocks Generate) or a warning
 * (an ID the loaded modpack does not have, never blocks anything).
 * Only reads the page, so Generate and the checks made while typing always agree.
 *
 * The generators in app.js keep their own checks. The tables below repeat which fields they refuse
 * blank, so the message can appear next to the field; validation.test.js fails if they disagree.
 */
var FieldRules = (() => {
  const ids = (prefix, names) => names.split(' ').map(name => `#${prefix}-${name}`).join();
  const REQUIRED = {
    shaped: '#sh-out',
    shapeless: '#sl-out',
    furnace: ids('fu', 'in out'),
    blasting: ids('bl', 'in out'),
    stonecutting: ids('st', 'in out'),
    smithing: ids('sm', 'out template base addition'),
    mechanicalCrafting: '#mc-out',
    mixer: '#mx-out',
    compacting: '#cp-out',
    crusher: '#cr-in',
    splashing: '#sp-in',
    haunting: '#ha-in',
    milling: '#ml-in',
    cutting: ids('ct', 'in out'),
    filling: ids('fl', 'out in fluid'),
    emptying: ids('em', 'in fluid mb'),
    sandpaper: ids('sd', 'in out'),
    itemApplication: ids('ia', 'in tool out'),
    deployer: ids('dp', 'in tool out'),
    pressing: ids('pr', 'in out'),
    sequenced: ids('sq', 'out trans in'),
    replace: ids('rp', 'find with'),
    mekEnriching: ids('mek-enriching', 'out input-in'),
    mekCrushing: ids('mek-crushing', 'out input-in'),
    mekSmelting: ids('mek-smelting', 'out input-in'),
    mekCombining: ids('mek-combining', 'out main-in extra-in'),
    mekCompressing: ids('mek-compressing', 'out input-in chemical chemical-amount'),
    mekPurifying: ids('mek-purifying', 'out input-in chemical chemical-amount'),
    mekInjecting: ids('mek-injecting', 'out input-in chemical chemical-amount'),
    mekInfuser: ids('mek-infuser', 'out input-in chemical chemical-amount'),
    mekSawing: '#mek-sawing-input-in',
    mekChemicalInfusing: ids('mek-chemical-infusing', 'out left-in right-in'),
    mekOxidizing: ids('mek-oxidizing', 'input-in out'),
    mekDissolution: ids('mek-dissolution', 'input-in chemical-in out'),
    mekWashing: ids('mek-washing', 'fluid-in chemical-in out'),
    mekCrystallizing: ids('mek-crystallizing', 'chemical-in out'),
    mekReaction: ids('mek-reaction', 'item-in fluid-in chemical-in duration'),
    mekRotary: ids('mek-rotary', 'fluid-in-in chemical-out-out chemical-in-in fluid-out-out'),
    mekSeparating: ids('mek-separating', 'fluid-in left-out right-out'),
    mekCentrifuging: ids('mek-centrifuging', 'chemical-in chemical-amount out amount'),
    mekEvaporating: ids('mek-evaporating', 'fluid-in fluid-amount out amount'),
    aeCharger: ids('ae-charger', 'in out'),
    aeInscriber: ids('ae-inscriber', 'middle out'),
    aeTransform: ids('ae-transform', 'fluid out'),
    aeEntropy: ids('ae-entropy', 'in out'),
    aeMatterCannon: ids('ae-matter', 'ammo weight'),
    fwMelting: ids('fwm', 'id in fluid amount'),
    fwCasting: ids('fwc', 'id amount'),
    fwAlloy: ids('fwa', 'id out-fluid out-amount'),
    fwFuel: ids('fwf', 'id fluid amount duration'),
    fwEntityMelting: ids('fwe', 'id entities fluid amount'),
    fwCoreTransform: ids('fwct', 'id from to fluid amount'),
    fwModifier: ids('fwmd', 'id modifier max-level'),
    fwEmbossing: '#fwem-id',
    fwWorktable: ids('fwwt', 'id in')
  };

  /* At least `min` of these fields (1 when omitted) must be filled. */
  const SOME = {
    shaped: { of: '#sl-list .sl-val', msg: 'common.errIngredients' },
    shapeless: { of: '#sl-list .sl-val', msg: 'common.errIngredients' },
    mixer: { of: '#mx-list .mx-val', msg: 'mixer.errIng' },
    compacting: { of: '#cp-list .cp-val', msg: 'common.errIngredients' },
    crusher: { of: '#cr-primary-list .cr-item', msg: 'crusher.errPrimary' },
    splashing: { of: '.out-item', msg: 'common.errOneOutput' },
    haunting: { of: '.out-item', msg: 'common.errOneOutput' },
    milling: { of: '.out-item', msg: 'common.errOneOutput' },
    remove: { of: ids('rm', 'id output input type mod'), msg: 'remove.err' },
    mekSawing: { of: ids('mek-sawing', 'out secondary-out'), msg: 'mek.errOneOutput' },
    mekReaction: { of: ids('mek-reaction', 'item-out-out chemical-out-out'), msg: 'mek.errOneReactionOutput' },
    aeTransform: { of: '.ae-tr-val', msg: 'common.errIngredients' },
    fwCasting: { of: ids('fwc', 'result tags'), msg: 'fw.casting.errResult' },
    fwAlloy: { of: '.fw-in-fluid', min: 2, msg: 'fw.alloy.errInputs' },
    fwModifier: { of: '.fw-re-ing', msg: 'fw.modifier.errReagents' },
    fwEmbossing: { of: '.fw-em-ing', msg: 'fw.embossing.errReagents' }
  };

  const root = () => $('#screen-root');
  const isBlank = el => !el.value.trim();

  /* data-needs points to the ID an amount belongs to: once that ID is filled, the amount cannot stay blank. */
  function neededBy(el) {
    if (!el.dataset.needs) return false;
    const other = $(el.dataset.needs, el.closest('[data-row-id]') || root());
    return Boolean(other && !isBlank(other));
  }

  function blankError(el) {
    if (neededBy(el)) {
      const kind = el.dataset.v;
      return t(kind === 'qty' || kind === 'amount' ? 'validation.amountNeeded' : kind === 'chance' ? 'validation.chance' : 'validation.required');
    }
    if (REQUIRED[currentScreen] && el.matches(REQUIRED[currentScreen])) return t('validation.required');
    const some = SOME[currentScreen];
    if (some && el.matches(some.of)) {
      const fields = $$(some.of, root()).filter(f => !f.closest('[hidden]'));
      const blank = fields.filter(isBlank);
      const missing = (some.min || 1) - (fields.length - blank.length);
      if (blank.indexOf(el) < missing) return t(some.msg);
    }
    // Crafting grids: a key drawn in the grid needs its item.
    const key = el.closest('.key-row');
    if (key && $$('.grid-cell', root()).some(cell => slotKeyInput(cell) === el)) {
      return t('shaped.errKeys', { keys: key.querySelector('.key-badge').textContent.trim() });
    }
    return '';
  }

  function errorOf(el) {
    const kind = el.dataset.v;
    if (!kind || el.closest('[hidden]')) return '';
    // Browsers report "" for text typed in a number field.
    if (el.validity?.badInput) return t(VALIDATION_MSG[kind]);
    if (isBlank(el)) return blankError(el);
    return VALIDATORS[kind] && !VALIDATORS[kind](el) ? t(VALIDATION_MSG[kind]) : '';
  }

  /* ---------------------------------------------------------------- */
  /* Warnings                                                         */
  /* ---------------------------------------------------------------- */
  const CHECKED_KINDS = ['item', 'block', 'fluid', 'chemical'];
  /* Real IDs no file lists: NeoForge adds milk when a mod asks for it, and the index leaves flowing fluids and wall banners out. */
  const isUnlisted = (kind, id) => (kind === 'fluid' && (id === 'minecraft:milk' || /[:/]flowing_|_flowing$/.test(id)))
    || (kind === 'block' && id.endsWith('_wall_banner'));

  /**
   * Stays silent whenever the index cannot really tell: tags, IDs from KubeJS scripts, mods outside
   * the loaded pack, kinds the pack's files say nothing about for that mod, and projects made with
   * another modpack.
   */
  function warningOf(el) {
    const known = window.PackPanel?.known();
    if (!known || !el.dataset.ids || isBlank(el) || el.closest('[hidden]')) return '';
    const { kind, check, list } = IdSuggest.describe(el);
    const id = el.value.trim();
    if (list || check?.checked || id.startsWith('#') || !CHECKED_KINDS.includes(kind)) return '';
    const { index, label } = known;
    // Made with another modpack: its IDs say nothing about the loaded one.
    if (Projects.packDiffers(label)) return '';
    const ns = id.slice(0, id.indexOf(':'));
    if (ns === 'kubejs' || index.get(kind, id) || isUnlisted(kind, id)) return '';

    const found = CHECKED_KINDS.find(other => other !== kind && index.get(other, id));
    if (found === 'block' && kind === 'item') return t('warn.noItem', { id });
    if (!index.covers(kind, ns)) return '';
    if (found) return t('warn.kind', { id, found: t(`warn.a.${found}`), wanted: t(`warn.a.${kind}`) });
    const near = index.nearest(kind, id);
    const text = label === null ? t('warn.vanilla', { id, v: VANILLA_DATA.version }) : t('warn.pack', { id });
    return near ? `${text} ${t('warn.near', { id: near })}` : text;
  }

  return { errorOf, warningOf, isBlank };
})();
