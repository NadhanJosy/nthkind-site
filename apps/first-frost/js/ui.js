// Small building blocks shared by every screen.
import { undo as undoLast } from './store.js';
import { num } from './model.js';

const add = (el, children) => {
  for (const c of children.flat(Infinity)) if (c != null && c !== false && c !== true) el.append(c);
  return el;
};

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || (value === false && !key.startsWith('aria-'))) continue;
    if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else if (key === 'dataset') for (const [k, v] of Object.entries(value)) { if (v != null) el.dataset[k] = v; }
    else if (key === 'style' && typeof value === 'object') for (const [k, v] of Object.entries(value)) el.style.setProperty(k, v);
    else if (key === 'value' || key === 'checked') continue;
    else el.setAttribute(key === 'className' ? 'class' : key, value === true ? (key.startsWith('aria-') ? 'true' : '') : value);
  }
  add(el, children);
  // After the options of a select exist, and after min and max.
  if (props?.value != null) el.value = props.value;
  if (props?.checked) el.checked = true;
  return el;
}

const ICONS = {
  freezer: 'M6 3h12a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM5 10h14M9 6v1.5M9 13v3',
  count: 'M5 6v12M9 6v12M13 6v12M17 6v12M3 15.5 19.5 8.5',
  log: 'M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  back: 'M14.5 5.5 8 12l6.5 6.5',
  close: 'M6 6l12 12M18 6 6 18',
  search: 'M10.5 4a6.5 6.5 0 1 1 0 13 6.5 6.5 0 0 1 0-13zM15.5 15.5 20 20',
  edit: 'M4 20l1-4L16 5l3 3L8 19l-4 1zM14 7l3 3',
  bin: 'M4 7h16M9 7V4h6v3M6.5 7l1 13h9l1-13M10 11v5M14 11v5',
  print: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z',
};
export function icon(name) {
  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  for (const [k, v] of Object.entries({ class: 'icon', viewBox: '0 0 24 24', width: 24, height: 24, 'aria-hidden': 'true', focusable: 'false' })) svg.setAttribute(k, v);
  const path = document.createElementNS(NS, 'path');
  path.setAttribute('d', ICONS[name] ?? '');
  svg.append(path);
  return svg;
}

/** Extra to the design: gives the browser a text file to save. */
export function download(name, body) {
  const url = URL.createObjectURL(new Blob([body], { type: 'application/json' }));
  const a = h('a', { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 10000);
}

let hide = null;
export function toast(text, { undo = false, action = null } = {}) {
  hide?.();
  const place = document.getElementById('toast');
  const from = document.activeElement;
  let timer = 0;
  const gone = () => {
    clearTimeout(timer);
    const held = box.contains(document.activeElement);
    box.remove();
    if (hide === gone) hide = null;
    if (held) (from?.isConnected && from !== document.body ? from : document.querySelector('#screen h1'))?.focus({ preventScroll: true });
  };
  let hovered = false;
  let focused = false;
  const wait = () => {
    clearTimeout(timer);
    if (!hovered && !focused) timer = setTimeout(gone, 8000);
  };
  const press = (label, run) => h('button', { type: 'button', class: 'toast-act', onclick: () => { gone(); run(); } }, label);
  const box = h('div', {
    class: 'toast',
    onpointerenter: () => { hovered = true; wait(); },
    onpointerleave: () => { hovered = false; wait(); },
    onfocusin: () => { focused = true; wait(); },
    onfocusout: (e) => { focused = box.contains(e.relatedTarget); wait(); },
  },
    h('span', { class: 'toast-text' }, text),
    undo && press('Undo', undoNow),
    action && press(action.label, action.run));
  place.replaceChildren(box);
  hide = gone;
  wait();
}

/** Extra to the design: undo with a word about it, used by the message and by Ctrl+Z. */
export function undoNow() {
  toast(undoLast() ? 'Undone.' : 'There is nothing to undo.');
}

export function sheet({ title, body, onClose }) {
  const id = `sheet-${Math.random().toString(36).slice(2)}`;
  const from = document.activeElement;
  let closed = false;
  const close = () => {
    if (closed) return;
    closed = true;
    dialog.close();
    dialog.remove();
    (from?.isConnected && from !== document.body ? from : document.querySelector('#screen h1'))?.focus({ preventScroll: true });
    onClose?.();
  };
  let downOutside = false;
  const dialog = h('dialog', {
    class: 'sheet', 'aria-labelledby': id,
    oncancel: (e) => { if (e.target === dialog) { e.preventDefault(); close(); } },
    onclose: () => close(),
    onpointerdown: (e) => { downOutside = e.target === dialog; },
    onclick: (e) => { if (downOutside && e.target === dialog) close(); },
  }, h('div', { class: 'sheet-in' },
    h('div', { class: 'sheet-head' }, h('h2', { id }, title),
      h('button', { type: 'button', class: 'button icon-only quiet', 'aria-label': 'Close', onclick: close }, icon('close'))),
    h('div', { class: 'sheet-body' }, body)));
  document.body.append(dialog);
  dialog.showModal();
  return { close };
}

/** Reads 2, 1.5, 1,5, ½, 1½ and 1 1/2. NaN when it is none of these. */
export function readNum(written) {
  const s = String(written).trim().replace(',', '.').replace(/\s*([¼½¾])/, (_, c) => ` ${{ '¼': '1/4', '½': '1/2', '¾': '3/4' }[c]}`).trim();
  const m = /^(?:(\d+(?:\.\d*)?|\.\d+)(?:\s+|$))?(?:([123])\/([24]))?$/.exec(s);
  return !s || !m ? NaN : Math.round((Number(m[1] ?? 0) + (m[2] ? m[2] / m[3] : 0)) * 4) / 4;
}

export function stepper({ value, min = 0, max = Infinity, step = 1, label, onChange }) {
  let now = value;
  const fit = (n) => Math.min(max, Math.max(min, n));
  const show = () => {
    field.value = num(now);
    less.setAttribute('aria-disabled', String(now <= min));
    more.setAttribute('aria-disabled', String(now >= max));
  };
  const set = (n) => {
    const next = fit(n);
    const moved = next !== now;
    now = next;
    show();
    if (moved) onChange?.(now);
  };
  const field = h('input', {
    type: 'text', inputmode: 'decimal', autocomplete: 'off', 'aria-label': label,
    onfocus: () => field.select(),
    onchange: () => { const n = readNum(field.value); if (Number.isNaN(n)) show(); else set(n); },
    onkeydown: (e) => {
      const up = { ArrowUp: step, ArrowDown: -step }[e.key];
      if (up) { e.preventDefault(); set(now + up); field.select(); }
    },
  });
  const less = h('button', { type: 'button', 'aria-label': `Less, ${label}`, onclick: () => set(now - step) }, icon('minus'));
  const more = h('button', { type: 'button', 'aria-label': `More, ${label}`, onclick: () => set(now + step) }, icon('plus'));
  const el = h('div', { class: 'stepper', role: 'group', 'aria-label': label }, less, field, more);
  Object.defineProperty(el, 'value', { get: () => now, set: (n) => { now = fit(n); show(); } });
  show();
  return el;
}
