// Facts about cards. Pure: every one is worked out from the tries, nothing is stored twice.
import { normal } from './check.js';

const DAY = 864e5, REST = [1, 3, 7, 16, 35];
const firsts = card => card.tries.filter(x => !x.again);

function replay(card) {
  let fold = 0, peak = 0;
  for (const x of firsts(card)) {
    if (x.got === 'missed') fold = Math.min(5, fold + 1);
    if (x.got === 'right') fold = Math.max(0, fold - 1);
    peak = Math.max(peak, fold);
  }
  return { fold, peak };
}

function rightRun(tries) {
  let n = 0;
  while (n < tries.length && tries[tries.length - 1 - n].got === 'right') n++;
  return n;
}

export const foldOf = card => replay(card).fold;
export const peakFold = card => replay(card).peak;
export const isNew = card => card.tries.length === 0;
export const lastSeen = card => card.tries.at(-1)?.at ?? 0;

export function missLine(card) {
  if (isNew(card)) return 'Not practised yet';
  const tries = firsts(card), latest = tries.slice(-8), missed = latest.filter(x => x.got === 'missed').length;
  if (missed) return latest.length === 1 ? 'Missed the first time' : `Missed ${missed} of the last ${latest.length}`;
  const run = rightRun(tries);
  return run > 1 ? `Right the last ${run} times` : run ? 'Right last time' : 'Almost right last time';
}

const missesWritten = card => card.tries.filter(x => x.got === 'missed' && x.said.trim());

export function wrongs(card) {
  const found = new Map();
  for (const x of missesWritten(card)) {
    const key = normal(x.said), old = found.get(key);
    found.set(key, { said: x.said, count: (old?.count ?? 0) + 1, last: x.at, with: x.with ?? old?.with ?? null });
  }
  return [...found.values()].sort((a, b) => b.count - a.count || b.last - a.last);
}

export function mixups(cards) {
  const known = new Map(cards.map(x => [x.id, x])), pairs = new Map();
  for (const card of cards) for (const x of missesWritten(card)) {
    const other = known.get(x.with);
    if (!other || other === card) continue;
    const key = JSON.stringify([card.id, other.id].sort());
    const pair = pairs.get(key) ?? { a: card, b: other, count: 0, last: 0, said: [] };
    pair.count++;
    pair.last = Math.max(pair.last, x.at);
    if (!pair.said.some(y => normal(y) === normal(x.said))) pair.said.push(x.said);
    pairs.set(key, pair);
  }
  return [...pairs.values()].sort((a, b) => b.count - a.count || b.last - a.last);
}

export function byTrouble(cards) {
  const lastMiss = card => card.tries.findLast(x => x.got === 'missed')?.at ?? 0;
  return cards.map(card => ({ card, fold: foldOf(card), miss: lastMiss(card) }))
    .sort((a, b) => b.fold - a.fold || b.miss - a.miss || b.card.made - a.card.made).map(x => x.card);
}

export const troubled = cards => byTrouble(cards.filter(x => foldOf(x) >= 2));

export const setsOf = cards => [...new Set(cards.map(x => x.set).filter(Boolean))]
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' }));

function shuffle(list, random) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function planRound(spec, cards, prefs, now = Date.now(), random = Math.random) {
  const pool = spec.set ? cards.filter(x => x.set === spec.set) : [...cards], known = new Map(pool.map(x => [x.id, x]));
  const named = [...new Set(spec.ids ?? [])].map(id => known.get(id)).filter(Boolean);
  const unseen = (a, b) => lastSeen(a) - lastSeen(b);
  const fold = new Map(pool.map(x => [x, foldOf(x)]));
  let chosen;

  if (spec.kind === 'pair') {
    const three = named.flatMap(x => named.length > 1 ? [x, x, x] : [x]);
    const running = list => list.some((x, i) => i > 1 && x === list[i - 1] && x === list[i - 2]);
    for (let n = 0; n < 20 && (n === 0 || running(three)); n++) shuffle(three, random);
    chosen = running(three) ? [...named, ...named, ...named] : three;
  } else if (spec.kind === 'picked') {
    chosen = shuffle(named, random);
  } else if (spec.kind === 'folded') {
    chosen = shuffle(pool.filter(x => fold.get(x)), random);
  } else {
    const size = prefs.size || pool.length, taken = new Set();
    const take = (list, most) => list.filter(x => !taken.has(x)).slice(0, Math.max(0, Math.min(most, size - taken.size))).forEach(x => taken.add(x));
    const rested = card => {
      const run = rightRun(firsts(card));
      return now - lastSeen(card) >= (run ? REST[Math.min(run, 5) - 1] * DAY : 0);
    };
    take(pool.filter(x => fold.get(x)).sort((a, b) => fold.get(b) - fold.get(a) || unseen(a, b)), Math.ceil(size / 2));
    take(pool.filter(isNew).sort((a, b) => b.made - a.made), Math.ceil(size / 3));
    take(pool.filter(x => !isNew(x) && !fold.get(x) && rested(x)).sort(unseen), size);
    take([...pool].sort(unseen), size);
    chosen = shuffle([...taken], random);
  }

  const shown = new Map(), counts = { folded: 0, fresh: 0, check: 0 };
  const queue = chosen.map(card => {
    const again = shown.has(card), last = shown.get(card) ?? card.tries.at(-1)?.show ?? 'meaning';
    const show = prefs.show === 'both' ? (last === 'word' ? 'meaning' : 'word') : prefs.show;
    shown.set(card, show);
    counts[fold.get(card) ? 'folded' : isNew(card) ? 'fresh' : 'check']++;
    return { card: card.id, show, again };
  });
  return { queue, counts };
}
