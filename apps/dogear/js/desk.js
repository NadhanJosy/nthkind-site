import * as store from './store.js';
import { byTrouble, foldOf, planRound, setsOf } from './model.js';
import { choice, dialog, h, say, setPicker, toast } from './ui.js';
import { cardEl, cardFields } from './cardview.js';
import { resumeRound, startRound } from './practise.js';
import { openCard, removeWithUndo } from './sheet.js';
import { openPaste } from './keep.js';

const SAMPLE = [
  ['hombre', 'man'], ['hambre', 'hunger'], ['hombro', 'shoulder'], ['pero', 'but'],
  ['perro', 'dog'], ['cuento', 'story'], ['cuenta', 'bill'], ['cansado', 'tired'],
].map(([word, meaning]) => ({ word, meaning, set: 'Spanish to try' }));
const STEP = 120;
let notifyAfterReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
const OPTIONS = [
  ['Show me', 'show', [['word', 'Word'], ['meaning', 'Meaning'], ['both', 'Both']]],
  ['Answer', 'how', [['type', 'Type it'], ['say', 'Say it']]],
  ['How many', 'size', [[6, '6'], [12, '12'], [24, '24'], [0, 'All']]],
];
const alphabet = new Intl.Collator(undefined, { numeric: true, sensitivity: 'base' });
const searchKey = text => text.toLowerCase().normalize('NFD')
  .replace(/([\p{Script=Latin}\p{Script=Greek}])\p{M}+/gu, '$1').normalize('NFC').trim();
const cardCount = n => n === 1 ? '1 card' : `${n} cards`;
const button = (label, onclick, { kind = '', action, className = '' } = {}) => h('button', {
  type: 'button', class: `btn ${kind} ${className}`, dataset: { do: action }, onclick,
}, label);
const field = (label, control) => h('label', { class: 'field' }, h('span', null, label), control);
const option = (value, label) => h('option', { value, dir: 'auto' }, label);

// What was half done on the desk waits here while another screen is open.
let kept = null;

