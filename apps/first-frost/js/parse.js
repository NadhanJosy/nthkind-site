import { guess } from './kinds.js';
import { UNITS } from './store.js';

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function parsePutIn(text, todayDay) {
  return text.split(/\n|;/).flatMap((raw, line) => {
    let name = raw.trim();
    if (!name) return [];
    const count = /^(\d+(?:\.\d+)?)\s+(.+)$/.exec(name);
    let n = null;
    let unit = null;
    let on = null;
    let rough = false;
    if (count) {
      n = Number(count[1]);
      name = count[2];
      const first = name.split(/\s+/)[0].toLowerCase();
      unit = UNITS.slice(1).find((u) => [u, u + 's', u === 'box' ? 'boxes' : u === 'loaf' ? 'loaves' : ''].includes(first));
      if (unit) name = name.slice(first.length).trim().replace(/^of\s+/i, '');
    }
    const date = /,\s*([a-z]+)(?:\s+(\d{4}))?$/i.exec(name);
    const month = date && MONTHS.findIndex((m) => [m.toLowerCase(), m.slice(0, 3).toLowerCase()].includes(date[1].toLowerCase()));
    if (date && (date[1].toLowerCase() === 'today' || month >= 0)) {
      name = name.slice(0, date.index).trim();
      if (month >= 0) {
        const monthDay = String(month + 1).padStart(2, '0') + '-01';
        const year = date[2] ?? (todayDay.slice(5) < monthDay ? Number(todayDay.slice(0, 4)) - 1 : todayDay.slice(0, 4));
        on = `${year}-${monthDay}`;
        rough = true;
      } else on = todayDay;
    }
    name = name && name[0].toUpperCase() + name.slice(1);
    const ok = /\p{L}/u.test(name) && (n == null || Number.isSafeInteger(Math.round(n * 4)) && Math.round(n * 4) > 0) && (!on || on <= todayDay);
    const kind = guess(name).kind;
    return [{ line, raw, ok, name, n: n ?? 1, unit: unit ?? (count ? '' : kind === 'meal' ? 'portion' : 'pack'), size: null, on, rough }];
  });
}
