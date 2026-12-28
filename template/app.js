// MANTO starter. Framework-free on purpose; the structure (shell, tabs, views) is what to keep.
const APP = {
  name: 'STARTER',            // TODO 1: the app name, shown in "<name> by VOLPE"
  version: '0.1.0',           // TODO 2: read from package.json / build stamp in a real app
  tails: 1,                   // TODO 3: maturity, 1 to 9 (volpe/docs/NAMING.md)
};
const VIEWS = {
  today: { label: 'Today', render: () => `
      <section class="ds-card"><h2 class="ds-title">Hello</h2><p class="ds-body">One hero per screen. Put the main action in the thumb zone.</p>
        <button class="ds-btn ds-btn--primary" data-open>Primary action</button></section>
      <section class="ds-card"><span class="ds-label">Secondary</span><p class="ds-small">Swipe a row either way.</p>
        ${['First item', 'Second item'].map((n) => `<div class="ds-swipe"><div class="ds-swipe__side ds-swipe__side--start"><button class="ds-swipe__act">Edit</button></div><div class="ds-swipe__side ds-swipe__side--end"><button class="ds-swipe__act">Delete</button></div><div class="ds-swipe__content ds-body">${n}</div></div>`).join('')}
        <div class="ds-row-flex"><span class="ds-body" id="notify">Notifications</span><button class="ds-toggle" aria-labelledby="notify"></button></div></section>`,
    mount: (root) => [...[...root.querySelectorAll('.ds-swipe')].map((r) => MANTO.swipe(r)), MANTO.toggle(root.querySelector('.ds-toggle'))] },
  about: { label: 'About', render: () => `
      <section class="ds-card app__about">
        ${VOLPE.byline(APP.name, { ds: true, stack: true, fire: true })}
        <p class="ds-small">Version ${APP.version}</p>
        <div>${VOLPE.tails(APP.tails, 'ds-volpe')}</div>
        <p class="ds-small">Verified, Opinionated, Local-first, Private, Ethical.</p>
      </section>` },
};
const view = document.getElementById('view'), tabs = document.getElementById('tabs'), places = document.getElementById('places');
document.getElementById('brand').innerHTML = VOLPE.byline(APP.name, { ds: true });
const footer = () => `<footer class="ds-appfoot"><div class="ds-appfoot__row">
  <div class="ds-appfoot__brand">${VOLPE.byline(APP.name, { ds: true })}<span>Verified, Opinionated, Local-first, Private, Ethical.</span></div>
  <nav class="ds-appfoot__links" aria-label="About">${['About', 'Changelog', 'Privacy'].map((n) => `<a class="ds-appfoot__link" href="#">${n}</a>`).join('')}</nav>
  <div class="ds-appfoot__meta"><span>v${APP.version}</span>${VOLPE.tails(APP.tails, 'ds-volpe')}</div></div></footer>`;
const sheet = document.getElementById('sheet'), scrim = document.getElementById('scrim');
const setSheet = (on) => { sheet.classList.toggle('is-open', on); scrim.classList.toggle('is-open', on); };
view.addEventListener('click', (e) => { if (e.target.closest('[data-open]')) setSheet(true); });
scrim.addEventListener('click', () => setSheet(false));
sheet.querySelector('[data-close]').addEventListener('click', () => setSheet(false));
MANTO.sheetDrag(sheet, { scrim });
let mounted = [];
function show(id) {
  const v = VIEWS[id];
  mounted.forEach((m) => m.destroy());
  view.innerHTML = `<div class="app__page">${v.render()}</div>${footer()}`;
  places.querySelectorAll('.ds-appbar__link').forEach((a) => a.dataset.id === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  view.classList.toggle('is-about', id === 'about');
  mounted = v.mount ? v.mount(view) : [];
  tabs.querySelectorAll('.ds-nav__item').forEach(b => { const on = b.dataset.id === id; b.classList.toggle('is-on', on); on ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'); });
}
tabs.innerHTML = Object.entries(VIEWS).map(([id, v]) => `<button class="ds-nav__item" data-id="${id}"><span class="ds-nav__label">${v.label}</span></button>`).join('');
tabs.addEventListener('click', e => { const b = e.target.closest('.ds-nav__item'); if (b) show(b.dataset.id); });
places.innerHTML = Object.entries(VIEWS).map(([id, v]) => `<a class="ds-appbar__link" href="#${id}" data-id="${id}">${v.label}</a>`).join('');
places.addEventListener('click', (e) => { const a = e.target.closest('.ds-appbar__link'); if (a) { e.preventDefault(); show(a.dataset.id); } });
show('today');

// The browser chrome takes the colour of the current theme.
const syncThemeColor = () => {
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  if (bg) document.querySelector('meta[name="theme-color"]').content = bg;
};
new MutationObserver(syncThemeColor).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
addEventListener('load', syncThemeColor);
syncThemeColor();
