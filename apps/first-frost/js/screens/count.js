import * as store from '../store.js';
import { foodsIn, foodAmount } from '../model.js';
import { h } from '../ui.js';

export function mount(root) {
  document.title = 'Count, First Frost';
  const screen = h('div', { class: 'wrap plain s-count' }, h('h1', null, 'Count'));
  const contents = h('div', { class: 'plain' });
  screen.append(contents);
  root.append(screen);
  function update() {
    const foods = foodsIn(store.get());
    contents.replaceChildren(foods.length
      ? h('ul', null, foods.map(({ food, batches }) => h('li', null,
        h('a', { href: `#/food/${encodeURIComponent(food.id)}` }, food.name), ', ', foodAmount(batches))))
      : h('p', null, 'Nothing to count yet. ', h('a', { href: '#/in' }, 'Put in food')));
  }
  update();
  return { update, destroy() {} };
}
