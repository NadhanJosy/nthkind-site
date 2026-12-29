import * as store from '../store.js';
import { ageText, amountOf, dayText, foodAmount, foodsIn, isLate, num, packCount, totalSize } from '../model.js';
import { KINDS } from '../kinds.js';
import { h, icon, toast } from '../ui.js';
import { onNarrow, renderShelf } from '../shelf.js';
import { hero, settle, takeMotion } from '../frost.js';
import { mount as putIn } from './putin.js';

const labelFor = new Map(KINDS.map(({ id, label }) => [id, label]));
const foodLink = (food) => `#/food/${encodeURIComponent(food.id)}`;
const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const key = (text) => text.toLocaleLowerCase().trim();

function matches({ food, batches }, query) {
  return [food.name, labelFor.get(food.kind), ...batches.flatMap(({ place, note }) => [place, note])]
    .some((value) => key(value).includes(query));
}

function takeButton(entry, shelf, pack) {
  const { food, oldest } = entry;
  const n = Math.min(food.usual, oldest.left);
  const date = dayText(oldest.on, oldest.rough);
  return h('button', {
    type: 'button', class: 'button main take', 'aria-label': `Take ${amountOf(n, oldest.unit, food.name)} from ${date}`,
    onclick: () => takeMotion(shelf, pack, () => {
      const result = store.take(oldest.id, n);
      if (!result.took) return;
      const words = result.foodLeft
        ? `Took ${amountOf(result.took, oldest.unit, food.name)}. Look for ${date}. ${num(result.foodLeft)} left.`
        : `That was the last of the ${food.name}.`;
      toast(words, { undo: true });
    }),
  }, `Take ${num(n)}`);
}

function nextOut(entry) {
  const { food, batches, oldest } = entry;
  const block = hero(food, oldest);
  const shelf = h('div', { class: 'next-ice', dataset: { batch: oldest.id } }, block);
  return h('section', { class: 'next-out', dataset: { food: food.id }, 'aria-label': 'Next out' },
    shelf,
    h('div', { class: 'next-info' },
      h('div', { class: 'first-in' }, h('span', { class: 'lamp', 'aria-hidden': 'true' }), 'First in'),
      h('h2', { class: 'next-name' }, food.name),
      h('p', { class: 'soft' }, `${foodAmount(batches)} left, in since ${dayText(oldest.on, oldest.rough)}`),
      isLate(food, oldest) && h('p', { class: 'late' }, 'Past its best'),
      h('div', { class: 'actions' }, takeButton(entry, shelf, block), h('a', { class: 'button quiet', href: foodLink(food) }, 'All of it'))));
}

function row(entry) {
  const { food, batches, oldest } = entry;
  const size = totalSize(batches);
  const shelf = renderShelf(food, batches);
  return h('article', { class: 'freezer-row', dataset: { food: food.id } },
    h('div', { class: 'row-info' },
      h('h2', null, h('a', { class: 'food-name', href: foodLink(food) }, food.name)),
      h('p', { class: 'row-amount' }, foodAmount(batches), size && `, ${size}`),
      h('p', { class: 'soft row-age' }, `oldest ${ageText(oldest.on, oldest.rough)}`,
        isLate(food, oldest) && h('span', { class: 'late' }, ' · Past its best'))),
    h('a', { class: 'row-shelf', href: foodLink(food), tabindex: '-1', 'aria-label': `See packs of ${food.name}` }, shelf),
    takeButton(entry, shelf, shelf.querySelector('.pack')));
}

function focusSaved(list, active, oldEntries) {
  const entry = active?.closest('[data-food]');
  if (!entry) return;
  const newEntries = [...list.querySelectorAll('[data-food]')];
  const same = newEntries.find((e) => e.dataset.food === entry.dataset.food);
  const fallback = newEntries[Math.min(oldEntries.indexOf(entry), newEntries.length - 1)];
  const selector = active.matches('.take') ? '.take' : 'a';
  ((same ?? fallback)?.querySelector(selector) ?? list.closest('.s-freezer')?.querySelector('h1'))?.focus({ preventScroll: true });
}

