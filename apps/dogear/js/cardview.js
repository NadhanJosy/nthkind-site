// The card, the same object everywhere. data-size (s, m, l) and data-fold (0 to 5) decide how it looks.
import { h, say } from './ui.js';
import { foldOf, missLine } from './model.js';

const PLACES = ['word', 'meaning', 'note'];

// Long text steps down in size: undefined, 1 or 2.
function long(text) {
  const all = Array.from(text ?? '').length;
  const words = text?.split(/\s+/) ?? [];
  if (all > 70 || words.some(x => Array.from(x).length > 24)) return 2;
  if (all > 22 || words.some(x => Array.from(x).length > 12)) return 1;
}

export function cardEl(card, { size = 'm', fold, slots = {}, onOpen } = {}) {
  const tag = onOpen ? 'span' : 'div', text = place => card?.[place] ?? '';
  const place = name => h(tag, { class: `card-${name}`, dataset: { long: long(text(name)) } },
    name in slots ? slots[name] : text(name) && h(tag, { class: 'card-text', dir: 'auto' }, text(name)));
  return h(onOpen ? 'button' : 'div', {
    class: 'card', dataset: { id: card?.id, size, fold: fold ?? (card?.tries ? foldOf(card) : 0) },
    ...(onOpen && { type: 'button', onclick: onOpen, 'aria-label': `${card.word}, ${card.meaning}, ${missLine(card)}` }),
  }, h(tag, { class: 'card-face' }, PLACES.map(place)));
}

export function setFold(el, level) {
  const old = Number(el.dataset.fold);
  if (old === level) return;
  void getComputedStyle(el).getPropertyValue('--f'); // the browser must know the old fold to move from it
  el.dataset.way = level > old ? 'grow' : 'ease';
  el.dataset.fold = level;
}

const NAMES = { right: 'Right', slip: 'Almost', missed: 'Missed' };

export function marks(card, count = 12) {
  const day = at => new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  return h('ol', { class: 'marks', 'aria-label': 'Latest tries, oldest first' }, card.tries.slice(-count).map(x => {
    const text = `${NAMES[x.got]}, ${day(x.at)}`;
    return h('li', { title: text }, h('span', { class: 'mark', dataset: { got: x.got } }), h('span', { class: 'visually-hidden' }, text));
  }));
}

export function cardFields(card, { size = 'm', onSubmit, onInput } = {}) {
  const HINTS = { word: 'Word', meaning: 'Meaning', note: 'Note, if it helps' };
  const NEEDED = { word: 'Write the word', meaning: 'Write its meaning' };
  const grows = CSS.supports('field-sizing', 'content');
  const value = () => Object.fromEntries(PLACES.map(x => [x, fields[x].value.trim()]));
  const missing = () => ['word', 'meaning'].find(x => !fields[x].value.trim());

  const fit = field => {
    const step = long(field.value), home = field.parentElement;
    if (step) home.dataset.long = step; else delete home.dataset.long;
    if (field.localName === 'textarea' && !grows) { field.style.height = 'auto'; field.style.height = `${field.scrollHeight}px`; }
  };
  const calm = field => { field.removeAttribute('aria-invalid'); field.placeholder = HINTS[field.name]; };
  const focus = place => { const field = fields[place]; field.focus(); field.setSelectionRange(field.value.length, field.value.length); };

  const submit = () => {
    const empty = missing();
    if (!empty) return onSubmit?.(value());
    fields[empty].setAttribute('aria-invalid', 'true');
    fields[empty].placeholder = NEEDED[empty];
    say(NEEDED[empty]);
    focus(empty);
  };
  const keys = e => {
    if (e.key !== 'Enter' || e.isComposing || e.keyCode === 229 || e.shiftKey || e.ctrlKey || e.metaKey || e.altKey) return;
    e.preventDefault();
    if (e.target.name === 'word' && !e.repeat) focus('meaning'); else if (!e.repeat) submit();
  };
  const fields = Object.fromEntries(PLACES.map(name => [name, h(name === 'note' ? 'textarea' : 'input', {
    name, 'aria-label': HINTS[name], placeholder: HINTS[name], dir: 'auto', value: card?.[name] ?? '', autocomplete: 'off', autocapitalize: 'off',
    autocorrect: 'off', spellcheck: 'false', enterkeyhint: name === 'word' ? 'next' : 'done', rows: name === 'note' && 1, onkeydown: keys,
    oninput: e => { calm(e.target); fit(e.target); onInput?.(value()); },
  })]));

  return {
    el: cardEl(card, { size, slots: fields }), value, focus, submit, valid: () => !missing(),
    clear() { PLACES.forEach(x => { fields[x].value = ''; calm(fields[x]); fit(fields[x]); }); },
  };
}
