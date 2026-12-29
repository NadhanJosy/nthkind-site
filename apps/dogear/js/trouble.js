// Which words do I keep getting wrong? The first line answers it, the rows show it.
import * as store from './store.js';
import { missLine, troubled, wrongs } from './model.js';
import { go, h } from './ui.js';
import { cardEl, marks } from './cardview.js';
import { startRound } from './practise.js';
import { openCard } from './sheet.js';

export function mount(view) {
  const button = (text, name, onclick) => h('button', { type: 'button', class: 'btn primary', dataset: { do: name }, onclick }, text);

  function row(card) {
    const worst = wrongs(card)[0];
    return h('li', { class: 'trouble-row' }, cardEl(card, { size: 's', onOpen: () => openCard(card.id) }), h('div', { class: 'trouble-facts' },
      h('p', null, missLine(card)), marks(card),
      worst && h('p', null, 'You wrote ', h('span', { class: 'hand', dir: 'auto' }, worst.said), worst.count > 1 && ` ${worst.count} times`)));
  }

  function draw() {
    const cards = store.cards(), hard = troubled(cards), n = hard.length;
    const page = (title, ...rest) => view.replaceChildren(h('div', { class: 'trouble' }, h('h1', null, title), rest));
    if (n) return page(`You keep missing ${n === 1 ? '1 word' : `${n} words`}.`,
      h('div', null, button(n === 1 ? 'Practise this one' : `Practise these ${n}`, 'practise', () => startRound({ kind: 'picked', ids: hard.map(x => x.id) }))),
      h('ol', { class: 'trouble-rows' }, hard.map(row)));
    if (cards.some(x => x.tries.length)) return page('Nothing keeps catching you out right now.', h('p', null, 'A word gathers here once its corner has folded twice.'));
    page('Nothing here yet.', h('p', { class: 'lead' }, 'Practise a round and the words you miss will gather here.'),
      h('div', null, cards.length ? button('Practise', 'practise', () => startRound({ kind: 'mix' })) : button('Write your first card', 'cards', () => go('/'))));
  }

  draw();
  return store.onChange(draw);
}