export function mount(root) {
  document.title = 'Freezer, First Frost';
  const screen = h('div', { class: 'wrap s-freezer' });
  root.append(screen);
  let embedded = null;
  let mode = '';
  let lateOnly = false;
  const summary = h('h1', { tabindex: '-1' });
  const late = h('button', { type: 'button', class: 'button quiet late-filter', onclick: () => { lateOnly = !lateOnly; update(); } });
  const heading = h('div', { class: 'freezer-heading' }, summary, late);
  const find = h('input', { id: 'find', type: 'search', placeholder: 'Find food', 'aria-label': 'Find', oninput: update });
  const search = h('label', { class: 'find-field', for: 'find' }, icon('search'), h('span', null, 'Find'), find);
  const sorts = [['oldest', 'Oldest first'], ['name', 'By name']].map(([sort, label]) =>
    h('button', { type: 'button', dataset: { sort }, onclick: () => store.setSetting('sort', sort) }, label));
  const tools = h('div', { class: 'freezer-tools' }, search,
    h('div', { class: 'sort-switch', role: 'group', 'aria-label': 'Sort food' }, sorts));
  const list = h('div', { class: 'freezer-list' });

  function update() {
    const state = store.get();
    const all = foodsIn(state, state.settings.sort);
    if (!all.length) {
      const title = state.foods.length || state.log.length ? 'The freezer is empty.' : "What's in your freezer?";
      if (mode === 'empty') {
        screen.querySelector('h1').textContent = title;
        embedded.update();
        return;
      }
      const wasFilled = mode === 'stocked';
      mode = 'empty';
      find.value = '';
      lateOnly = false;
      const heading = h('h1', { tabindex: '-1' }, title);
      const editor = h('div', { class: 'empty-editor' });
      screen.replaceChildren(h('header', { class: 'empty-intro' },
        h('div', { class: 'empty-rails', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')),
        h('div', { class: 'empty-copy' }, heading,
          h('p', null, "Write it as you'd say it. A rough month is fine for things that have been in a while."))),
        editor);
      embedded = putIn(editor, { embedded: true });
      if (wasFilled) heading.focus({ preventScroll: true });
      return;
    }

    if (mode !== 'stocked') {
      mode = 'stocked';
      embedded?.destroy();
      embedded = null;
      screen.replaceChildren(heading, tools, list);
    }
    const active = list.contains(document.activeElement) ? document.activeElement : null;
    const oldEntries = [...list.querySelectorAll('[data-food]')];
    summary.textContent = `${plural(packCount(state), 'pack')} of ${plural(all.length, 'food')}`;
    const lateFoods = all.filter(({ food, oldest }) => isLate(food, oldest));
    if (!lateFoods.length) {
      lateOnly = false;
      if (document.activeElement === late) summary.focus({ preventScroll: true });
    }
    late.hidden = !lateFoods.length;
    late.textContent = `${lateFoods.length} ${lateFoods.length === 1 ? 'is past its best' : 'are past their best'}`;
    late.setAttribute('aria-pressed', String(lateOnly));
    const canFind = all.length >= 6;
    // An active search stays usable if a Take brings the list below six foods.
    const showTools = canFind || find.value.trim() !== '' || state.settings.sort === 'name';
    if (!showTools && tools.contains(document.activeElement)) summary.focus({ preventScroll: true });
    tools.hidden = !showTools;
    sorts.forEach((button) => button.setAttribute('aria-pressed', String(state.settings.sort === button.dataset.sort)));
    const written = find.value.trim();
    const query = key(written);
    const shown = (lateOnly ? lateFoods : all).filter((entry) => matches(entry, query));
    if (!shown.length) {
      list.replaceChildren(h('div', { class: 'find-empty' },
        h('p', null, `No ${written} ${lateOnly ? 'past their best' : 'in the freezer'}.`),
        h('a', { class: 'button main', href: `#/in?text=${encodeURIComponent(written)}` }, `Put in ${written}`)));
    } else {
      const lead = !query && state.settings.sort !== 'name' ? shown[0] : null;
      const rows = lead ? shown.slice(1) : shown;
      list.replaceChildren(lead ? nextOut(lead) : '', rows.length ? h('div', { class: 'freezer-rows' }, rows.map(row)) : '');
    }
    focusSaved(list, active, oldEntries);
    try {
      const arrived = sessionStorage.getItem('first-frost-new');
      if (arrived != null) {
        sessionStorage.removeItem('first-frost-new');
        const ids = JSON.parse(arrived);
        if (Array.isArray(ids)) settle(screen, ids);
      }
    } catch { /* Animation can be skipped if session storage is unavailable. */ }
  }

  const unwatch = onNarrow(update);
  update();
  return { update, destroy() { unwatch(); embedded?.destroy(); } };
}
