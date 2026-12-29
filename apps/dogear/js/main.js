import * as store from './store.js';
import { troubled } from './model.js';
import { h } from './ui.js';
import * as desk from './desk.js';
import * as practise from './practise.js';
import * as trouble from './trouble.js';
import { openBackup } from './keep.js';

const SCREENS = { '#/': [desk, 'Dogear'], '#/practise': [practise, 'Practise · Dogear'], '#/trouble': [trouble, 'Trouble · Dogear'] };
const view = document.getElementById('view'), header = document.getElementById('header');
const count = h('span', { class: 'header-count' });
const link = (route, text, extra) => h('a', { href: route }, h('span', null, text), extra);
const links = [link('#/', 'Cards'), link('#/trouble', 'Trouble', count)];
let leave = null, here = null;

header.append(h('nav', { 'aria-label': 'Dogear' },
  h('a', { href: '#/', class: 'header-name' }, h('span', null, 'Dogear')), links,
  h('button', { type: 'button', dataset: { do: 'backup' }, onclick: () => openBackup() }, 'Save a copy')));

function drawCount() {
  const n = troubled(store.cards()).length;
  count.replaceChildren(...n ? [String(n), h('span', { class: 'visually-hidden' }, n === 1 ? ' card' : ' cards')] : []);
  count.hidden = !n;
}

function show() {
  const route = location.hash || '#/';
  if (!SCREENS[route]) return location.replace('#/');
  if (route === here) return;
  const first = here === null;
  leave?.();
  document.querySelectorAll('dialog[open]').forEach(x => x.close());
  here = route;
  const [screen, title] = SCREENS[route];
  document.title = title;
  document.body.dataset.route = route.slice(2) || 'desk';
  header.hidden = screen === practise;
  links.forEach(x => x.getAttribute('href') === route ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  view.replaceChildren();
  scrollTo(0, 0);
  leave = screen.mount(view);
  if (!first && !view.contains(document.activeElement)) view.focus({ preventScroll: true });
}

await store.ready();
drawCount();
store.onChange(drawCount);
addEventListener('hashchange', show);
show();
