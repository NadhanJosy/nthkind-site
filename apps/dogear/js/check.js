// Judging an answer. Pure: nothing here knows about the screen or the saved data.

const OUTER = String.raw`[\s.,;:!?¡¿…·"'\x60´«»‹›„‚()\[\]{}\-–—。、，！？；：「」『』（）【】《》؟،؛।]+`;
const OUTSIDE = new RegExp(`^${OUTER}|${OUTER}$`, 'gu');
const ARTICLE = /^(?:to|the|an?) (?=.)/;
const SMALL = /^(?:\p{L}\p{M}*){1,3}(?: |')(?=.)/u;
const graphemes = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
const letters = text => graphemes ? Array.from(graphemes.segment(text), x => x.segment) : Array.from(text);

const tidy = text => String(text ?? '').normalize('NFC').trim().replace(/\s+/gu, ' ');

export function normal(text) {
  const plain = tidy(text).toLowerCase().replace(/[‘’ʼ′]/g, "'").replace(/[“”″]/g, '"');
  return plain.replace(OUTSIDE, '').trim();
}

// Without accents. Marks that make another letter (the voicing of kana, vowel signs of Hindi or Thai, й) stay.
const JOINED = { ß: 'ss', æ: 'ae', œ: 'oe', ø: 'o', ł: 'l', đ: 'd', ı: 'i' };
const bare = text => normal(text).normalize('NFD')
  .replace(/(?<!и)[\u0300-\u036f]|[\u0591-\u05bd\u05bf\u05c1\u05c2\u05c4\u05c5\u05c7\u064b-\u0652\u0670]/g, '')
  .replace(/[ßæœøłđı]/g, x => JOINED[x]).normalize('NFC');

const OPEN = '([{（【', CLOSE = ')]}）】';

function alternatives(text) {
  const signs = Array.from(text), found = [];
  const count = set => signs.filter(x => set.includes(x)).length;
  const balanced = count(OPEN) === count(CLOSE);
  let depth = 0, part = '';
  signs.forEach((x, i) => {
    if (balanced && OPEN.includes(x)) depth++;
    if (balanced && CLOSE.includes(x)) depth--;
    const inNumber = (x === ',' || x === '/') && /\d/.test(signs[i - 1] ?? '') && /\d/.test(signs[i + 1] ?? '');
    if (depth <= 0 && '/;,；，、،؛'.includes(x) && !inNumber) { found.push(part); part = ''; } else part += x;
  });
  return [...found, part].map(tidy).filter(Boolean);
}

export function choices(text) {
  const found = new Map();
  const add = x => { const clean = tidy(x); if (clean && !found.has(normal(clean))) found.set(normal(clean), clean); };
  const whole = tidy(text);
  for (const x of new Set([whole, ...alternatives(whole)])) {
    add(x);
    const parts = x.split(/[([{（【]([^)\]}）】]*)[)\]}）】]?/gu);
    if (parts.length === 1) continue;
    let forms = new Set([parts[0]]);
    for (let i = 1; i < parts.length; i += 2) {
      const next = new Set();
      for (const prefix of forms) {
        next.add((prefix + parts[i + 1]).replace(/\s+/gu, ' '));
        next.add((prefix + parts[i] + parts[i + 1]).replace(/\s+/gu, ' '));
      }
      forms = next;
    }
    for (const form of forms) if (normal(form)) add(form);
  }
  return [...found.values()];
}

const same = (a, b) => a === b || a.replace(ARTICLE, '') === b || a === b.replace(ARTICLE, '');

// Is this one of the accepted answers? Several of them at once, in any order, are as good as one.
function fits(said, forms) {
  const list = forms.map(normal), one = x => list.some(y => same(y, x));
  if (one(normal(said))) return true;
  const parts = alternatives(tidy(said));
  return parts.length > 1 && parts.every(x => one(normal(x)));
}

