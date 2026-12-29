import * as store from '../store.js';
import { amount, batchesOf, dayText, foodAmount } from '../model.js';
import { renderShelf } from '../shelf.js';
import { h, toast } from '../ui.js';

export function mount(root, { id } = {}) {
  const screen = h('div', { class: 'wrap plain s-food' });
  root.append(screen);
  function update() {
    const state = store.get();
    const food = state.foods.find((f) => f.id === id);
    const batches = batchesOf(state, id);
    const focused = screen.contains(document.activeElement) ? document.activeElement.dataset.batch : null;
    const controls = batches.map((b) => h('button', {
      type: 'button', class: 'button main', dataset: { batch: b.id },
      onclick: () => {
        if (store.take(b.id, 1, { usual: true }).took) toast(`Look for ${dayText(b.on, b.rough)}.`, { undo: true });
      },
    }, 'Take out'));
    document.title = food ? `${food.name}, First Frost` : 'Food, First Frost';
    const title = h('h1', { tabindex: '-1' }, food?.name ?? "That food isn't here any more.");
    screen.replaceChildren(h('a', { href: '#/', class: 'back' }, 'Freezer'), title,
      food && (batches.length ? h('p', null, foodAmount(batches)) : h('p', null, 'None left.')),
      batches.length ? renderShelf(food, batches, { size: 'large' }) : null,
      ...batches.map((b, i) => h('div', { class: 'actions' }, h('p', null, dayText(b.on, b.rough, true), ', ', amount(b.left, b.unit)), controls[i])),
      food && !batches.length && h('a', { href: `#/in?text=${encodeURIComponent(food.name)}` }, 'Put in more'));
    if (focused) (controls.find((b) => b.dataset.batch === focused) ?? controls[0] ?? title).focus();
  }
  update();
  return { update, destroy() {} };
}
