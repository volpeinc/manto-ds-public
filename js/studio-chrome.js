/* studio-chrome.js: unified VOLPE studio navigation + ONE unique Look (Skin + Coat/Theme) controller (D-041).
 * Works from file://, persists across Presskit, Hub, Kit, Foundations and Starter App. */
(function (g) {
  const M = (g.MANTO = g.MANTO || {});
  const KEY_STYLE = 'volpe.style';
  const KEY_LOOK = 'volpe.look';

  const LOOKS = [
    { id: 'den', label: 'Den', mode: 'dark', note: 'Obsidian ground, Kitsunebi fox-vermilion.' },
    { id: 'carta', label: 'Carta', mode: 'light', note: 'Uncoated cotton rag, burnt vermilion ink.' },
    { id: 'ambra', label: 'Ambra', mode: 'dark', note: 'Smoked bakelite, acid marigold, phosphor mint.' },
    { id: 'cloro', label: 'Cloro', mode: 'dark', note: 'Abyssal petrol, acid mint, electric orchid.' },
    { id: 'piombo', label: 'Piombo', mode: 'dark', note: 'Foundry lead, riso magenta, ice cyan.' },
    { id: 'gesso', label: 'Gesso', mode: 'light', note: 'Gallery plaster, Klein cobalt, mineral olive.' },
    { id: 'cenere', label: 'Cenere', mode: 'dark', note: 'Monochrome graphite proof, alabaster action.' },
    { id: 'spray', label: 'Spray', mode: 'dark', note: 'JSRF twilight plum, neon lime spray, hyper cyan.' },
    { id: 'nebbia', label: 'Nebbia', mode: 'mid', note: 'Overcast concrete mid-tone, coral and sky.' },
  ];

  const LEGACY_MAP = {
    'coat:dark': 'den',
    'coat:light': 'carta',
    'dark': 'den',
    'light': 'carta',
    'paper': 'carta',
    'slate': 'piombo',
    'ochre': 'ambra',
    'moss': 'cloro',
    'chalk': 'gesso',
    'theme:tokyo-night': 'piombo',
    'tokyo-night': 'piombo',
    'theme:gruvbox': 'ambra',
    'gruvbox': 'ambra',
    'theme:osaka-jade': 'cloro',
    'osaka-jade': 'cloro',
    'theme:tsukuyomi': 'cloro',
    'tsukuyomi': 'cloro',
    'theme:flexoki-light': 'carta',
    'flexoki-light': 'carta',
    'theme:jet-grind-radio': 'spray',
    'jet-grind-radio': 'spray',
  };

  const normalizeLook = (raw) => {
    if (!raw) return 'den';
    const clean = String(raw).replace(/^theme:/, '');
    if (LOOKS.some((l) => l.id === clean)) return clean;
    return LEGACY_MAP[raw] || LEGACY_MAP[clean] || 'den';
  };

  const readStore = (k, fallback) => {
    try { return localStorage.getItem(k) || fallback; } catch { return fallback; }
  };
  const writeStore = (k, v) => {
    try { localStorage.setItem(k, v); } catch { /* file:// private mode */ }
  };

  function applyLook(lookId, style) {
    const html = document.documentElement;
    const id = normalizeLook(lookId);
    const found = LOOKS.find((l) => l.id === id) || LOOKS[0];
    const st = style === 'studio' ? 'studio' : 'terminal';
    html.dataset.style = st;
    delete html.dataset.volpeCoat;
    html.dataset.theme = found.id;
    writeStore(KEY_LOOK, found.id);
    writeStore(KEY_STYLE, st);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const bg = getComputedStyle(html).getPropertyValue('--bg').trim();
      if (bg) meta.content = bg;
    }
    document.dispatchEvent(new CustomEvent('volpe:look', { detail: { look: found.id, style: st, entry: found } }));
    return { look: found.id, style: st, entry: found };
  }

  function currentState(defaults) {
    const d = defaults || {};
    const q = new URLSearchParams(location.search || location.hash.slice(1));
    const qStyle = q.get('style');
    const qLook = q.get('look');
    const qTheme = q.get('theme');
    const style = qStyle || readStore(KEY_STYLE, d.style || 'terminal');
    const look = normalizeLook(qLook || qTheme || readStore(KEY_LOOK, d.look || 'den'));
    return { look, style };
  }

  // Canonical 5-place studio navigation (same order across Hub, Kit, Foundations, Presskit).
  // paths: { hub, kit, foundations, presskit, starter }
  M.studioPlaces = (paths) => [
    { id: 'hub', label: 'Hub', href: paths.hub },
    { id: 'kit', label: 'Kit', href: paths.kit },
    { id: 'foundations', label: 'Foundations', href: paths.foundations },
    { id: 'presskit', label: 'Presskit', href: paths.presskit },
    { id: 'starter', label: 'Starter', href: paths.starter },
  ];

  M.studioLooks = LOOKS;

  // Initializes persisted look + returns a { state, set, openDialog, renderInlineBar } controller.
  M.studioChrome = (opts) => {
    const o = opts || {};
    let state = currentState(o);
    state = applyLook(state.look, state.style);
    const listeners = [];
    const onChange = (fn) => { listeners.push(fn); };

    function set(next) {
      state = applyLook(next.look || state.look, next.style || state.style);
      if (o.onChange) o.onChange(state);
      listeners.forEach((fn) => fn(state));
      syncAll();
      return state;
    }

    let dlg = null;
    function ensureDialog() {
      if (dlg) return dlg;
      dlg = document.createElement('dialog');
      dlg.className = 'ds-dialog';
      dlg.setAttribute('aria-label', 'Look: skin and coat');
      dlg.innerHTML = `
        <div class="ds-dialog__head">
          <h2 class="ds-title">Look // Skin &amp; Coat</h2>
          <button class="ds-btn ds-btn--ghost" type="button" data-close aria-label="Close">Close</button>
        </div>
        <div class="ds-dialog__body ds-look-dialog">
          <div class="ds-look-dialog__row">
            <span class="ds-kicker">01 // Skin</span>
            <div class="ds-seg" role="group" aria-label="Skin">
              <button class="ds-seg__opt" type="button" data-volpe-style="terminal">Terminal</button>
              <button class="ds-seg__opt" type="button" data-volpe-style="studio">Studio</button>
            </div>
          </div>
          <div class="ds-look-dialog__row">
            <span class="ds-kicker">02 // Coat &amp; Theme</span>
            <div class="ds-chips" role="group" aria-label="Coat and theme">
              ${LOOKS.map((l) => `<button class="ds-chip" type="button" data-volpe-look="${l.id}">${l.label}</button>`).join('')}
            </div>
          </div>
        </div>`;
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg || e.target.closest('[data-close]')) dlg.close();
        const sb = e.target.closest('[data-volpe-style]');
        if (sb) set({ style: sb.dataset.volpeStyle });
        const lb = e.target.closest('[data-volpe-look]');
        if (lb) set({ look: lb.dataset.volpeLook });
      });
      document.body.appendChild(dlg);
      return dlg;
    }

    function syncAll() {
      document.querySelectorAll('[data-volpe-style]').forEach((b) => {
        const on = b.dataset.volpeStyle === state.style;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      document.querySelectorAll('[data-volpe-look]').forEach((b) => {
        const on = b.dataset.volpeLook === state.look;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', String(on));
      });
      document.querySelectorAll('[data-volpe-look-select]').forEach((sel) => {
        sel.value = state.look;
      });
    }

    function openDialog() {
      const d = ensureDialog();
      syncAll();
      if (!d.open) d.showModal();
    }

    // Optional inline studio control bar (exact same Terminal/Studio + Coat/Theme UI).
    function mountBar(host, barOpts) {
      const bo = barOpts || {};
      const showThemes = bo.themes !== false;
      const list = showThemes ? LOOKS : LOOKS.slice(0, 2);
      host.classList.add('ds-studio-bar');
      host.innerHTML = `
        <div class="ds-studio-bar__group">
          <span class="ds-kicker">${bo.kicker || '00 // Look'}</span>
          <div class="ds-seg" role="group" aria-label="Skin">
            <button class="ds-seg__opt" type="button" data-volpe-style="terminal">Terminal</button>
            <button class="ds-seg__opt" type="button" data-volpe-style="studio">Studio</button>
          </div>
        </div>
        <div class="ds-studio-bar__group">
          ${list.length <= 2
            ? `<div class="ds-seg" role="group" aria-label="Coat">${list.map((l) => `<button class="ds-seg__opt" type="button" data-volpe-look="${l.id}">${l.label.replace('VOLPE ', '')}</button>`).join('')}</div>`
            : `<select class="ds-input ds-input--select" data-volpe-look-select aria-label="Coat or theme">${list.map((l) => `<option value="${l.id}">${l.label}</option>`).join('')}</select>`}
        </div>`;
      host.addEventListener('click', (e) => {
        const sb = e.target.closest('[data-volpe-style]');
        if (sb) set({ style: sb.dataset.volpeStyle });
        const lb = e.target.closest('[data-volpe-look]');
        if (lb) set({ look: lb.dataset.volpeLook });
      });
      host.addEventListener('change', (e) => {
        const sel = e.target.closest('[data-volpe-look-select]');
        if (sel) set({ look: sel.value });
      });
      syncAll();
    }

    return {
      get state() { return state; },
      set,
      onChange,
      openDialog,
      mountBar,
      // Ready-to-pass MANTO.shell pinned action button
      action: { label: 'Look', pinned: true, onClick: openDialog },
    };
  };
})(typeof window !== 'undefined' ? window : globalThis);
