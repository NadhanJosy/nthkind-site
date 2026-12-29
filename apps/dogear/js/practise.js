// A round. Each answer is saved with the place in the round at once, so a reload never loses or repeats one.
import * as store from './store.js';
import { byTrouble, foldOf, planRound } from './model.js';
import { diff, judge, normal, tooLong } from './check.js';
import { go, h, say, toast } from './ui.js';
import { cardEl, cardFields, setFold } from './cardview.js';
import { openCard } from './sheet.js';

let restart = null; // set while the screen is open

export function startRound(spec) {
  const { queue } = planRound(spec, store.cards(), store.prefs());
  if (!queue.length) return toast(spec.kind === 'folded' ? 'No corners are folded right now.' : 'There are no cards here to practise yet.');
  const before = Object.fromEntries(queue.map(x => [x.card, foldOf(store.card(x.card))]));
  store.saveRound({ id: 'round', started: Date.now(), kind: spec.kind, queue, at: 0, before });
  if (restart) restart(); else go('/practise');
}

export function resumeRound() { go('/practise'); }

// The unfinished round without cards that were deleted since.
function currentRound() {
  const round = store.round();
  if (!round) return null;
  const alive = x => store.card(x.card);
  return { ...round, at: round.queue.slice(0, round.at).filter(alive).length, queue: round.queue.filter(alive) };
}

export function roundLeft() {
  const round = currentRound();
  return round ? round.queue.length - round.at : 0;
}

const MESSAGES = { letter: 'Almost. One letter is off.', 'small-word': 'Almost. Look at the small word at the start.', accent: 'Right. Mind the accent.' };

