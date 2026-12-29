// A line of blocks: one per pack, oldest at the left.
import { amount, dayText, frostLevel, num } from './model.js';
import { h } from './ui.js';
import { paint } from './frost.js';

const phone = matchMedia('(max-width: 759.98px)');
export const isNarrow = () => phone.matches;
export const onNarrow = (fn) => { phone.addEventListener('change', fn); return () => phone.removeEventListener('change', fn); };

function variant(id, i) {
  let x = 7 + i * 13;
  for (const c of id) x = (x * 31 + c.charCodeAt(0)) >>> 0;
  return (x ^ (x >>> 7)) & 3;
}

export function renderShelf(food, batches, { size = 'row', captions = true, limit = isNarrow() ? 4 : 6 } = {}) {
  const shown = batches.slice(0, limit);
  const total = shown.reduce((n, b) => n + Math.ceil(b.left), 0);
  const el = h('div', { class: 'shelf', dataset: { size } }, shown.map((b) => {
    const n = Math.ceil(b.left);
    const stack = n > 12 || (total > 16 && n > 3);
    const part = b.left % 1;
    const day = dayText(b.on, b.rough);
    const pack = (i) => h('i', {
      class: 'pack', 'aria-hidden': 'true', style: { '--fill': !stack && part && i === 0 ? part : 1 },
      dataset: { kind: food.kind, frost: frostLevel(b.on), variant: variant(b.id, i), stack: stack ? '' : null },
    });
    return h('div', { class: 'group', role: 'img', 'aria-label': `${amount(b.left, b.unit)}, ${day}`, dataset: { batch: b.id }, style: { '--n': stack ? 1 : n } },
      Array.from({ length: stack ? 1 : n }, (_, i) => pack(i)),
      captions && h('span', { class: 'caption' }, stack ? `${num(b.left)}, ${day}` : day));
  }));
  const more = batches.length - shown.length;
  if (more > 0) {
    el.classList.add('has-more');
    el.append(h('span', { class: 'more' }, `+${more} more date${more === 1 ? '' : 's'}`));
  }
  paint(el);
  return el;
}
