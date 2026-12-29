// The saved data. Everything is in memory for reading; every change is written to IndexedDB at once.
// Records are never altered in place, so a card someone kept for undo stays as it was.
import { judge } from './check.js';
import { toast } from './ui.js';

const DEFAULTS = { id: 'prefs', show: 'word', how: 'type', size: 12, lastSet: '', lastCopy: 0 };
const TEXTS = ['word', 'meaning', 'note', 'set'];
const listeners = new Set();
let db = null, channel = null, opening = null, edits = 0;
let all = new Map(), meta = new Map(), pending = null;

const wait = request => new Promise((yes, no) => { request.onsuccess = () => yes(request.result); request.onerror = () => no(request.error); });
const tell = () => [...listeners].forEach(fn => fn());
const clean = text => String(text ?? '').normalize('NFC').trim();

function broken() {
  toast('Your browser is not letting Dogear save. Save a copy before you close this.',
    { stay: true, action: 'Save a copy', onAction: () => import('./keep.js').then(x => x.openBackup()) });
}

async function load() {
  let seen;
  do {
    seen = edits;
    const tx = db.transaction(['cards', 'meta']);
    const [cardList, metaList] = await Promise.all([wait(tx.objectStore('cards').getAll()), wait(tx.objectStore('meta').getAll())]);
    if (seen !== edits) continue; // something changed here meanwhile: read again, with that included
    all = new Map(cardList.map(x => [x.id, x]));
    meta = new Map(metaList.map(x => [x.id, x]));
  } while (seen !== edits);
}

async function open() {
  try {
    const request = indexedDB.open('dogear', 1);
    request.onupgradeneeded = () => {
      request.result.createObjectStore('cards', { keyPath: 'id' });
      request.result.createObjectStore('meta', { keyPath: 'id' });
    };
    db = await wait(request);
    db.onversionchange = () => { db.close(); db = null; broken(); };
    db.onclose = () => { db = null; broken(); };
    await load();
  } catch {
    db = null;
    broken();
  }
  if ('BroadcastChannel' in window) {
    channel = new BroadcastChannel('dogear');
    channel.onmessage = () => { if (db) load().then(tell, broken); };
  }
}

export const ready = () => (opening ??= open());

function commit(operations) {
  edits++;
  try {
    const tx = db.transaction(['cards', 'meta'], 'readwrite');
    tx.oncomplete = () => channel?.postMessage('changed');
    tx.onabort = broken;
    const records = tx.objectStore('cards'), settings = tx.objectStore('meta');
    operations.forEach(work => work(records, settings));
    tx.commit?.(); // so that a reload straight after cannot lose it
  } catch {
    broken();
  }
  tell();
}

function write(work) {
  if (pending) pending.push(work); else commit([work]);
}

// A recorded answer and its round position belong in the same database transaction.
export function batchChanges(work) {
  if (pending) return work();
  pending = [];
  try {
    return work();
  } finally {
    const operations = pending;
    pending = null;
    if (operations.length) commit(operations);
  }
}

const keep = list => { list.forEach(x => all.set(x.id, x)); write(store => list.forEach(x => store.put(x))); };
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(12)), x => (x % 36).toString(36)).join('');

export const cards = () => [...all.values()];
export const card = id => all.get(id);

export function addCards(list) {
  const now = Date.now(), first = all.size === 0;
  const added = list.map(x => Object.fromEntries(TEXTS.map(key => [key, clean(x[key])]))).filter(x => x.word && x.meaning)
    // The first of a list counts as the newest, so that the list keeps its order wherever the newest come first.
    .map((x, i) => ({ id: newId(), ...x, made: now - i, changed: now, tries: [] }));
  if (!added.length) return added;
  keep(added);
  if (first) navigator.storage?.persist?.().catch(() => {});
  return added;
}

export function saveCard(id, patch) {
  const old = all.get(id);
  if (!old) return undefined;
  const next = { ...old };
  for (const key of TEXTS) if (key in patch) next[key] = clean(patch[key]);
  next.word ||= old.word;
  next.meaning ||= old.meaning;
  if (TEXTS.every(key => next[key] === old[key])) return old;
  next.changed = Math.max(Date.now(), old.changed + 1);
  if (next.word !== old.word || next.meaning !== old.meaning) {
    const others = cards(), known = new Map();
    const right = x => {
      const key = `${x.show} ${x.said}`;
      // Looking through all other cards is only needed for the few that would be right.
      if (!known.has(key)) known.set(key, judge(next, x.show, x.said).got === 'right' && judge(next, x.show, x.said, others).got === 'right');
      return known.get(key);
    };
    next.tries = old.tries.map(x => x.got !== 'right' && x.said && right(x) ? { ...x, got: 'right', with: null } : x);
  }
  keep([next]);
  return next;
}

export function putCards(list) { if (list.length) keep(list); }

export function removeCards(ids) {
  const gone = [...new Set(ids)].map(id => all.get(id)).filter(Boolean);
  if (!gone.length) return gone;
  batchChanges(() => {
    gone.forEach(x => all.delete(x.id));
    write(store => gone.forEach(x => store.delete(x.id)));
    const active = round();
    if (!active) return;
    const alive = entry => all.has(entry.card);
    const queue = active.queue.filter(alive);
    if (queue.length !== active.queue.length) {
      const at = active.queue.slice(0, active.at).filter(alive).length;
      saveRound({ ...active, queue, at });
    }
  });
  return gone;
}

export function addTry(id, one) {
  const old = all.get(id);
  if (!old) return undefined;
  const added = { said: '', with: null, again: false, ...one, at: Math.max(Date.now(), (old.tries.at(-1)?.at ?? 0) + 1) };
  keep([{ ...old, tries: [...old.tries, added].slice(-200) }]);
  return added;
}

export function amendTry(id, at, patch) {
  const old = all.get(id);
  if (old) keep([{ ...old, tries: old.tries.map(x => x.at === at ? { ...x, ...patch, at } : x) }]);
}

export const prefs = () => ({ ...DEFAULTS, ...meta.get('prefs') });

export function setPrefs(patch) {
  const next = { ...prefs(), ...patch, id: 'prefs' };
  meta.set('prefs', next);
  write((_, store) => store.put(next));
}

export const round = () => meta.get('round') ?? null;

export function saveRound(next) {
  if (next) meta.set('round', next); else meta.delete('round');
  write((_, store) => next ? store.put({ ...next, id: 'round' }) : store.delete('round'));
}

export function onChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
