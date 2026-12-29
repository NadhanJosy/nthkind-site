// The list itself: loading, saving, every change, and undo. Every change saves first and then tells the screens.
import { KINDS, guess } from './kinds.js';
import { batchesOf, findFood, packCount, foodsIn, today } from './model.js';

const KEY = 'first-frost';
const BROKEN = 'first-frost-broken';
const SEEN = 'first-frost-broken-seen';
export const UNITS = ['', 'bag', 'pack', 'tub', 'box', 'portion', 'loaf', 'slice', 'jar', 'tray', 'bottle'];
export const SIZE_UNITS = ['g', 'kg', 'ml', 'l', 'oz', 'lb'];
const TYPES = ['in', 'out', 'bin', 'count'];
const KIND_IDS = KINDS.map((k) => k.id);

let state = blank();
let past = [];
const listeners = new Set();
const trouble = { newer: false, broken: '', unsaved: false };

function blank() {
  return { version: 1, foods: [], batches: [], log: [], settings: { sort: 'oldest', lastCount: null, count: null } };
}
const newId = () => Array.from(crypto.getRandomValues(new Uint8Array(8)), (n) => (n % 36).toString(36)).join('');
const quarter = (n) => {
  const quarters = Math.round(Number(n) * 4);
  return Number.isSafeInteger(quarters) ? quarters / 4 : NaN;
};
const text = (x) => (typeof x === 'string' ? x.trim() : '');
function nameOf(x) {
  const s = text(x).replace(/\s+/g, ' ');
  return s && s[0].toLocaleUpperCase() + s.slice(1);
}
const isTime = (x) => typeof x === 'string' && !Number.isNaN(Date.parse(x));
function isDay(x) {
  if (typeof x !== 'string' || !/^\d{4}-\d\d-\d\d$/.test(x)) return false;
  const d = new Date(`${x}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === x;
}
const isAmount = (n) => typeof n === 'number' && Number.isFinite(quarter(n)) && n >= 0;
const goodSize = (s) => (s && Number.isFinite(s.n) && s.n > 0 && SIZE_UNITS.includes(s.u) ? { n: s.n, u: s.u } : null);
const goodKeeps = (n) => (Number.isSafeInteger(n) && n > 0 ? n : null);
const goodUsual = (n) => (Number.isFinite(n) && quarter(n) > 0 ? quarter(n) : 1);

/** A clean copy built field by field. Every record that makes no sense goes to `bad`. */
function clean(raw, bad, { strict = false } = {}) {
  const out = blank();
  const records = (list, make) => {
    const ids = new Set();
    return (Array.isArray(list) ? list : []).flatMap((x) => {
      const entry = !x || typeof x !== 'object' || typeof x.id !== 'string' || !x.id || ids.has(x.id)
        ? 'an entry without its own number' : make(x);
      if (typeof entry === 'string') { bad(entry); return []; }
      ids.add(x.id);
      return [entry];
    });
  };
  out.foods = records(raw.foods, (f) => (!nameOf(f.name) ? 'a food without a name' : {
    id: f.id, name: nameOf(f.name), kind: KIND_IDS.includes(f.kind) ? f.kind : guess(f.name).kind,
    keeps: goodKeeps(f.keeps), usual: goodUsual(f.usual), hideRanOut: f.hideRanOut === true,
  }));
  const foods = new Set(out.foods.map((f) => f.id));
  out.batches = records(raw.batches, (b) => {
    if (!foods.has(b.foodId)) return 'a pack of a food that is missing';
    if (!isDay(b.on)) return 'a date that does not exist';
    if (!isAmount(b.left) || (b.put != null && !isAmount(b.put))) return 'an amount that makes no sense';
    if (strict && (quarter(b.left) !== b.left || (b.put != null && (quarter(b.put) !== b.put || b.put < b.left)))) {
      return 'an amount that makes no sense';
    }
    if (b.unit != null && !UNITS.includes(b.unit)) return 'a kind of pack it does not know';
    if (b.size != null && !goodSize(b.size)) return 'a size that makes no sense';
    const left = quarter(b.left);
    return { id: b.id, foodId: b.foodId, on: b.rough === true ? b.on.slice(0, 7) + '-01' : b.on, rough: b.rough === true, put: Math.max(left, quarter(b.put ?? left)), left,
      unit: b.unit ?? '', size: goodSize(b.size), place: text(b.place), note: text(b.note) };
  });
  const byBatch = new Map(out.batches.map((b) => [b.id, b]));
  out.log = records(raw.log, (l) => {
    if (!foods.has(l.foodId)) return 'a line about a food that is missing';
    if (!TYPES.includes(l.type) || !isTime(l.at)) return 'a line in the log without a date';
    if (!Number.isFinite(quarter(l.n)) || (l.type !== 'count' && l.n < 0)) return 'an amount that makes no sense';
    if (strict && (quarter(l.n) !== l.n || (l.type !== 'count' && l.n === 0))) return 'an amount that makes no sense';
    if (byBatch.get(l.batchId)?.foodId !== l.foodId) return 'a line about a pack that is missing';
    return { id: l.id, at: l.at, type: l.type, foodId: l.foodId, batchId: typeof l.batchId === 'string' ? l.batchId : null,
      n: quarter(l.n), unit: UNITS.includes(l.unit) ? l.unit : '' };
  });
  const s = raw.settings && typeof raw.settings === 'object' ? raw.settings : {};
  const c = s.count;
  out.settings = {
    sort: s.sort === 'name' ? 'name' : 'oldest',
    lastCount: isTime(s.lastCount) ? s.lastCount : null,
    count: c && isTime(c.startedAt) && Array.isArray(c.done) && Array.isArray(c.changes)
      ? { ...c, changes: c.changes.filter((x) => x && typeof x === 'object') } : null,
  };
  return out;
}

function read(key) {
  try { return localStorage.getItem(key); } catch { return null; }
}

export function load() {
  past = [];
  state = blank();
  trouble.newer = false;
  trouble.broken = '';
  try {
    localStorage.setItem('first-frost-check', '1');
    localStorage.removeItem('first-frost-check');
    trouble.unsaved = false;
  } catch { trouble.unsaved = true; }
  const raw = read(KEY);
  let hurt = '';
  if (raw != null) {
    try {
      const data = JSON.parse(raw);
      if (data?.version > 1) { trouble.newer = true; return state; }
      if (!data || !Array.isArray(data.foods) || !Array.isArray(data.batches)) throw new Error('shape');
      state = clean(data, () => { hurt = 'part'; });
    } catch { hurt = 'all'; }
  }
  if (hurt) {
    try {
      if (read(BROKEN) !== raw) { localStorage.setItem(BROKEN, raw); localStorage.removeItem(SEEN); }
    } catch { /* the original is still under its own key, and saving will report the trouble */ }
  }
  trouble.broken = read(BROKEN) != null && !read(SEEN) ? hurt || 'before' : '';
  return state;
}

export const get = () => state;
/** Extra to the design: what app.js shows above the screens. broken is '', 'all', 'part' or 'before'. */
export const health = () => ({ ...trouble });
export const brokenText = () => read(BROKEN) ?? '';
export const savedText = () => read(KEY) ?? '';
export function hideBroken() {
  trouble.broken = '';
  try { localStorage.setItem(SEEN, '1'); } catch { /* it will be shown again */ }
  tell();
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
const tell = () => [...listeners].forEach((fn) => fn());

function save() {
  if (trouble.newer) return;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
    trouble.unsaved = false;
  } catch { trouble.unsaved = true; }
}

/** Runs fn on a copy. When fn returns false nothing happened: no saving, no undo step. */
function change(fn, { settings = false } = {}) {
  if (trouble.newer) return false;
  const before = state;
  const draft = structuredClone(state);
  state = draft;
  let result;
  try { result = fn(draft); } catch (e) { state = before; throw e; }
  if (result === false) { state = before; return false; }
  past.push({ foods: before.foods, batches: before.batches, log: before.log, ...(settings && { settings: before.settings }) });
  if (past.length > 20) past.shift();
  save();
  tell();
  return result;
}
const write = (s, type, batch, n) => s.log.push({ id: newId(), at: new Date().toISOString(), type, foodId: batch.foodId, batchId: batch.id, n, unit: batch.unit });
const batchIn = (s, id) => s.batches.find((b) => b.id === id);
const foodIn = (s, id) => s.foods.find((f) => f.id === id);

export function putIn(items) {
  return change((s) => {
    const made = [];
    for (const item of items) {
      const name = nameOf(item.name);
      const n = quarter(item.n ?? 1);
      if (!name || !(n > 0)) continue;
      let food = findFood(s, name);
      if (!food) {
        food = { id: newId(), name, kind: KIND_IDS.includes(item.kind) ? item.kind : guess(name).kind, keeps: null, usual: 1, hideRanOut: false };
        s.foods.push(food);
      }
      food.hideRanOut = false;
      const known = isDay(item.on) && item.on <= today();
      const batch = { id: newId(), foodId: food.id, on: known ? item.on : today(), rough: known && item.rough === true, put: n, left: n,
        unit: UNITS.includes(item.unit) ? item.unit : '', size: goodSize(item.size), place: text(item.place), note: text(item.note) };
      if (batch.rough) batch.on = `${batch.on.slice(0, 7)}-01`;
      s.batches.push(batch);
      write(s, 'in', batch, n);
      made.push(batch.id);
    }
    return made.length ? made : false;
  }) || [];
}

export function take(batchId, n, { bin = false, usual = false } = {}) {
  const nothing = { took: 0, left: batchIn(state, batchId)?.left ?? 0, foodLeft: 0 };
  return change((s) => {
    const batch = batchIn(s, batchId);
    const took = batch ? Math.min(batch.left, quarter(n)) : 0;
    if (!(took > 0)) return false;
    batch.left -= took;
    if (usual && !bin) foodIn(s, batch.foodId).usual = took;
    write(s, bin ? 'bin' : 'out', batch, took);
    return { took, left: batch.left, foodLeft: batchesOf(s, batch.foodId).reduce((sum, b) => sum + b.left, 0) };
  }) || nothing;
}

export function putBack(logId) {
  return change((s) => {
    const line = s.log.find((l) => l.id === logId && (l.type === 'out' || l.type === 'bin'));
    const batch = line && batchIn(s, line.batchId);
    if (!batch) return false;
    batch.left = Math.min(batch.put, batch.left + line.n);
    s.log = s.log.filter((l) => l !== line);
    return true;
  });
}

export function setCount(foodId, unit, n) {
  return change((s) => {
    const all = s.batches.filter((b) => b.foodId === foodId && b.unit === unit);
    const live = batchesOf(s, foodId).filter((b) => b.unit === unit);
    let gap = Math.max(0, quarter(n)) - live.reduce((sum, b) => sum + b.left, 0);
    if (!gap || Number.isNaN(gap) || !all.length) return false;
    const newest = all.reduce((latest, b) => b.on >= latest.on ? b : latest);
    write(s, 'count', gap > 0 ? newest : live[0], gap);
    if (gap > 0) {
      newest.left += gap;
      newest.put = Math.max(newest.put, newest.left);
      foodIn(s, foodId).hideRanOut = false;
    } else {
      for (const b of live) {
        const less = Math.min(b.left, -gap);
        b.left -= less;
        gap += less;
      }
    }
    return true;
  });
}

export function editBatch(id, patch) {
  return change((s) => {
    const b = batchIn(s, id);
    if (!b) return false;
    if ('left' in patch && isAmount(patch.left)) b.left = quarter(patch.left);
    b.put = Math.max(b.put, b.left);
    if (UNITS.includes(patch.unit)) b.unit = patch.unit;
    if ('size' in patch) b.size = goodSize(patch.size);
    if (isDay(patch.on) && patch.on <= today()) b.on = patch.on;
    if ('rough' in patch) b.rough = patch.rough === true;
    if (b.rough) b.on = `${b.on.slice(0, 7)}-01`;
    if ('place' in patch) b.place = text(patch.place);
    if ('note' in patch) b.note = text(patch.note);
    return true;
  });
}

/** The batch was never there: it goes with its log lines, and its food too when that has no other batch. */
export function removeBatch(id) {
  return change((s) => {
    const batch = batchIn(s, id);
    if (!batch) return false;
    s.batches = s.batches.filter((b) => b !== batch);
    s.log = s.log.filter((l) => l.batchId !== id);
    if (!s.batches.some((b) => b.foodId === batch.foodId)) {
      s.foods = s.foods.filter((f) => f.id !== batch.foodId);
      s.log = s.log.filter((l) => l.foodId !== batch.foodId);
    }
    return true;
  });
}

/** False when the name is empty or belongs to another food: offer joinFoods then. */
export function editFood(id, patch) {
  return change((s) => {
    const f = foodIn(s, id);
    if (!f) return false;
    if ('name' in patch) {
      const name = nameOf(patch.name);
      if (!name || s.foods.some((o) => o !== f && findFood({ foods: [o] }, name))) return false;
      f.name = name;
    }
    if (KIND_IDS.includes(patch.kind)) f.kind = patch.kind;
    if ('keeps' in patch) f.keeps = goodKeeps(patch.keeps);
    if ('usual' in patch) f.usual = goodUsual(patch.usual);
    if ('hideRanOut' in patch) f.hideRanOut = patch.hideRanOut === true;
    return true;
  });
}

export function joinFoods(fromId, intoId) {
  return change((s) => {
    if (fromId === intoId || !foodIn(s, fromId) || !foodIn(s, intoId)) return false;
    for (const x of [...s.batches, ...s.log]) if (x.foodId === fromId) x.foodId = intoId;
    s.foods = s.foods.filter((f) => f.id !== fromId);
    return true;
  });
}

export function setSetting(name, value) {
  if (trouble.newer) return;
  state = { ...state, settings: { ...state.settings, [name]: value } };
  save();
  tell();
}

export function undo() {
  const before = past.pop();
  if (!before) return false;
  state = { ...state, ...before };
  save();
  tell();
  return true;
}

export const exportText = () => JSON.stringify({ app: 'first-frost', savedAt: new Date().toISOString(), ...state }, null, 1);

export function readCopy(source) {
  let data;
  try { data = JSON.parse(source); } catch { throw new Error("This file isn't a copy from First Frost."); }
  if (data?.app !== 'first-frost' || !Array.isArray(data.foods) || !Array.isArray(data.batches)) throw new Error("This file isn't a copy from First Frost.");
  if (data.version > 1) throw new Error('This copy comes from a newer First Frost than this one.');
  if (data.version !== 1 || !Array.isArray(data.log)) throw new Error('This copy is missing part of the list.');
  const next = clean(data, (why) => { throw new Error(`This copy is damaged. It has ${why}. Your list is still here.`); }, { strict: true });
  return { state: next, foods: foodsIn(next).length, packs: packCount(next), savedAt: isTime(data.savedAt) ? data.savedAt : null };
}

export function replaceAll(next) {
  const good = clean(next, () => {});
  return change((s) => { Object.assign(s, good); return true; }, { settings: true });
}

globalThis.addEventListener?.('storage', (e) => {
  if (e.key !== KEY && e.key !== null) return;
  load();
  tell();
});
