// Many cards at once from a pasted list, and a copy of everything as a file.
import * as store from './store.js';
import { dialog, download, h, say, setPicker, toast } from './ui.js';

// "word - meaning": a tab, or a dash or equals sign with a space on both sides.
export function readLine(line) {
  const at = line.match(/\t|\s[-–—=]\s/);
  const word = at ? line.slice(0, at.index).trim() : '', meaning = at ? line.slice(at.index + at[0].length).trim() : '';
  return word && meaning ? { word, meaning } : null;
}

const cardsWord = n => n === 1 ? '1 card' : `${n} cards`;

export function openPaste(set = store.prefs().lastSet) {
  const area = h('textarea', { rows: 9, name: 'list', dir: 'auto', spellcheck: 'false', placeholder: 'gato - cat\nluna - moon', oninput: () => draw() });
  const line = h('p', { class: 'small', dir: 'auto' });
  const preview = h('ul', { class: 'keep-preview', 'aria-label': 'Preview of the cards to add' });
  const add = h('button', { type: 'button', class: 'btn primary', dataset: { do: 'add-list' }, onclick: () => {
    const added = store.addCards(read().good.map(x => ({ ...x, set })));
    store.setPrefs({ lastSet: set });
    box.close();
    toast(`Added ${cardsWord(added.length)}.`, { action: 'Undo', onAction: () => store.removeCards(added.map(x => x.id)) });
  } });
  const read = () => {
    const lines = area.value.split(/\r?\n/).filter(x => x.trim()), good = lines.map(readLine).filter(Boolean);
    return { good, bad: lines.filter(x => !readLine(x)) };
  };
  const draw = () => {
    const { good, bad } = read();
    add.textContent = good.length ? `Add ${cardsWord(good.length)}` : 'Add cards';
    add.disabled = !good.length;
    preview.hidden = !good.length;
    preview.replaceChildren(...good.slice(0, 12).map(({ word, meaning }) => h('li', null,
      h('span', { dir: 'auto' }, word), h('span', { dir: 'auto' }, meaning))));
    if (good.length > 12) preview.append(h('li', { class: 'small' }, `And ${good.length - 12} more`));
    line.textContent = bad.length ? `Left out, because there is no dash or tab to split at: ${bad.slice(0, 3).join(' · ')}${bad.length > 3 ? ` and ${bad.length - 3} more` : ''}` : '';
  };
  const box = dialog('Paste a list', h('div', { class: 'keep' }, h('label', { class: 'field' },
    h('span', null, 'One card on each line: the word, a dash or a tab, then the meaning'), area), line, preview, setPicker(set, x => { set = x; }), h('div', null, add)));
  draw();
  area.focus();
}

export function openBackup() {
  const { lastCopy } = store.prefs(), n = store.cards().length;
  const day = at => new Date(at).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const status = h('p', { class: 'small' }, lastCopy ? `Last copy saved on ${day(lastCopy)}.` : 'You have not saved a copy yet.');
  const save = h('button', { type: 'button', class: 'btn primary', disabled: !n, dataset: { do: 'save-copy' }, onclick: () => {
    const now = new Date(), two = x => String(x).padStart(2, '0');
    const name = `dogear-${now.getFullYear()}-${two(now.getMonth() + 1)}-${two(now.getDate())}.json`;
    download(name, JSON.stringify({ app: 'dogear', version: 1, saved: now.getTime(), cards: store.cards() }), 'application/json');
    store.setPrefs({ lastCopy: now.getTime() });
    status.textContent = `Saved as ${name} in your downloads.`;
  } }, 'Save a copy');
  const input = h('input', { type: 'file', accept: '.json,application/json', onchange: () => read(input.files[0]) });
  const message = h('p', { class: 'small' });
  const apply = h('button', { type: 'button', class: 'btn primary', hidden: true, onclick: restore }, 'Bring these cards back');
  let incoming, reading = 0;
  async function read(file) {
    const token = ++reading;
    incoming = null;
    apply.hidden = true;
    if (!file) { message.textContent = ''; return; }
    try {
      const next = JSON.parse(await file.text());
      if (token !== reading) return;
      if (!isCopy(next)) throw new Error();
      incoming = next.cards;
      const { added, changed } = merge(incoming);
      message.textContent = added.length || changed.length
        ? `${added.length} new, ${changed.length} to update.` : 'This copy has no new cards or changes.';
      apply.hidden = !(added.length || changed.length);
    } catch {
      if (token !== reading) return;
      message.textContent = 'This file is not a readable Dogear copy. Your cards are still as they were.';
    }
    say(message.textContent);
  }

  function restore() {
    const { added, changed, previous } = merge(incoming);
    store.putCards([...added, ...changed]);
    box.close();
    toast(`Brought back ${cardsWord(added.length + changed.length)}.`, { action: 'Undo', onAction: () => store.batchChanges(() => {
      store.removeCards(added.map(x => x.id));
      store.putCards(previous);
    }) });
  }

  const box = dialog('Save a copy', h('div', { class: 'keep' }, h('p', null, n
    ? `Your ${n === 1 ? 'card lives' : `${n} cards live`} only in this browser. A copy keeps them safe, with everything you have practised.`
    : 'There is nothing to copy yet. Once you have cards, you can save them all as one file here.'), n > 0 && status, h('div', null, save),
    h('label', { class: 'field' }, h('span', null, 'Bring a copy back'), input), message, h('div', null, apply)));
}

const time = x => Number.isSafeInteger(x) && x >= 0 && x <= 8.64e15;
const string = x => typeof x === 'string';
const id = x => string(x) && !!x.trim();
const isTry = x => x && time(x.at) && ['word', 'meaning'].includes(x.show) && ['type', 'say'].includes(x.how) &&
  string(x.said) && ['right', 'slip', 'missed'].includes(x.got) && (x.with === null || id(x.with)) && typeof x.again === 'boolean';

function isCopy(file) {
  const isCard = x => x && id(x.id) && id(x.word) && id(x.meaning) && string(x.note) && string(x.set) &&
    time(x.made) && time(x.changed) && Array.isArray(x.tries) && x.tries.length <= 200 &&
    x.tries.every((one, i) => isTry(one) && (!i || one.at > x.tries[i - 1].at));
  return file?.app === 'dogear' && file.version === 1 && time(file.saved) && Array.isArray(file.cards) &&
    file.cards.every(isCard) && new Set(file.cards.map(x => x.id)).size === file.cards.length;
}

function merge(incoming) {
  const added = [], changed = [], previous = [];
  for (const record of incoming) {
    const old = store.card(record.id);
    if (!old) { added.push(record); continue; }
    const newer = record.changed > old.changed;
    const tries = new Map((newer ? old : record).tries.map(x => [x.at, x]));
    (newer ? record : old).tries.forEach(x => tries.set(x.at, x));
    if (newer || tries.size > old.tries.length) {
      changed.push({ ...(newer ? record : old), tries: [...tries.values()].sort((a, b) => a.at - b.at).slice(-200) });
      previous.push(old);
    }
  }
  return { added, changed, previous };
}
