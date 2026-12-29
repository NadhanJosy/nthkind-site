// Which screen is open, the navigation, the notices above it and the shortcuts.
import * as store from './store.js';
import { today } from './model.js';
import { download, h, icon, undoNow } from './ui.js';
import * as freezer from './screens/freezer.js';
import * as putin from './screens/putin.js';
import * as food from './screens/food.js';
import * as count from './screens/count.js';
import * as log from './screens/log.js';

const root = document.getElementById('screen');
const notices = document.getElementById('notices');
const PLACES = [['#/', 'freezer', 'Freezer'], ['#/count', 'count', 'Count'], ['#/log', 'log', 'Log'], ['#/in', 'plus', 'Put in']];
let current = null;
let here = null;
let day = today();
let fresh = false; // going somewhere new, as opposed to back
const scrolls = new Map();

const links = PLACES.map(([href, pic, word]) => h('a', { href, class: href === '#/in' ? 'place strong' : 'place' }, icon(pic), h('span', null, word)));
document.querySelector('nav').append(...links);

function read(hash) {
  const [path, query = ''] = hash.replace(/^#\/?/, '').split('?');
  const [name, ...rest] = path.split('/');
  const text = new URLSearchParams(query).get('text');
  let id = rest.join('/');
  try { id = decodeURIComponent(id); } catch { /* an odd address is just an unknown food */ }
  if (name === 'in') return { screen: putin, place: '#/in', params: text ? { text } : {} };
  if (name === 'food') return { screen: food, place: '#/', params: { id } };
  if (name === 'count') return { screen: count, place: '#/count', params: {} };
  if (name === 'log') return { screen: log, place: '#/log', params: {} };
  return { screen: freezer, place: '#/', params: {} };
}

function open() {
  const first = here === null;
  if (!first) scrolls.set(here, scrollY);
  here = location.hash || '#/';
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  current?.destroy?.();
  current = null;
  root.replaceChildren();
  if (store.health().newer) { newer(); return; }
  const { screen, place, params } = read(here);
  links.forEach((a) => {
    const on = a.getAttribute('href') === place;
    if (on) a.setAttribute('aria-current', here.startsWith('#/food') ? 'true' : 'page'); else a.removeAttribute('aria-current');
  });
  document.title = 'First Frost';
  current = screen.mount(root, params);
  const title = root.querySelector('h1');
  title?.setAttribute('tabindex', '-1');
  if (first) return;
  scrollTo(0, fresh ? 0 : scrolls.get(here) ?? 0);
  fresh = false;
  title?.focus({ preventScroll: true });
}

export function go(hash) {
  fresh = true;
  if ((location.hash || '#/') === hash) open(); else location.hash = hash;
}

function newer() {
  document.title = 'First Frost';
  root.append(h('div', { class: 'wrap plain' },
    h('h1', null, 'This list needs a newer First Frost'),
    h('p', null, 'It was saved by a later version than this page. Nothing has been changed. Open the newest version to use it.'),
    h('div', { class: 'actions' },
      h('button', { type: 'button', class: 'button main', onclick: () => location.reload() }, 'Try again'),
      h('button', { type: 'button', class: 'button', onclick: () => download(`first-frost-${today()}.json`, store.savedText()) }, 'Save a copy'))));
}

function warn() {
  const { unsaved, broken } = store.health();
  const key = `${unsaved} ${broken}`;
  if (notices.dataset.key === key) return;
  notices.dataset.key = key;
  const notice = (words, ...buttons) => h('div', { class: 'notice', role: 'alert' }, h('p', null, words), h('div', { class: 'actions' }, buttons));
  const button = (word, onclick) => h('button', { type: 'button', class: 'button', onclick }, word);
  const BROKEN = {
    all: "The list saved in this browser couldn't be read, so this one starts empty. The old data is kept.",
    part: "Part of the list saved in this browser couldn't be read and is left out here. The old data is kept.",
    before: "An earlier list couldn't be read. Its data is still kept in this browser.",
  };
  notices.replaceChildren(...[
    unsaved && notice("This browser isn't saving your list. Save a copy before you close it.",
      button('Save a copy', () => download(`first-frost-${today()}.json`, store.exportText()))),
    broken && notice(BROKEN[broken], button('Download the old data', () => download(`first-frost-unread-${today()}.txt`, store.brokenText())),
      button('Hide this', store.hideBroken)),
  ].filter(Boolean));
}

const inField = (el) => el instanceof Element && (el.isContentEditable || el.matches('textarea, select, input:not([type=radio], [type=checkbox], [type=button])'));

addEventListener('click', (e) => {
  const a = e.target instanceof Element && e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
  // A link with class "back" returns to where the reader was. Any other starts at the top.
  if (a.getAttribute('href') !== (location.hash || '#/')) fresh = !a.matches('.back');
  else scrollTo(0, 0);
});

addEventListener('keydown', (e) => {
  if (e.defaultPrevented || inField(e.target) || document.querySelector('dialog[open]')) return;
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.key.toLowerCase() === 'z') {
    e.preventDefault();
    undoNow();
  } else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const find = document.getElementById('find');
    if (find) { e.preventDefault(); find.focus(); find.select(); }
  }
});

function refresh() {
  warn();
  if (store.health().newer) open(); else if (current) current.update(); else open();
}
const nextDay = () => { if (today() !== day) { day = today(); refresh(); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden) nextDay(); });
setInterval(nextDay, 60000);

store.load();
store.subscribe(refresh);
addEventListener('hashchange', open);
warn();
open();
