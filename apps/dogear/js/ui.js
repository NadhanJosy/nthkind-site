// Small helpers for the screen. The person's text only ever goes in as text.
import { cards } from './store.js';
import { setsOf } from './model.js';

const byId = id => document.getElementById(id);
let count = 0;

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props ?? {})) {
    if (value == null || value === false) continue;
    if (key === 'dataset') Object.entries(value).forEach(([k, v]) => { if (v != null) el.dataset[k] = v; });
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? '' : value);
  }
  if (props?.value != null && 'value' in el) el.value = props.value;
  el.append(...children.flat(Infinity).filter(x => x != null && x !== false && x !== true));
  if (tag === 'select' && props?.value != null) el.value = props.value;
  return el;
}

// Everything outside an open dialog is out of reach, so messages move into it while it is open.
function placeSignals() {
  const home = [...document.querySelectorAll('dialog[open]')].at(-1) ?? document.body;
  if (byId('signals').parentNode !== home) home.append(byId('signals'));
}

export function dialog(title, content, { wide = false, onClose } = {}) {
  const opener = document.activeElement, id = `dialog-${++count}`;
  let open = true;
  const close = () => {
    if (!open) return;
    open = false;
    onClose?.();
    if (el.open) el.close();
    if (el.contains(byId('signals'))) document.body.append(byId('signals'));
    el.remove();
    const again = opener?.isConnected ? opener : opener?.dataset?.id && document.querySelector(`.card[data-id="${CSS.escape(opener.dataset.id)}"]`);
    (again && again !== document.body ? again : byId('view')).focus();
  };
  const el = h('dialog', { class: wide ? 'dialog wide' : 'dialog', 'aria-labelledby': id, onclose: close },
    h('div', { class: 'dialog-top' }, h('h2', { id }, title), h('button', { type: 'button', class: 'btn quiet', onclick: close }, 'Close')),
    h('div', { class: 'dialog-body' }, content));
  document.body.append(el);
  el.showModal();
  placeSignals();
  return { el, close };
}

export function say(text) {
  placeSignals();
  const live = byId('live');
  live.textContent = '';
  setTimeout(() => { live.textContent = text; }, 60);
}

let lasting = null, dismiss = () => {};

export function toast(text, options = {}) {
  const one = { ...options, text };
  if (one.stay) lasting = one;
  say(text);
  showToast(one);
}

function showToast(one) {
  dismiss();
  placeSignals();
  let timer;
  const close = () => {
    clearTimeout(timer);
    if (box.contains(document.activeElement)) byId('view').focus();
    box.remove();
    dismiss = () => {};
  };
  const end = () => { close(); if (one === lasting) lasting = null; else if (lasting) showToast(lasting); };
  const pause = () => clearTimeout(timer), run = () => { pause(); if (!one.stay) timer = setTimeout(end, 7000); };
  const box = h('div', { class: 'toast', onmouseenter: pause, onmouseleave: run, onfocusin: pause, onfocusout: run },
    h('p', { dir: 'auto' }, one.text),
    one.action && h('button', { type: 'button', onclick: () => { end(); one.onAction?.(); } }, one.action),
    h('button', { type: 'button', class: 'toast-close', 'aria-label': 'Close this message', onclick: end }, '×'));
  byId('toast').replaceChildren(box);
  dismiss = close;
  run();
}

export function choice(label, options, value, onPick) {
  const name = `choice-${++count}`;
  return h('fieldset', { class: 'choice' }, h('legend', null, label), h('div', { class: 'choice-row' }, options.map(([key, text]) =>
    h('label', null, h('input', { type: 'radio', name, value: String(key), checked: key === value, onchange: () => onPick(key) }), h('span', null, text)))));
}

export function setPicker(value, onPick) {
  const NEW = '\n', el = h('div', { class: 'set-picker' });
  let current = value ?? '';
  const pick = x => { current = x; onPick(x); };
  const list = focus => {
    const names = setsOf([...cards(), { set: current }]);
    const select = h('select', { name: 'set', value: current, onchange: () => select.value === NEW ? write() : pick(select.value) },
      h('option', { value: '' }, 'No set'), names.map(x => h('option', { value: x, dir: 'auto' }, x)), h('option', { value: NEW }, 'New set…'));
    el.replaceChildren(h('label', { class: 'field' }, h('span', null, 'Set'), select));
    if (focus) select.focus();
  };
  const write = () => {
    const before = current;
    const settle = focus => {
      const text = input.value.trim(), known = setsOf(cards()).find(x => x.toLowerCase() === text.toLowerCase());
      input.onblur = null;
      pick(known ?? text);
      list(focus);
    };
    const input = h('input', { name: 'new-set', dir: 'auto', autocomplete: 'off', maxlength: 60, placeholder: 'Chapter 3', oninput: () => pick(input.value.trim()),
      onkeydown: e => {
        if (e.isComposing || (e.key !== 'Enter' && e.key !== 'Escape')) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.key === 'Escape') input.value = before;
        settle(true);
      } });
    input.onblur = () => settle(false);
    el.replaceChildren(h('label', { class: 'field' }, h('span', null, 'Name of the new set'), input));
    input.focus();
  };
  list();
  return el;
}

export function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type })), link = h('a', { href: url, download: name, hidden: true });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

export function go(route) { location.hash = '#/' + route.replace(/^#?\/?/, ''); }