export function mount(view) {
  let all = [], indexed = [], setNames = [], filter = '', order = 'trouble', query = '';
  let draftSet = store.prefs().lastSet, duplicateId, choosing = false, drawn = 0, hard = [], rest = [];
  let shown = new Set();
  const selected = new Set();
  const papers = new WeakMap();
  const fields = cardFields(null, { size: 'l', onSubmit: add, onInput: showDuplicate });
  const notePlace = fields.el.querySelector('.card-note');
  notePlace.hidden = true;
  notePlace.id = 'desk-note';
  const showNote = open => {
    notePlace.hidden = !open;
    noteButton.textContent = open ? 'Hide note' : 'Add a note';
    noteButton.setAttribute('aria-expanded', String(open));
  };
  const noteButton = button('Add a note', () => {
    showNote(notePlace.hidden);
    if (!notePlace.hidden) fields.focus('note');
  }, { kind: 'quiet' });
  noteButton.setAttribute('aria-controls', notePlace.id);
  noteButton.setAttribute('aria-expanded', 'false');
  fields.el.querySelector('.card-face').append(noteButton);

  const picker = h('div', { class: 'desk-picker' });
  const updatePicker = () => picker.replaceChildren(setPicker(draftSet, value => { draftSet = value; showDuplicate(); }));
  picker.addEventListener('focusout', () => queueMicrotask(() => {
    if (picker.dataset.refresh && !picker.contains(document.activeElement)) {
      delete picker.dataset.refresh;
      updatePicker();
    }
  }));
  updatePicker();

  const duplicateText = h('span', { class: 'small', dir: 'auto' });
  const duplicateOpen = button('Open existing card', () => openCard(duplicateId), { kind: 'quiet' });
  const duplicate = h('div', { class: 'desk-duplicate', hidden: true }, duplicateText, duplicateOpen);
  fields.el.querySelector('[name=word]').setAttribute('aria-describedby', 'desk-duplicate');
  duplicateText.id = 'desk-duplicate';

  const title = h('h1', null, 'Write the first word you want to remember.');
  const hint = h('p', { class: 'desk-hint' }, 'Miss a word and its corner folds. The more you miss it, the bigger the fold.');
  const sample = button('Try it with 8 Spanish words that are easy to mix up', () => {
    store.addCards(SAMPLE);
    practise.focus();
    say('Added 8 cards to Spanish to try.');
  }, { kind: 'quiet', action: 'sample', className: 'desk-sample' });
  const addPanel = h('section', { class: 'desk-add', 'aria-label': 'New card' }, title,
    h('div', { class: 'desk-paper' }, fields.el), duplicate, picker,
    h('div', { class: 'desk-buttons' },
      button('Add card', () => fields.submit(), { kind: 'primary', action: 'add' }),
      button('Paste a list', () => openPaste(draftSet), { kind: 'quiet', action: 'paste' })),
    h('div', { class: 'desk-first-footer' }, hint, sample));

  const spec = () => ({ kind: 'mix', ...(filter && { set: filter }) });
  const start = () => startRound(spec());
  const practise = button('', start, { kind: 'primary', action: 'practise', className: 'desk-fixed' });
  const carry = button('', resumeRound, { kind: 'primary', action: 'resume', className: 'desk-fixed' });
  const fresh = button('Start a new round', start, { kind: 'quiet', action: 'practise' });
  const summary = h('p', { class: 'desk-summary' });
  const options = OPTIONS.map(([label, key, values]) => choice(label, values, store.prefs()[key], value => store.setPrefs({ [key]: value })));
  const offer = h('section', { class: 'desk-offer', 'aria-label': 'Practise' },
    h('div', { class: 'desk-start' }, practise, carry, summary, fresh), h('div', { class: 'desk-options' }, options));

  const search = h('input', { type: 'search', name: 'search', placeholder: 'Word, meaning or note', autocomplete: 'off', dir: 'auto',
    oninput: () => { query = searchKey(search.value); drawList(true); } });
  const setFilter = h('select', { name: 'filter-set', dir: 'auto', onchange: () => {
    filter = setFilter.value;
    rename.hidden = !filter;
    drawOffer(true);
    drawList();
  } });
  const sort = h('select', { name: 'sort', onchange: () => { order = sort.value; drawList(); } },
    option('trouble', 'Trouble'), option('newest', 'Newest'), option('alphabetical', 'A to Z'));
  const rename = button('Rename set', renameSet, { kind: 'quiet' });
  const choose = button('Choose cards', () => {
    choosing = !choosing;
    if (!choosing) selected.clear();
    refreshSelection();
    drawList();
  }, { kind: 'quiet' });
  const visibleCount = h('p', { class: 'small desk-count' });
  const selectionCount = h('p', { class: 'desk-selected-count', tabindex: '-1' });
  const selectionHidden = h('p', { class: 'small' });
  const selectionShow = button('Show all cards', () => {
    search.value = query = setFilter.value = filter = '';
    rename.hidden = true;
    drawOffer();
    drawList(true);
    selectionCount.focus();
  }, { kind: 'quiet' });
  const selectionNote = h('div', { class: 'desk-selected-hidden' }, selectionHidden, selectionShow);
  const selectionActions = [
    button('Practise selected', () => startRound({ kind: 'picked', ids: [...selected] }), { action: 'practise' }),
    button('Move to a set', moveSelected),
    button('Delete selected', removeSelected, { kind: 'quiet', action: 'delete' }),
  ];
  const selection = h('div', { class: 'desk-selection' }, selectionCount, selectionNote,
    h('div', { class: 'desk-buttons' }, selectionActions));
  const clear = button('Clear search', () => { search.value = query = ''; drawList(true); search.focus(); }, { kind: 'quiet' });
  const noMatches = h('div', { class: 'desk-empty', hidden: true }, h('p', null, 'No cards match your search.'), clear);
  const larger = h('div', { class: 'desk-grid desk-grid-trouble' });
  const smaller = h('div', { class: 'desk-grid' });
  const hardSection = h('section', { class: 'desk-group' }, h('h2', null, 'You keep getting these wrong'), larger);
  const restTitle = h('h2', null, 'The rest');
  const restSection = h('section', { class: 'desk-group' }, restTitle, smaller);
  const end = h('div', { class: 'desk-end' });
  const load = button('Show more cards', () => {
    const start = drawn;
    appendBatch();
    const added = start < hard.length ? larger.children[start] : smaller.children[start - hard.length];
    (added?.matches('button') ? added : added?.querySelector('button'))?.focus();
  }, { kind: 'quiet' });
  end.append(load);
  const library = h('section', { class: 'desk-library', 'aria-labelledby': 'desk-library-title' },
    h('div', { class: 'desk-library-head' },
      h('div', null, h('h1', { id: 'desk-library-title' }, 'Your cards'), visibleCount), choose),
    h('div', { class: 'desk-tools' }, field('Search cards', search), field('Filter by set', setFilter), field('Sort', sort), rename),
    selection, noMatches, hardSection, restSection, end);
  const main = h('div', { class: 'desk-main' }, offer, library);
  const desk = h('div', { class: 'desk' }, addPanel, main);
  const more = new IntersectionObserver(entries => {
    if (entries.some(entry => entry.isIntersecting)) appendBatch();
  }, { rootMargin: '160px' });

  function showDuplicate() {
    const key = searchKey(fields.value().word);
    const match = key
      ? (indexed.find(x => x.word === key && x.card.set === draftSet) ?? indexed.find(x => x.word === key))
      : undefined;
    const id = match?.card.id;
    const message = match ? `You already have a card for “${match.card.word}”.` : '';
    if (id === duplicateId && duplicateText.textContent === message) return;
    duplicateId = id;
    duplicate.hidden = !match;
    duplicateText.textContent = message;
    if (match) say(duplicateText.textContent);
  }

  function add(text) {
    fields.clear();
    const [card] = store.addCards([{ ...text, set: draftSet }]);
    if (!card) return;
    if (store.prefs().lastSet !== draftSet) store.setPrefs({ lastSet: draftSet });
    fields.focus('word');
    say(`Added ${card.word}.`);
  }

  function drawOffer(announce = false) {
    const prefs = store.prefs(), active = store.round();
    const left = active?.queue.slice(active.at).filter(entry => store.card(entry.card)).length ?? 0;
    const { queue, counts } = planRound(spec(), all, prefs);
    const label = `Practise ${cardCount(queue.length)}`;
    const line = [[counts.folded, 'folded'], [counts.fresh, 'new'], [counts.check, 'to check']]
      .filter(([count]) => count).map(([count, name]) => `${count} ${name}`).join(', ');
    practise.textContent = label;
    practise.hidden = Boolean(left);
    if (left) delete practise.dataset.do; else practise.dataset.do = 'practise';
    if (left) fresh.dataset.do = 'practise'; else delete fresh.dataset.do;
    practise.disabled = !queue.length;
    carry.textContent = `Carry on, ${left} left`;
    carry.hidden = fresh.hidden = !left;
    summary.textContent = line;
    summary.hidden = Boolean(left);
    for (const [i, [, key]] of OPTIONS.entries()) {
      options[i].querySelectorAll('input').forEach(input => { input.checked = input.value === String(prefs[key]); });
    }
    if (announce && queue.length) say(`${label}. ${line}.`);
  }

  function refreshSelection() {
    choose.textContent = choosing ? 'Done choosing' : 'Choose cards';
    choose.setAttribute('aria-expanded', String(choosing));
    selection.hidden = !choosing;
    selectionCount.textContent = `${selected.size} selected`;
    selectionActions.forEach(action => { action.disabled = !selected.size; });
    const away = [...selected].filter(id => !shown.has(id)).length;
    const by = [query && 'search', filter && 'set filter'].filter(Boolean).join(' and ');
    selectionNote.hidden = !away;
    selectionHidden.textContent = away ? `${away} of them ${away === 1 ? 'is' : 'are'} hidden by your ${by}.` : '';
    // The ticks on the cards always say the same as the count.
    if (choosing) library.querySelectorAll('.desk-tick input').forEach(tick => { tick.checked = selected.has(tick.dataset.id); });
  }

  function listCard(card, size, fold) {
    if (!papers.has(card)) papers.set(card, cardEl(card, { size, fold, onOpen: () => openCard(card.id) }));
    const paper = papers.get(card);
    if (!choosing) return paper;
    const check = h('input', { type: 'checkbox', checked: selected.has(card.id), dataset: { id: card.id },
      'aria-label': `Choose ${card.word}, ${card.meaning}`, onchange: () => {
        if (check.checked) selected.add(card.id); else selected.delete(card.id);
        refreshSelection();
        say(`${selectionCount.textContent}. ${selectionHidden.textContent}`);
      } });
    return h('div', { class: 'desk-pick-card' }, paper, h('label', { class: 'desk-tick' }, check, h('span', null, 'Choose')));
  }

  function appendBatch() {
    const start = drawn;
    drawn = Math.min(hard.length + rest.length, start + STEP);
    const append = (grid, entries, offset, size) => {
      const batch = entries.slice(Math.max(0, start - offset), Math.max(0, drawn - offset));
      grid.append(...batch.map(({ card, fold }) => listCard(card, size, fold)));
    };
    append(larger, hard, 0, 'm');
    append(smaller, rest, hard.length, 's');
    restSection.hidden = drawn <= hard.length;
    end.hidden = drawn >= hard.length + rest.length;
    if (end.hidden) more.unobserve(end);
    else more.observe(end);
  }

  function drawList(announce = false, preserveBatch = false) {
    const active = document.activeElement;
    const focusedId = active.dataset?.id;
    const keepCount = preserveBatch || (focusedId && (larger.contains(active) || smaller.contains(active))) ? drawn : STEP;
    const matches = indexed.filter(x => (!filter || x.card.set === filter) && (!query || x.text.some(str => str.includes(query))));
    const compare = order === 'newest' ? (a, b) => b.card.made - a.card.made :
      order === 'alphabetical' ? (a, b) => alphabet.compare(a.card.word, b.card.word) : null;
    if (compare) matches.sort(compare);
    shown = new Set(matches.map(x => x.card.id));
    hard = matches.filter(x => x.fold >= 2);
    rest = matches.filter(x => x.fold < 2);
    visibleCount.textContent = cardCount(matches.length);
    noMatches.hidden = !!matches.length || !all.length;
    hardSection.hidden = !hard.length;
    restTitle.hidden = !hard.length;
    more.disconnect();
    larger.replaceChildren();
    smaller.replaceChildren();
    drawn = 0;
    do { appendBatch(); } while (drawn < Math.min(keepCount, matches.length));
    if (focusedId && document.activeElement !== active) {
      const restored = library.querySelector(`${active.localName}[data-id="${CSS.escape(focusedId)}"]`);
      (restored ?? choose).focus({ preventScroll: true });
    }
    refreshSelection();
    if (announce) say(`${matches.length ? `${cardCount(matches.length)} found.` : 'No cards match your search.'} ${selectionHidden.textContent}`);
  }

  function changeSets(cards, value) {
    const updated = cards.filter(card => card.set !== value).map(card => ({
      ...card, set: value, changed: Math.max(Date.now(), card.changed + 1),
    }));
    store.putCards(updated);
    return updated.length;
  }

  function renameSet() {
    const before = filter;
    const message = h('p', { class: 'small', id: 'desk-rename-error', hidden: true });
    const input = h('input', { value: before, name: 'set-name', dir: 'auto', autocomplete: 'off', 'aria-describedby': message.id });
    const renameForm = h('form', { class: 'desk-dialog-form', onsubmit: event => {
      event.preventDefault();
      const name = input.value.trim().normalize('NFC');
      const error = !name ? 'Write a name for the set.' :
        setsOf(store.cards()).some(set => set !== before && alphabet.compare(set, name) === 0) ? 'A set already has that name.' : '';
      if (error) {
        message.textContent = error;
        message.hidden = false;
        input.setAttribute('aria-invalid', 'true');
        input.focus();
        say(error);
        return;
      }
      if (name !== before) {
        filter = name;
        if (draftSet === before) draftSet = name;
        changeSets(store.cards().filter(card => card.set === before), name);
        if (store.prefs().lastSet === before) store.setPrefs({ lastSet: name });
        toast(`Renamed the set to “${name}”.`);
      }
      box.close();
    } }, field('Set name', input), message, h('button', { class: 'btn primary', type: 'submit', 'data-do': 'save' }, 'Rename set'));
    input.addEventListener('keydown', event => { if (event.key === 'Enter' && event.isComposing) event.preventDefault(); });
    input.addEventListener('input', () => { message.hidden = true; input.removeAttribute('aria-invalid'); });
    const box = dialog('Rename set', renameForm);
    input.focus();
    input.select();
  }

  function moveSelected() {
    let destination = '';
    const box = dialog('Move to a set', h('div', { class: 'desk-dialog-form' },
      h('p', null, `Choose a set for ${cardCount(selected.size)}.`), setPicker(destination, value => { destination = value; }),
      button('Move cards', () => {
        const count = changeSets([...selected].map(store.card).filter(Boolean), destination.normalize('NFC'));
        selected.clear();
        refreshSelection();
        box.close();
        choose.focus();
        toast(count ? `Moved ${cardCount(count)}.` : 'The cards are already in that set.');
      }, { kind: 'primary' })));
    box.el.querySelector('select').focus();
  }

  function removeSelected() {
    const ids = [...selected];
    selected.clear();
    const { removed, undo } = removeWithUndo(ids);
    if (all.length) choose.focus({ preventScroll: true }); else fields.focus('word');
    toast(`Deleted ${cardCount(removed.length)}.`, { action: 'Undo', onAction: () => {
      undo();
      (desk.classList.contains('first') ? fields.el.querySelector('[name=word]') : choose).focus({ preventScroll: true });
      say(`Restored ${cardCount(removed.length)}.`);
    } });
  }

  function refresh() {
    const next = store.cards(), changed = next.length !== all.length || next.some((card, i) => card !== all[i]);
    all = next;
    const first = !all.length;
    desk.classList.toggle('first', first);
    fields.el.dataset.size = first ? 'l' : 'm';
    title.hidden = !first;
    main.hidden = first;
    if (first) choosing = false;
    if (changed) {
      const names = setsOf(all);
      if (names.length !== setNames.length || names.some((name, i) => name !== setNames[i])) {
        setNames = names;
        if (picker.contains(document.activeElement)) picker.dataset.refresh = 'true'; else updatePicker();
      }
      if (filter && !setNames.includes(filter)) filter = '';
      setFilter.replaceChildren(option('', 'All sets'), ...setNames.map(name => option(name, name)));
      setFilter.value = filter;
      rename.hidden = !filter;
      for (const id of selected) if (!store.card(id)) selected.delete(id);
      indexed = byTrouble(all).map(card => {
        const text = [card.word, card.meaning, card.note].map(searchKey);
        return { card, word: text[0], text, fold: foldOf(card) };
      });
      drawList(false, true);
      showDuplicate();
    }
    if (first) more.disconnect();
    else drawOffer();
    refreshSelection();
  }

  if (kept) {
    ({ draftSet, filter, order } = kept);
    search.value = kept.search;
    query = searchKey(kept.search);
    sort.value = order;
    showNote(kept.noteOpen);
    updatePicker();
  }
  view.append(desk);
  refresh();
  for (const [place, text] of Object.entries(kept?.draft ?? {})) {
    if (!text) continue;
    const input = fields.el.querySelector(`[name="${place}"]`);
    input.value = text;
    input.dispatchEvent(new Event('input', { bubbles: true }));
  }
  if (!all.length) fields.focus('word');
  const stop = store.onChange(refresh);
  if (notifyAfterReload && 'BroadcastChannel' in window) {
    // Reload can discard the previous page before it announces a committed save.
    // The store has finished reading those saves by the time the desk mounts.
    notifyAfterReload = false;
    const channel = new BroadcastChannel('dogear');
    channel.postMessage('changed');
    channel.close();
  }
  return () => {
    stop();
    more.disconnect();
    kept = { draft: fields.value(), noteOpen: !notePlace.hidden, draftSet, filter, order, search: search.value };
  };
}