export function mount(view) {
  let round, entry, card, wanted, aloud, phase, line = '', result, done, repeat, from;
  const button = (text, name, onclick, kind = '') => h('button', { type: 'button', class: `btn ${kind}`, dataset: { do: name }, onclick }, text);

  function ask(message = '') {
    round = currentRound();
    if (!round?.queue.length) { if (round) store.saveRound(null); return go('/'); }
    if (round.at >= round.queue.length) return finish();
    entry = round.queue[round.at];
    card = store.card(entry.card);
    wanted = entry.show === 'word' ? 'meaning' : 'word';
    aloud = store.prefs().how === 'say' || tooLong(card, entry.show);
    phase = 'ask'; line = message; result = done = repeat = null;
    draw();
  }

  function answer(verdict, said = '') {
    from = foldOf(card);
    result = { ...verdict, said };
    store.batchChanges(() => {
      done = store.addTry(card.id, { show: entry.show, how: aloud ? 'say' : 'type', said, got: verdict.got, with: verdict.with ?? null, again: entry.again });
      if (verdict.got !== 'right' && round.kind !== 'pair' && round.queue.filter(x => x.card === card.id && x.again).length < 3) {
        repeat = { card: card.id, show: entry.show, again: true };
        round.queue.splice(Math.min(round.at + 4, round.queue.length), 0, repeat);
      }
      round.at++;
      store.saveRound(round);
    });
    phase = 'answered';
    draw();
  }

  function check() {
    const said = view.querySelector('input[name=answer]').value.trim();
    if (said && normal(said)) return answer(judge(card, entry.show, said, store.cards()), said);
    line = 'Write an answer, or choose “I don’t know”.';
    draw();
  }

  // The answer turned out to be right after all, so the card need not come back.
  function settle(text) {
    from = Number(view.querySelector('.practise-table > .card').dataset.fold);
    if (repeat) { round.queue = round.queue.filter(x => x !== repeat); repeat = null; store.saveRound(round); }
    result = { got: 'right', why: '', said: '', text };
    phase = 'answered';
    draw();
  }
  function countRight() {
    store.batchChanges(() => {
      store.amendTry(card.id, done.at, { got: 'right', with: null });
      settle('Counted as right.');
    });
  }
  function accept() {
    const { said } = result;
    store.batchChanges(() => {
      store.saveCard(card.id, { [wanted]: `${card[wanted]} / ${said}` });
      store.amendTry(card.id, done.at, { got: 'right', with: null });
      settle(`${said} is right from now on.`);
    });
  }

  function change(place = 'word') { phase = 'edit'; draw(place); }
  function closeEdit(text) { store.batchChanges(() => saveEdit(text)); }

  function saveEdit(text) {
    const next = text ? store.saveCard(card.id, text) : store.card(card.id);
    if (done) {
      if (result.got !== 'right' && next.tries.find(x => x.at === done.at)?.got === 'right') return settle('With this change, your answer is right.');
      from = foldOf(next); phase = 'answered';
      return draw();
    }
    round.queue.splice(round.at, 1);
    const later = round.at < round.queue.length;
    round.queue.splice(Math.min(round.at + 4, round.queue.length), 0, entry);
    store.saveRound(round);
    ask(later ? 'You saw the answer, so that card comes back a little later.' : 'You have just seen this one. Try it from memory.');
  }
  function remove() {
    const gone = store.removeCards([card.id]); // the change brings up the next card
    toast(`Deleted ${gone[0].word}.`, { action: 'Undo', onAction: () => store.putCards(gone) });
  }

  function sentence() {
    if (result.text) return result.text;
    const other = result.with && store.card(result.with);
    if (other) return ['You wrote ', h('b', { dir: 'auto' }, result.said), '. That is your card ', h('b', { dir: 'auto' }, other[entry.show]), '.'];
    if (result.why === 'same-meaning') return ['True, but this card wants ', h('b', { dir: 'auto' }, result.best), '.'];
    if (MESSAGES[result.why]) return MESSAGES[result.why];
    return result.got === 'right' ? 'Right' : repeat ? 'Missed. It comes back in a few cards.' : 'Missed.';
  }

  function written() { // what stands in the half that was blank
    const parts = result.said && (result.got !== 'right' || result.why) && diff(result.said, result.best);
    const only = kind => parts.filter(x => x.kind !== kind).map(x => x.kind === 'same' ? x.text : h('mark', null, x.text));
    return [result.said && result.got !== 'right' && h('div', { class: 'hand practise-said', dir: 'auto' }, parts ? only('lacking') : result.said),
      h('div', { class: 'card-text practise-answer', dir: 'auto' }, parts && normal(result.best) === normal(card[wanted]) ? only('extra') : card[wanted])];
  }

  function draw(place) {
    card = store.card(entry.card) ?? card;
    const total = round.queue.length, number = Math.min(total, done ? round.at : round.at + 1);
    const top = h('div', { class: 'practise-top' }, button('Stop', 'stop', () => go('/'), 'quiet'),
      h('div', { class: 'practise-ticks', 'aria-hidden': 'true' }, total <= 40 ? round.queue.map((_, i) => h('i', { class: i < number ? 'on' : '' }))
        : h('i', { class: 'practise-bar', style: `--part:${number / total}` })),
      h('p', null, `${number} of ${total}`));
    let front, other, buttons, words, focus;

    if (phase === 'edit') {
      const fields = cardFields(card, { size: 'l', onSubmit: closeEdit });
      front = fields.el;
      buttons = [button('Save changes', 'save', fields.submit, 'primary'), button('Keep as it was', 'cancel', () => closeEdit(null)), button('Delete card', 'delete', remove, 'quiet')];
      focus = () => fields.focus(place);
    } else if (phase === 'ask') {
      const typed = view.querySelector('input[name=answer]')?.value ?? '';
      const input = !aloud && h('input', { name: 'answer', 'aria-label': wanted === 'meaning' ? 'Its meaning' : 'The word', dir: 'auto', autocomplete: 'off',
        autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', enterkeyhint: 'done', value: line ? typed : '',
        onkeydown: e => {
          if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
          e.preventDefault();
          if (!e.repeat) check();
        } });
      const prompt = h('div', { class: 'card-text practise-prompt', dir: 'auto' }, card[entry.show]);
      front = cardEl(card, { size: 'l', slots: {
        [entry.show]: prompt, [wanted]: input || h('div', { class: 'practise-blank' }), note: null,
      } });
      if (!line) front.classList.add('practise-arrive');
      buttons = aloud ? [button('Show the answer', 'show-answer', () => { phase = 'shown'; line = ''; draw(); }, 'primary')]
        : [button('Check', 'check', check, 'primary'),
          button('I don’t know', 'dont-know', () => answer({ got: 'missed', why: '', best: card[wanted] }))];
      words = line;
      focus = () => (input || view.querySelector('.btn.primary')).focus();
    } else if (phase === 'shown') {
      front = cardEl(card, { size: 'l', slots: { note: null } });
      buttons = [button('I knew it', 'knew', () => answer({ got: 'right', why: '' }), 'primary'), button('I missed it', 'missed', () => answer({ got: 'missed', why: '', best: card[wanted] }))];
      focus = () => view.querySelector('[data-do=knew]').focus();
    } else {
      const help = result.got === 'missed' && !card.note && button('Add a note to help next time', 'note', () => change('note'), 'quiet practise-note');
      front = cardEl(card, { size: 'l', fold: from, slots: { [wanted]: written(), ...(help && { note: help }) } });
      if (result.with && store.card(result.with)) other = h('div', { class: 'practise-other' }, cardEl(store.card(result.with), { size: 'm' }));
      buttons = [button(round.at < total ? 'Next card' : 'Finish the round', 'next', () => ask(), 'primary'),
        result.got !== 'right' && button('Count it as right', 'count-right', countRight),
        result.got !== 'right' && result.said && button(['Accept ', h('span', { dir: 'auto' }, result.said), ' too'], 'accept', accept)];
      words = [h('span', { class: 'mark', dataset: { got: result.got } }), h('span', null, sentence())];
      focus = () => view.querySelector('[data-do=next]').focus({ preventScroll: true });
    }

    const status = h('p', { class: 'practise-status', dataset: { got: phase === 'answered' ? result.got : '' } }, words);
    view.replaceChildren(h('div', { class: 'practise' }, h('h1', { class: 'visually-hidden' }, 'Practise'), top,
      h('div', { class: other ? 'practise-table two' : 'practise-table' }, front, other), status, h('div', { class: 'practise-buttons' }, buttons),
      phase !== 'edit' && button('Change this card', 'edit', () => change(), 'quiet practise-change')));
    focus();
    if (phase === 'answered') {
      setFold(front, foldOf(card));
      say(`${status.textContent} ${result.got === 'right' ? '' : `${card.word}: ${card.meaning}`}`);
    } else if (words) say(status.textContent);
  }

  function finish() {
    phase = 'end';
    const { before } = round;
    store.saveRound(null);
    drawEnd(before, true);
    end = () => drawEnd(before, false);
  }
  let end = () => {};

  function drawEnd(before, moving) {
    const cards = byTrouble(Object.keys(before).map(store.card).filter(Boolean));
    const grew = cards.filter(x => foldOf(x) > before[x.id]).length, eased = cards.filter(x => foldOf(x) < before[x.id]).length;
    const facts = [grew && `${grew} ${grew === 1 ? 'corner' : 'corners'} folded`, eased && `${eased} ${grew ? '' : eased === 1 ? 'corner ' : 'corners '}eased back`].filter(Boolean).join(', ');
    const title = h('h1', { tabindex: '-1' }, facts ? `${facts}.` : 'Every corner stayed as it was.');
    const els = cards.map(x => cardEl(x, { size: 'm', fold: moving ? before[x.id] : undefined, onOpen: () => openCard(x.id) }));
    const folded = cards.filter(foldOf).map(x => x.id);
    view.replaceChildren(h('div', { class: 'practise-end' }, title, h('div', { class: 'practise-buttons' },
      folded.length > 0 && button('Practise the folded ones', 'practise-folded', () => startRound({ kind: 'picked', ids: folded }), 'primary'),
      button('Back to cards', 'back', () => go('/'), folded.length ? '' : 'primary')), h('div', { class: 'practise-laid' }, els)));
    scrollTo(0, 0);
    if (moving) {
      title.focus();
      say(title.textContent);
      const animate = () => els.forEach((el, i) => setFold(el, foldOf(cards[i])));
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) animate(); else requestAnimationFrame(animate);
    }
  }

  function keys(e) {
    if (e.key === 'Enter' && e.repeat && e.target.closest?.('button')) return e.preventDefault(); // a held Enter answers one card, not three
    if (e.ctrlKey || e.metaKey || e.altKey || e.isComposing || e.target.closest?.('input, textarea, select, dialog')) return;
    const key = e.key.toLowerCase(), press = name => { const el = view.querySelector(`[data-do=${name}]`); if (el) { e.preventDefault(); el.click(); } };
    if (phase === 'answered' && key === 'e') press('edit');
    if (phase === 'answered' && key === 'r') press('count-right');
    if (phase === 'ask' && key === ' ' && !e.target.closest?.('button')) press('show-answer');
    if (phase === 'shown' && key === '1') press('knew');
    if (phase === 'shown' && key === '2') press('missed');
  }

  document.addEventListener('keydown', keys);
  restart = () => ask();
  ask();
  const stop = store.onChange(() => { if (phase === 'end') end(); else if (entry && !store.card(entry.card)) ask(); });
  return () => { stop(); restart = null; document.removeEventListener('keydown', keys); };
}
