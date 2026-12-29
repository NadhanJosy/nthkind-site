import * as store from '../store.js';
import { today } from '../model.js';
import { h, readNum, toast } from '../ui.js';
import { parsePutIn } from '../parse.js';
import { go } from '../app.js';

const draftKey = 'first-frost-draft';
const session = (fn) => { try { return fn(sessionStorage); } catch { return null; } };

export function mount(root, { embedded = false, text } = {}) {
  if (!embedded) document.title = 'Put in, First Frost';
  const now = today();
  const name = h('textarea', {
    rows: 3, required: true, name: 'food', 'aria-label': 'Food',
    placeholder: '2 bags of peas\nMince, March\n4 portions chilli',
    value: text ?? session((s) => s.getItem(draftKey)) ?? '',
    oninput: () => session((s) => s.setItem(draftKey, name.value)),
    onkeydown: (e) => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); form.requestSubmit(); } },
  });
  const quantity = h('input', { type: 'text', name: 'amount', inputmode: 'decimal', value: '1', required: true });
  const unit = h('select', { name: 'unit', value: 'pack' }, store.UNITS.map((u) => h('option', { value: u }, u || 'Loose pieces')));
  const day = h('input', { type: 'date', name: 'on', value: now, max: now, required: true });
  const month = h('input', { type: 'month', name: 'month', value: now.slice(0, 7), max: now.slice(0, 7), 'aria-label': 'When it went in', required: true, hidden: true, disabled: true });
  const rough = h('input', { type: 'checkbox', onchange: () => {
    day.hidden = day.disabled = rough.checked;
    month.hidden = month.disabled = !rough.checked;
  } });
  const error = h('p', { class: 'late', role: 'alert', hidden: true });
  const field = (label, ...inputs) => h('label', { class: 'entry-field' }, h('span', null, label), inputs);
  const form = h('form', { class: 'entry-form', onsubmit: (e) => {
    e.preventDefault();
    const lines = parsePutIn(name.value, now);
    const n = readNum(quantity.value);
    error.hidden = false;
    if (!Number.isSafeInteger(n * 4) || n <= 0) { error.textContent = 'Enter an amount above zero, such as 2 or ½.'; quantity.focus(); return; }
    const invalid = lines.find((item) => !item.ok);
    if (invalid || !lines.length) {
      error.textContent = invalid ? `Check this food and date: “${invalid.raw}”.` : 'Write the name of a food to put in.';
      name.focus();
      return;
    }
    const ids = store.putIn(lines.map((item) => ({
      ...item,
      n: /^\s*\d+(?:\.\d+)?\s+/.test(item.raw) ? item.n : n,
      unit: /^\s*\d+(?:\.\d+)?\s+/.test(item.raw) ? item.unit : unit.value,
      on: item.on ?? (rough.checked ? month.value + '-01' : day.value),
      rough: item.on ? item.rough : rough.checked,
    })));
    if (!ids.length) return;
    session((s) => { s.removeItem(draftKey); s.setItem('first-frost-new', JSON.stringify(ids)); });
    go('#/');
    toast(`Put in ${ids.length} food${ids.length === 1 ? '' : 's'}.`, { undo: true });
  } },
  field('Food', name),
  h('div', { class: 'entry-details' }, field('Amount', quantity), field('Unit', unit), field('When it went in', day, month)),
  h('label', { class: 'month-check' }, rough, 'Only know the month'),
  error,
  h('div', { class: 'actions' }, h('button', { type: 'submit', class: 'button main' }, 'Put in')));

  const screen = h('section', { class: embedded ? 's-putin' : 'wrap plain s-putin' },
    !embedded && h('h1', null, 'Put in'), form);
  root.append(screen);
  if (embedded && matchMedia('(min-width: 760px)').matches && document.activeElement === document.body) name.focus({ preventScroll: true });
  return { update() {}, destroy() {} };
}
