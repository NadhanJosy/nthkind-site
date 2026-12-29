import * as store from './store.js';
import { judge, normal } from './check.js';
import { foldOf, missLine, wrongs } from './model.js';
import { dialog, h, say, setPicker, toast } from './ui.js';
import { cardFields, marks, setFold } from './cardview.js';

const SIDES = ['word', 'meaning'];
const button = (label, onclick, kind = '', action) => h('button', {
  type: 'button', class: `btn ${kind}`, dataset: { do: action }, onclick,
}, label);

// Deletes cards and returns a way to put them back, also into the places they had in an unfinished round.
export function removeWithUndo(ids) {
  const before = store.round(), removed = store.removeCards(ids), after = store.round();
  const undo = () => store.batchChanges(() => {
    store.putCards(removed.filter(card => !store.card(card.id)));
    const now = store.round();
    if (!before || now?.started !== before.started) return; // no round then, or another one since
    if (now.at === after.at && JSON.stringify(now.queue) === JSON.stringify(after.queue)) return store.saveRound(before);
    // The round went on meanwhile, so what was still to come is asked at its end.
    const gone = new Set(removed.map(card => card.id));
    const missed = before.queue.slice(before.at).filter(entry => gone.has(entry.card));
    if (!now.queue.some(entry => gone.has(entry.card))) store.saveRound({ ...now, queue: [...now.queue, ...missed] });
  });
  return { removed, undo };
}

// The sides a wrong answer was meant for, where adding it would really make it right.
function acceptable(card, said) {
  return SIDES.filter(side => {
    const show = side === 'word' ? 'meaning' : 'word';
    return card.tries.some(x => x.show === show && x.got === 'missed' && normal(x.said) === normal(said)) &&
      judge({ ...card, [side]: `${card[side]} / ${said.trim()}` }, show, said).got === 'right';
  });
}

export function openCard(id) {
  let saved = store.card(id);
  if (!saved) return;
  let set = saved.set, deleted = false, timer;
  const fields = cardFields(saved, { size: 'l', onSubmit: () => box.close(), onInput: preview });
  const picker = setPicker(set, value => { set = value; });
  const editor = h('div', { class: 'sheet-card' }, fields.el, picker,
    h('div', { class: 'sheet-buttons' },
      button('Save changes', () => fields.submit(), 'primary', 'save'),
      button('Delete card', remove, 'quiet', 'delete')));
  const history = h('div', { class: 'sheet-history' });
  const box = dialog('Card', h('div', { class: 'sheet' }, editor, history), { wide: true, onClose: save });
  box.el.classList.add('sheet-dialog');
  drawHistory(saved);
  fields.focus('word');

  function patch() {
    const draft = { ...fields.value(), set };
    return Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.normalize('NFC')])
      .filter(([key, value]) => saved[key] !== value));
  }

  function save() {
    clearTimeout(timer);
    if (deleted || !fields.valid()) return;
    const changed = patch();
    if (Object.keys(changed).length && store.saveCard(id, changed)) say('Saved changes.');
  }

  function preview() {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const current = store.card(id);
      if (!current || !fields.valid()) return setFold(fields.el, foldOf(current ?? saved));
      const next = { ...current, ...patch() };
      if (SIDES.every(side => next[side] === current[side])) return setFold(fields.el, foldOf(current));
      const judged = new Map();
      const tries = current.tries.map(attempt => {
        if (attempt.got === 'right' || !attempt.said) return attempt;
        const key = JSON.stringify([attempt.show, attempt.said]);
        if (!judged.has(key)) {
          const result = judge(next, attempt.show, attempt.said);
          const right = result.got === 'right' &&
            (!result.why || judge(next, attempt.show, attempt.said, store.cards()).got === 'right');
          judged.set(key, right);
        }
        return judged.get(key) ? { ...attempt, got: 'right', with: null } : attempt;
      });
      setFold(fields.el, foldOf({ ...next, tries }));
    }, 120);
  }

  function accept(wrong, position) {
    const current = store.card(id);
    if (!current) return;
    const sides = acceptable(current, wrong.said);
    if (!sides.length) return drawHistory(current);
    const draft = fields.value();
    const additions = Object.fromEntries(sides.map(side => [side, `${current[side]} / ${wrong.said.trim()}`]));
    const updated = store.saveCard(id, additions);
    for (const side of sides) {
      const input = fields.el.querySelector(`[name="${side}"]`);
      if (draft[side].normalize('NFC') === saved[side]) {
        input.value = updated[side];
      } else if (draft[side] && judge(draft, side === 'word' ? 'meaning' : 'word', wrong.said).got !== 'right') {
        input.value = `${draft[side]} / ${wrong.said.trim()}`;
      }
      saved = { ...saved, [side]: updated[side] };
      input.dispatchEvent(new Event('input', { bubbles: true }));
    }
    setFold(fields.el, foldOf(updated));
    drawHistory(updated);
    const actions = history.querySelectorAll('[data-do=accept]');
    (actions[Math.min(position, actions.length - 1)] ?? history.querySelector('.sheet-line')).focus({ preventScroll: true });
    say(`Accepted “${wrong.said}”. ${missLine(updated)}.`);
  }

  function drawHistory(card) {
    const written = wrongs(card);
    const underside = written.length ? h('section', { class: 'sheet-under', 'aria-labelledby': 'sheet-written' },
      h('h3', { id: 'sheet-written' }, 'What you wrote instead'),
      h('ul', { class: 'sheet-wrongs' }, written.map((wrong, i) => {
        const other = wrong.with && store.card(wrong.with);
        const acceptButton = acceptable(card, wrong.said).length
          ? button('Accept this too', () => accept(wrong, i), 'quiet', 'accept')
          : h('p', { class: 'sheet-cannot' }, normal(wrong.said) ? 'This cannot be added as an answer.' : 'Only punctuation, so there is nothing to accept.');
        if (acceptButton.localName === 'button') acceptButton.setAttribute('aria-description', wrong.said);
        return h('li', { class: 'sheet-wrong' },
          h('div', { class: 'sheet-row' }, h('span', { class: 'hand', dir: 'auto' }, wrong.said),
            h('span', { class: 'sheet-count' }, wrong.count === 1 ? 'once' : `${wrong.count} times`)),
          other && button(h('span', null, 'That is your card ', h('bdi', null, other.word)), () => {
            box.close();
            openCard(other.id);
          }, 'quiet'),
          acceptButton);
      }))) : null;
    history.replaceChildren(...[underside,
      h('div', { class: 'sheet-record' },
        h('p', { class: 'sheet-line', tabindex: '-1' }, missLine(card)),
        card.tries.length > 0 && marks(card))].filter(Boolean));
  }

  function remove() {
    deleted = true;
    const { removed, undo } = removeWithUndo([id]);
    box.close();
    if (removed.length) toast(`Deleted ${removed[0].word}.`, { action: 'Undo', onAction: undo });
  }
}