function distance(a, b) {
  a = Array.from(a); b = Array.from(b);
  let before = [], row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row; row = next;
  }
  return row[b.length];
}

function oneEdit(wanted, given) {
  let a = letters(wanted), b = letters(given);
  if (a.length > b.length) [a, b] = [b, a];
  if (b.length - a.length > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  if (a.length < b.length) return a.slice(i).every((x, j) => x === b[i + j + 1]);
  if (i === a.length) return false;
  if (a.slice(i + 1).every((x, j) => x === b[i + j + 1])) return true;
  return a[i] === b[i + 1] && a[i + 1] === b[i] &&
    a.slice(i + 2).every((x, j) => x === b[i + j + 2]);
}

function nearest(list, said, first) {
  let best = first ?? '', top = .5;
  if (said.length > 300) return best;
  for (const x of list) {
    const text = normal(x).slice(0, 300), close = 1 - distance(text, said) / Math.max(text.length, said.length, 1);
    if (close > top || (close === 1 && top === 1 && x.length < best.length)) { best = x; top = close; }
  }
  return best;
}

export function judge(card, show, said, allCards = []) {
  const side = show === 'word' ? 'meaning' : 'word', list = choices(card[side]), text = normal(said);
  const best = nearest(list, text, alternatives(tidy(card[side]))[0]), done = (got, why = '', other = null) => ({ got, with: other, why, best });
  if (text && fits(said, list)) return done('right');
  if (!text) return done('missed');

  const others = allCards.filter(x => x.id !== card.id && fits(said, choices(x[side])));
  if (others.length) {
    const mine = choices(card[show]).map(normal);
    if (others.some(x => choices(x[show]).some(y => mine.some(z => same(z, normal(y)))))) return done('slip', 'same-meaning');
    return done('missed', '', (others.find(x => x.set === card.set) ?? others[0]).id);
  }

  const plain = bare(said), forms = list.map(x => [x, bare(x)]);
  const hit = test => forms.find(([, x]) => test(x));
  const found = (match, got, why) => ({ got, with: null, why, best: match[0] });
  let match = hit(x => same(x, plain));
  if (match) return found(match, 'right', 'accent');
  match = hit(x => (x.match(/\p{L}/gu) ?? []).length >= 5 && oneEdit(x, plain));
  if (match) return found(match, 'slip', 'letter');
  const tail = plain.replace(SMALL, '');
  match = hit(x => { const end = x.replace(SMALL, ''); return end === tail && (end !== x || tail !== plain); });
  if (match) return found(match, 'slip', 'small-word');
  return done('missed');
}

export function diff(said, best) {
  const a = letters(tidy(said)), b = letters(tidy(best)), key = x => x.toLowerCase().replace(/[‘’]/g, "'");
  if (!a.length || !b.length || a.length > 300 || b.length > 300) return null;
  const table = Array.from({ length: a.length + 1 }, () => new Uint16Array(b.length + 1));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--) {
    table[i][j] = key(a[i]) === key(b[j]) ? table[i + 1][j + 1] + 1 : Math.max(table[i + 1][j], table[i][j + 1]);
  }
  if (2 * table[0][0] < (a.length + b.length) / 2) return null;
  const parts = [], add = (text, kind) => { const last = parts.at(-1); if (last?.kind === kind) last.text += text; else parts.push({ text, kind }); };
  let i = 0, j = 0;
  while (i < a.length || j < b.length) {
    if (i < a.length && j < b.length && key(a[i]) === key(b[j])) { add(b[j], 'same'); i++; j++; }
    else if (i < a.length && (j === b.length || table[i + 1][j] >= table[i][j + 1])) add(a[i++], 'extra');
    else add(b[j++], 'lacking');
  }
  return parts;
}

export function tooLong(card, show) {
  const text = tidy(card[show === 'word' ? 'meaning' : 'word']);
  return Array.from(text).length > 40 || text.split(' ').length > 6;
}
