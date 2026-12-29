/** Every list the user can grow and shrink, and how a test fills one of its rows. */
'use strict';

const put = values => (row) => {
  for (const [sel, value] of Object.entries(values)) {
    const el = row.querySelector(sel);
    if (typeof value === 'boolean') el.checked = value; else el.value = value;
  }
};
const fan = put({ '.out-item': 'mod:extra', '.out-qty': '7', '.out-chance': '0.5' });
const card = put({ '.cr-item': 'mod:extra', '.cr-qty': '7', '.cr-chance': '0.5' });

const LISTS = [
  { screen: 'shaped', prefix: 'sh', list: '#sl-list', add: '#sl-add', del: '.sl-del', fill: put({ '.sl-val': 'mod:extra', '.sl-tag': true }), prepare: "$('#sh-type').value = 'shapeless'; $('#sh-type').dispatchEvent(new Event('change'))" },
  { screen: 'shapeless', prefix: 'sl', list: '#sl-list', add: '#sl-add', del: '.sl-del', fill: put({ '.sl-val': 'mod:extra', '.sl-tag': true }) },
  { screen: 'mixer', prefix: 'mx', list: '#mx-list', add: '#mx-add', del: '.mx-del', fill: put({ '.mx-val': 'mod:extra', '.mx-tag': true }) },
  { screen: 'compacting', prefix: 'cp', list: '#cp-list', add: '#cp-add', del: '.cp-del', fill: put({ '.cp-val': 'mod:extra', '.cp-tag': true }) },
  { screen: 'crusher', prefix: 'cr', list: '#cr-primary-list', add: '#cr-add-primary', del: '.cr-del', fill: card },
  { screen: 'crusher', prefix: 'cr', list: '#cr-secondary-list', add: '#cr-add-secondary', del: '.cr-del', fill: card, min: 0 },
  { screen: 'splashing', prefix: 'sp', list: '#sp-list', add: '#sp-add', del: '.out-del', fill: fan },
  { screen: 'haunting', prefix: 'ha', list: '#ha-list', add: '#ha-add', del: '.out-del', fill: fan },
  { screen: 'milling', prefix: 'ml', list: '#ml-list', add: '#ml-add', del: '.out-del', fill: fan },
  { screen: 'sequenced', prefix: 'sq', list: '#sq-steps', add: '#sq-add-step', del: '.sq-del', fill: put({ '.sq-val': 'mod:extra' }) },
  { screen: 'aeTransform', prefix: 'ae-transform', list: '#ae-transform-list', add: '#ae-transform-add', del: '.ae-tr-del', fill: put({ '.ae-tr-val': 'mod:extra', '.ae-tr-tag': true }) },
  { screen: 'fwAlloy', prefix: 'fwa', list: '#fwa-inputs', add: '#fwa-add', del: '.fw-row-del', fill: put({ '.fw-in-fluid': 'mod:extra', '.fw-in-amount': '9' }), needs: 2 },
  { screen: 'fwModifier', prefix: 'fwmd', list: '#fwmd-reagents', add: '#fwmd-add', del: '.fw-row-del', fill: put({ '.fw-re-ing': 'mod:extra', '.fw-re-units': '4', '.fw-re-tag': true }) },
  { screen: 'fwEmbossing', prefix: 'fwem', list: '#fwem-reagents', add: '#fwem-add', del: '.fw-row-del', fill: put({ '.fw-em-ing': 'mod:extra', '.fw-em-tag': true }) },
  { screen: 'fwWorktable', prefix: 'fwwt', list: '#fwwt-leftovers', add: '#fwwt-add', del: '.fw-row-del', fill: put({ '.fw-lo-item': 'mod:extra' }) }
];

module.exports = { LISTS };
