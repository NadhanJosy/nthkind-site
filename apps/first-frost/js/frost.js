import { dayText, frostLevel } from './model.js';
import { h } from './ui.js';

export function paint(root) {
  const packs = [...root.querySelectorAll('.pack')];
  if (root.matches('.pack')) packs.unshift(root);
  for (const pack of packs) {
    const haze = Number(pack.dataset.frost) * 11;
    pack.style.setProperty('--ice', `color-mix(in srgb, var(--frost) ${haze}%, var(--food-color))`);
  }
}

export function hero(food, batch) {
  const date = dayText(batch.on, batch.rough);
  const block = h('div', {
    class: 'pack hero-pack', 'aria-hidden': 'true',
    dataset: { kind: food.kind, frost: Math.max(4, frostLevel(batch.on)), variant: 0 },
    style: { height: '168px', display: 'grid', 'place-items': 'center', padding: '8px',
      color: '#10313B', 'text-align': 'center', 'font': '600 20px/1.1 var(--display)' },
  }, date);
  paint(block);
  return block;
}

export function takeMotion(shelfEl, packEl, commit) { commit(); }
export function settle(rootEl, batchIds) {}
