import * as store from './store.js';
import { dayText, foodsIn, foodAmount } from './model.js';
import { h } from './ui.js';

export function printDoorList() {
  const print = document.getElementById('print');
  print.replaceChildren(h('h1', null, 'Freezer list'),
    h('ul', null, foodsIn(store.get(), 'name').map(({ food, batches }) => h('li', null,
      `${food.name}, ${foodAmount(batches)}`,
      h('ul', null, batches.map((batch) => h('li', null, dayText(batch.on, batch.rough, true), ' ',
        Math.ceil(batch.left) > 12 ? `${Math.ceil(batch.left)}, cross out as you go` : '□ '.repeat(Math.ceil(batch.left)))))))));
  window.print();
  print.replaceChildren();
}
