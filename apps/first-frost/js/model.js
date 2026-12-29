// Questions about the list, and the words for the answers. Nothing here changes anything.
import { keepsFor, wordsOf } from './kinds.js';

const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const two = (n) => String(n).padStart(2, '0');
const parts = (day) => day.split('-').map(Number);
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

export function today() {
  const d = new Date();
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

export function addMonths(day, n) {
  const [y, m, d] = parts(day);
  const at = y * 12 + m - 1 + n;
  const year = Math.floor(at / 12);
  const month = at - year * 12;
  const end = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return `${String(year).padStart(4, '0')}-${two(month + 1)}-${two(Math.min(d, end))}`;
}

export function daysSince(day) {
  const utc = (x) => { const [y, m, d] = parts(x); return Date.UTC(y, m - 1, d); };
  return Math.max(0, Math.round((utc(today()) - utc(day)) / 864e5));
}

/** What is left of one food, oldest first. Batches of one day keep the order they were written in. */
export const batchesOf = (state, foodId) => state.batches.filter((b) => b.foodId === foodId && b.left > 0)
  .sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));

const byName = new Intl.Collator('en', { sensitivity: 'base', numeric: true });

export function foodsIn(state, sort = 'oldest') {
  const place = new Map(state.batches.map((b, i) => [b.id, i]));
  const groups = new Map();
  for (const batch of state.batches) {
    if (batch.left <= 0) continue;
    if (!groups.has(batch.foodId)) groups.set(batch.foodId, []);
    groups.get(batch.foodId).push(batch);
  }
  const list = state.foods.filter((f) => groups.has(f.id)).map((food) => {
    const batches = groups.get(food.id).sort((a, b) => (a.on < b.on ? -1 : a.on > b.on ? 1 : 0));
    return { food, batches, oldest: batches[0] };
  });
  return list.sort((a, b) => (sort === 'name' && byName.compare(a.food.name, b.food.name))
    || (a.oldest.on < b.oldest.on ? -1 : a.oldest.on > b.oldest.on ? 1 : place.get(a.oldest.id) - place.get(b.oldest.id)));
}

const same = (name) => wordsOf(name).join('') || String(name).trim().toLowerCase();
export function findFood(state, name) {
  const key = same(name);
  return key ? state.foods.find((f) => same(f.name) === key) ?? null : null;
}

export function num(n) {
  const quarters = Math.round(Math.abs(n) * 4);
  const whole = Math.floor(quarters / 4);
  const rest = ['', '¼', '½', '¾'][quarters % 4];
  return (n < 0 && quarters ? '−' : '') + (whole || !rest ? whole : '') + rest;
}

const PLURAL = { box: 'boxes', loaf: 'loaves' };
const unitWord = (n, unit) => (n > 0 && n <= 1 ? unit : PLURAL[unit] ?? `${unit}s`);
export const amount = (n, unit) => (unit ? `${num(n)} ${unitWord(n, unit)}` : num(n));
export const amountOf = (n, unit, name) => (unit ? `${amount(n, unit)} of ${name}` : `${num(n)} ${name}`);

export function foodAmount(batches) {
  const sums = new Map();
  for (const b of batches) sums.set(b.unit, (sums.get(b.unit) ?? 0) + b.left);
  if (!sums.size) return '0';
  return [...sums].map(([unit, n]) => (unit || sums.size === 1 ? amount(n, unit) : `${num(n)} loose`)).join(' + ');
}

const FAMILY = { g: ['g', 1], kg: ['g', 1000], ml: ['ml', 1], l: ['ml', 1000], oz: ['oz', 1], lb: ['oz', 16] };
const LARGE = { g: ['kg', 1000], ml: ['l', 1000], oz: ['lb', 16] };
export function totalSize(batches) {
  let family = '';
  let sum = 0;
  for (const b of batches) {
    const [name, times] = (b.size && FAMILY[b.size.u]) || [];
    if (!name || (family && family !== name)) return '';
    family = name;
    sum += b.left * b.size.n * times;
  }
  if (!family) return '';
  const [big, each] = LARGE[family];
  const round = (x, places) => String(Number(x.toFixed(places)));
  return sum >= each ? `${round(sum / each, 2)} ${big}` : `${round(sum, 1)} ${family}`;
}

export const packCount = (state) => state.batches.reduce((n, b) => n + (b.left > 0 ? (b.unit ? Math.ceil(b.left) : 1) : 0), 0);

export function dayText(on, rough = false, long = false) {
  const [y, m, d] = parts(on);
  const year = long || y !== new Date().getFullYear() ? ` ${y}` : '';
  return `${rough ? '' : `${d} `}${MONTH[m - 1]}${year}`;
}

export function ageText(on, rough = false) {
  const days = daysSince(on);
  const [y, m, d] = parts(on);
  const [ty, tm, td] = parts(today());
  const months = Math.max(0, (ty - y) * 12 + tm - m - (!rough && td < d ? 1 : 0));
  if (rough && !months) return 'this month';
  if (!days) return 'today';
  const about = rough ? 'about ' : '';
  if (!rough && days < 14) return count(days, 'day');
  if (!rough && months < 2) return count(Math.floor(days / 7), 'week');
  if (months < 12) return about + count(months, 'month');
  const rest = months % 12;
  return about + count((months - rest) / 12, 'year') + (rest ? ` ${count(rest, 'month')}` : '');
}

export const frostLevel = (on) => Math.min(7, Math.floor(8 * (Math.min(daysSince(on), 365) / 365) ** 0.6));

export const bestUntil = (food, batch) => addMonths(batch.on, keepsFor(food));
export const isLate = (food, batch) => today() > bestUntil(food, batch);
