// MANTO starter. Framework-free on purpose; the structure (shell, places, views, Look) is what to keep.
const APP = {
  name: 'STARTER',            // TODO 1: the app name, shown in "<name> by VOLPE"
  about: 'MANTO starter app', // TODO 2: what it is, in a few words (status bar)
  tails: 1,                   // TODO 3: maturity, 1 to 9 (volpe/docs/NAMING.md)
  // The version is not here: changelog.js is its only source.
};

const QUEUE_ITEMS = ['First item', 'Second item'];

const VIEWS = {
  today: {
    label: 'Today',
    render: () => `
      <div class="ds-autogrid ds-autogrid--wide">
        <section class="ds-plate">
          <div class="ds-sechead-bar">
            <div class="ds-sechead-bar__title">
              <span class="ds-kicker">01 // Overview</span>
              <h1 class="ds-plate__lead">Hello</h1>
            </div>
          </div>
          <p class="ds-body">One hero per screen. Put the main action in the thumb zone.</p>
          <div class="ds-cluster">
            <button class="ds-btn ds-btn--primary" type="button" data-open>Primary action</button>
          </div>
        </section>
        <section class="ds-card">
          <div class="ds-sechead-bar">
            <div class="ds-sechead-bar__title">
              <span class="ds-kicker">02 // Queue</span>
              <h2 class="ds-title">Active items</h2>
            </div>
          </div>
          <p class="ds-small">Swipe a row either way.</p>
          ${QUEUE_ITEMS.map((item) => `
            <div class="ds-swipe">
              <div class="ds-swipe__side ds-swipe__side--start"><button class="ds-swipe__act" type="button">Edit</button></div>
              <div class="ds-swipe__side ds-swipe__side--end"><button class="ds-swipe__act" type="button">Delete</button></div>
              <div class="ds-swipe__content ds-body">${item}</div>
            </div>`).join('')}
          <div class="ds-row-flex">
            <span class="ds-body" id="notify">Notifications</span>
            <button class="ds-toggle" type="button" aria-labelledby="notify"></button>
          </div>
        </section>
      </div>`,
    mount: (root) => [
      ...[...root.querySelectorAll('.ds-swipe')].map((r) => MANTO.swipe(r)),
      MANTO.toggle(root.querySelector('.ds-toggle')),
    ],
  },
  about: {
    label: 'About',
    render: () => `
      <div class="ds-autogrid ds-autogrid--wide">
        <section class="ds-plate app__about">
          <div class="ds-sechead-bar">
            <div class="ds-sechead-bar__title">
              <span class="ds-kicker">01 // Identity</span>
            </div>
          </div>
          ${VOLPE.byline(APP.name, { ds: true, stack: true, fire: true })}
          <p class="ds-small">Version ${CHANGELOG.releases[0].version}</p>
          <p class="ds-small">Verified, Opinionated, Local-first, Private, Ethical.</p>
        </section>
        <section class="ds-card app__about">
          <div class="ds-sechead-bar">
            <div class="ds-sechead-bar__title">
              <span class="ds-kicker">02 // Maturity</span>
              <h2 class="ds-title">Tails</h2>
            </div>
          </div>
          <div>${VOLPE.tails(APP.tails, 'ds-volpe')}</div>
          <p class="ds-small">${APP.about}. Local-first, zero dependencies, opens from file://.</p>
        </section>
      </div>`,
  },
};

const chrome = MANTO.studioChrome({ style: 'terminal', look: 'coat:dark' });
const view = document.getElementById('view');
const sheet = document.getElementById('sheet');
const scrim = document.getElementById('scrim');
const setSheet = (on) => {
  sheet.classList.toggle('is-open', on);
  scrim.classList.toggle('is-open', on);
};

view.addEventListener('click', (e) => { if (e.target.closest('[data-open]')) setSheet(true); });
scrim.addEventListener('click', () => setSheet(false));
sheet.querySelector('[data-close]').addEventListener('click', () => setSheet(false));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sheet.classList.contains('is-open')) setSheet(false); });
MANTO.sheetDrag(sheet, { scrim });

let mounted = [];
function show(id) {
  const v = VIEWS[id];
  mounted.forEach((m) => m.destroy());
  view.innerHTML = `<div class="app__page">${v.render()}</div>`;
  shell.setPlace(id);
  document.getElementById('app').classList.toggle('is-about', id === 'about');
  mounted = v.mount ? v.mount(view) : [];
}

const shell = MANTO.shell(document.getElementById('app'), {
  name: APP.name,
  tails: APP.tails,
  about: APP.about,
  changelog: CHANGELOG,
  places: Object.entries(VIEWS).map(([id, v]) => ({ id, label: v.label })),
  onPlace: show,
  context: { label: 'Open', value: '', empty: 'Nothing open' },
  status: 'Saved on this device',
  actions: [
    chrome.action,
    { label: 'Primary action', primary: true, onClick: () => setSheet(true) },
  ],
});

show('today');
