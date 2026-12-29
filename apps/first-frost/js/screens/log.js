import * as store from '../store.js';
import { amountOf, batchesOf, today } from '../model.js';
import { download, h, sheet, toast } from '../ui.js';
import { printDoorList } from '../doorlist.js';

const WORDS = { in: 'Put in', out: 'Took out', bin: 'Threw away', count: 'Counted' };

export function mount(root) {
  document.title = 'Log, First Frost';
  const screen = h('div', { class: 'wrap plain s-log' });
  const ranOut = h('div', { class: 'plain' });
  const history = h('div', { class: 'plain' });
  let shown = 50;
  const restore = h('input', { type: 'file', hidden: true, accept: '.json,application/json', 'aria-label': 'First Frost copy',
    onchange: async () => {
      const file = restore.files[0];
      restore.value = '';
      if (!file) return;
      try {
        const copy = store.readCopy(await file.text());
        if (!screen.isConnected) return;
        const body = h('div', { class: 'plain' }, h('p', null, `This copy has ${copy.foods} foods and ${copy.packs} packs. It will replace the list in this browser.`),
          h('button', { type: 'button', class: 'button main', onclick: () => {
            dialog.close();
            store.replaceAll(copy.state);
            toast('Brought back your copy.', { undo: true });
          } }, 'Replace my list'));
        const dialog = sheet({ title: 'Bring back a copy', body });
      } catch (error) { toast(error.message); }
    } });
  const button = (text, onclick) => h('button', { type: 'button', class: 'button', onclick }, text);
  screen.append(h('h1', null, 'Log'), ranOut, h('h2', null, 'What happened'), history,
    h('h2', null, 'Paper and backup'), h('p', null, 'Your list is kept in this browser, on this device.'),
    h('div', { class: 'actions' },
      button('Print a list for the door', printDoorList),
      button('Save a copy', () => download(`first-frost-${today()}.json`, store.exportText())),
      button('Bring back a copy', () => restore.click()), restore));
  root.append(screen);
  function update() {
    const state = store.get();
    const recent = new Set(state.log.filter((l) => ['out', 'bin', 'count'].includes(l.type)
      && Date.now() - Date.parse(l.at) <= 60 * 864e5).map((l) => l.foodId));
    const empty = state.foods.filter((f) => recent.has(f.id) && !f.hideRanOut && !batchesOf(state, f.id).length);
    ranOut.hidden = !empty.length;
    ranOut.replaceChildren(h('h2', null, 'Ran out'),
      h('ul', null, empty.map((f) => h('li', null, f.name, ' ',
        h('a', { href: `#/in?text=${encodeURIComponent(f.name)}` }, 'Put in more')))));
    const names = new Map(state.foods.map((f) => [f.id, f.name]));
    const lines = state.log.slice(-shown).reverse();
    history.replaceChildren(lines.length
      ? h('ul', null, lines.map((l) => h('li', null,
        `${WORDS[l.type]} ${amountOf(l.n, l.unit, names.get(l.foodId))}`)))
      : h('p', null, 'Nothing yet. What you put in and take out will be written here.'));
    if (state.log.length > shown) history.append(button('Show older', () => {
      shown += 50;
      update();
      history.querySelector('button')?.focus();
    }));
  }
  update();
  return { update, destroy() {} };
}
