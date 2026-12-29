// app-shell (D-028): the frame of every VOLPE app. The app hands over data; the kit draws the header
// and the status bar around the app's <main>. The version has one source: the changelog passed in.
//   MANTO.shell(host, { name, tails, about, changelog, places, current, onPlace, context, status, search, actions, fixed })
//   changelog: { releases: [{ version, date: 'YYYY-MM-DD', items: [{ type: 'new'|'better'|'fixed'|'breaking', text }] }] }
//   title: text or { text, onClick } names the screen instead of the lockup; with onClick it is a button that opens a dialog
//   back: { label, onClick } pins a back button left of the title; setBack(spec or null) changes or hides it
//   dock: [{ id, label, icon, onClick }] is a phone-only bottom bar of screen actions, shown in place of the places bar.
//     icon is SVG markup the app owns. setDock(id, on) marks one as pressed.
//   compactFoot: 'hide' drops the status bar below 600px when a bottom bar is there; offer openChangelog() elsewhere
//   actions: [{ label, onClick, primary, pinned, wideOnly }]; wideOnly ones are not drawn under 600px; fold keeps the others behind More below 1000px, pinned ones stay buttons at every width
//   returns { setPlace(id), setContext(value), setStatus(text), setTitle(text), setBack(spec), setDock(id, on), openChangelog(), destroy() }
(function () {
  'use strict';
  const M = window.MANTO;
  const TYPES = { new: 'New', better: 'Better', fixed: 'Fixed', breaking: 'Breaking' };
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  const day = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  let uid = 0;

  function changelogDialog(name, releases) {
    const dlg = el('dialog', 'ds-changelog');
    const id = `ds-changelog-${++uid}`;
    dlg.setAttribute('aria-labelledby', id);
    const head = el('div', 'ds-changelog__head');
    const title = el('h2', 'ds-title', `What changed in ${name}`);
    title.id = id;
    const close = el('button', 'ds-btn ds-btn--ghost ds-changelog__close', 'Close');
    close.type = 'button';
    close.addEventListener('click', () => dlg.close());
    head.append(title, close);
    const body = el('div', 'ds-changelog__body');
    releases.forEach((r) => {
      const sec = el('section', 'ds-changelog__release');
      const h = el('h3', 'ds-changelog__version', `v${r.version}`);
      h.append(el('time', 'ds-changelog__date', day(r.date)));
      const list = el('ul', 'ds-changelog__items');
      r.items.forEach((i) => {
        const li = el('li', 'ds-changelog__item');
        li.append(el('span', `ds-changelog__type ds-changelog__type--${i.type}`, TYPES[i.type] || TYPES.new), el('span', '', i.text));
        list.append(li);
      });
      sec.append(h, list);
      body.append(sec);
    });
    dlg.append(head, body);
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // the backdrop
    return dlg;
  }

  M.shell = function (host, opts) {
    const { name, tails = 1, about = '', changelog, places = [], current, onPlace, context, status = '', search, actions = [], fixed = false, title, nav: navMode = 'auto', fold = false, back, dock = [], compactFoot } = opts;
    const release = changelog.releases[0];
    const seenKey = `manto-seen:${name}`;

    // Header: lockup, context, places, actions.
    const bar = el('header', fold ? 'ds-appbar ds-appbar--fold' : 'ds-appbar');
    const row = el('div', 'ds-appbar__row');
    // Screen-title mode: the header names the screen, the lockup stays in the status bar.
    let setTitle = () => {};
    if (title !== undefined) {
      const spec = typeof title === 'string' ? { text: title } : title;
      const box = el(spec.onClick ? 'button' : 'h1', 'ds-appbar__title');
      if (spec.onClick) {
        box.type = 'button';
        box.setAttribute('aria-haspopup', 'dialog');
        box.addEventListener('click', spec.onClick);
      }
      const label = el('span', 'ds-appbar__title-text', spec.text);
      box.append(label);
      row.append(box);
      setTitle = (text) => { label.textContent = text; };
    } else {
      const brand = el('span', 'ds-appbar__brand');
      brand.innerHTML = window.VOLPE.byline(name, { ds: true });
      row.append(brand);
    }

    let contextValue = null;
    if (context) {
      const slot = el('span', 'ds-appbar__context');
      contextValue = el('span', 'ds-appbar__context-value');
      slot.append(el('span', 'ds-appbar__context-label', context.label), contextValue);
      row.append(slot);
    }
    const setContext = (value) => {
      if (!contextValue) return;
      contextValue.textContent = value || context.empty; // the slot never disappears, so the bar never shifts
      contextValue.classList.toggle('is-empty', !value);
    };
    setContext(context && context.value);

    const nav = el('nav', 'ds-appbar__nav');
    nav.setAttribute('aria-label', 'Main');
    const tabs = el('nav', 'ds-nav ds-nav--flush ds-shell__nav');
    tabs.setAttribute('aria-label', 'Main');
    // Bottom-tab mode: the places stay under the thumb at every width.
    if (navMode === 'bottom') { tabs.classList.add('ds-shell__nav--always'); nav.hidden = true; }
    const setPlace = (id) => {
      nav.querySelectorAll('.ds-appbar__link').forEach((a) => {
        if (a.dataset.id === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
      tabs.querySelectorAll('.ds-nav__item').forEach((a) => {
        const on = a.dataset.id === id;
        a.classList.toggle('is-on', on);
        if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
      });
    };
    places.forEach((p) => {
      const a = el('a', 'ds-appbar__link', p.label);
      a.href = p.href || `#${p.id}`;
      a.dataset.id = p.id;
      if (onPlace) a.addEventListener('click', (e) => { e.preventDefault(); onPlace(p.id); });
      nav.append(a);
      const t = el('a', 'ds-nav__item');
      t.href = a.getAttribute('href');
      t.dataset.id = p.id;
      t.append(el('span', 'ds-nav__label', p.label));
      if (onPlace) t.addEventListener('click', (e) => { e.preventDefault(); onPlace(p.id); });
      tabs.append(t);
    });
    setPlace(current || (places[0] && places[0].id));
    row.append(nav);

    const backButton = el('button', 'ds-appbar__action ds-appbar__back');
    backButton.type = 'button';
    const arrow = el('span', '', '\u2190');
    arrow.setAttribute('aria-hidden', 'true');
    const backText = el('span', 'ds-appbar__back-text');
    backButton.append(arrow, backText);
    let goBack = null;
    backButton.addEventListener('click', (e) => goBack && goBack(e));
    const setBack = (spec) => {
      if (!spec) return backButton.remove();
      if (!backButton.isConnected) row.prepend(backButton);
      backText.textContent = spec.label;
      backButton.setAttribute('aria-label', spec.label);
      goBack = spec.onClick;
    };
    setBack(back);

    // Actions keep one order: search, the app's own, the primary last.
    const tools = el('div', 'ds-appbar__actions');
    let onSlash = null;
    if (search) {
      const b = el('button', 'ds-appbar__search');
      b.type = 'button';
      b.setAttribute('aria-label', search.label || 'Search');
      b.innerHTML = '<svg class="ds-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/></svg>';
      b.append(el('span', 'ds-appbar__search-text', search.label || 'Search'), el('kbd', 'ds-appbar__key', '/'));
      b.addEventListener('click', search.onOpen);
      tools.append(b);
      onSlash = (e) => {
        if (e.key !== '/' || e.ctrlKey || e.metaKey || e.target.closest('input, textarea, select, [contenteditable]')) return;
        e.preventDefault();
        search.onOpen();
      };
      document.addEventListener('keydown', onSlash);
    }
    [...actions].sort((a, b) => Number(!!a.primary) - Number(!!b.primary)).forEach((a) => {
      const b = el('button', `ds-appbar__action${a.primary ? ' ds-appbar__action--primary' : ''}${a.pinned ? ' ds-appbar__action--pinned' : ''}${a.wideOnly ? ' ds-appbar__action--wide' : ''}`, a.label);
      b.type = 'button';
      b.addEventListener('click', a.onClick);
      tools.append(b);
    });
    // Narrow: the same actions move behind one "More" button, so the row never overflows.
    let menu = null;
    const folded = actions.filter((a) => !a.primary && !a.pinned);
    if (folded.length) {
      menu = el('div', 'ds-appbar__menu');
      menu.popover = 'auto';
      folded.forEach((a) => {
        const item = el('button', `ds-appbar__menu-item${a.wideOnly ? ' ds-appbar__menu-item--wide' : ''}`, a.label);
        item.type = 'button';
        item.addEventListener('click', () => { menu.hidePopover(); a.onClick(); });
        menu.append(item);
      });
      const more = el('button', `ds-appbar__more${folded.every((a) => a.wideOnly) ? ' ds-appbar__more--wide' : ''}`, '\u22ef');
      more.type = 'button';
      more.setAttribute('aria-label', 'More actions');
      more.addEventListener('click', () => {
        const r = more.getBoundingClientRect();
        menu.style.top = `${r.bottom}px`;
        menu.style.right = `${document.documentElement.clientWidth - r.right}px`;
        menu.togglePopover();
      });
      tools.append(more);
    }
    row.append(tools);
    bar.append(row);

    // Status bar: one line, never wraps. Left says which app and version, right says where the data is.
    const foot = el('footer', `ds-appfoot${fixed ? ' ds-appfoot--fixed' : ''}`);
    const line = el('div', 'ds-appfoot__row');
    const mark = el('span', 'ds-appfoot__tails');
    mark.innerHTML = window.VOLPE.tails(tails, 'ds-volpe');
    const version = el('button', 'ds-appfoot__version', `v${release.version}`);
    version.type = 'button';
    version.setAttribute('aria-haspopup', 'dialog');
    const statusSlot = el('span', 'ds-appfoot__status', status);
    statusSlot.setAttribute('aria-live', 'polite');
    const updated = el('span', 'ds-appfoot__updated', `Updated ${day(release.date)}`);
    const studio = el('span', 'ds-appfoot__studio');
    studio.innerHTML = `by ${window.VOLPE.wordmark('ds-volpe', 'sm')}`;
    line.append(mark, el('span', 'ds-appfoot__name', name), el('span', 'ds-appfoot__about', about), version, statusSlot, updated, studio);
    foot.append(line);

    const dlg = changelogDialog(name, changelog.releases);
    let seen = null;
    try { seen = localStorage.getItem(seenKey); } catch (e) { /* storage can be off on file:// */ }
    const markUnread = (unread) => {
      version.classList.toggle('is-unread', unread);
      version.setAttribute('aria-label', `Version ${release.version}, what changed${unread ? ', new' : ''}`);
    };
    markUnread(seen !== release.version);
    const openChangelog = (e) => {
      dlg.classList.toggle('is-instant', !!e && e.detail === 0); // keyboard does not animate (D-026)
      dlg.showModal();
      markUnread(false);
      try { localStorage.setItem(seenKey, release.version); } catch (err) { /* see above */ }
    };
    version.addEventListener('click', openChangelog);

    const primary = actions.find((a) => a.primary);
    let thumb = null;
    if (primary && !primary.pinned && !primary.wideOnly) { // a pinned primary is already in the header at every width
      thumb = el('div', 'ds-shell__thumb');
      const b = el('button', 'ds-btn ds-btn--primary ds-btn--block', primary.label);
      b.type = 'button';
      b.addEventListener('click', primary.onClick);
      thumb.append(b);
    }

    const main = host.querySelector(':scope > main');
    if (main) { main.before(bar); main.after(foot); } else { host.prepend(bar); host.append(foot); }
    if (thumb) foot.before(thumb);
    const dockBar = el('nav', 'ds-nav ds-nav--flush ds-shell__dock');
    dockBar.setAttribute('aria-label', 'Screen actions');
    dock.forEach((d) => {
      const b = el('button', 'ds-nav__item');
      b.type = 'button';
      b.dataset.id = d.id;
      const icon = el('span', 'ds-nav__icon');
      icon.setAttribute('aria-hidden', 'true');
      icon.innerHTML = d.icon || '';
      b.append(icon, el('span', 'ds-nav__label', d.label));
      b.addEventListener('click', d.onClick);
      dockBar.append(b);
    });
    const setDock = (id, on) => {
      const b = dockBar.querySelector(`[data-id="${CSS.escape(id)}"]`);
      if (!b) return;
      b.classList.toggle('is-on', !!on);
      b.setAttribute('aria-pressed', String(!!on));
    };
    const bottom = dock.length ? dockBar : places.length > 1 ? tabs : null;
    if (bottom) foot.after(bottom);
    if (compactFoot === 'hide' && bottom) foot.classList.add('ds-appfoot--compact-hide');
    host.append(dlg);
    if (menu) host.append(menu);

    return {
      setPlace, setContext, setTitle, setBack, setDock, openChangelog,
      setStatus: (text) => { statusSlot.textContent = text; },
      destroy() {
        if (onSlash) document.removeEventListener('keydown', onSlash);
        bar.remove(); foot.remove(); dlg.remove(); tabs.remove(); dockBar.remove(); if (thumb) thumb.remove(); if (menu) menu.remove();
      },
    };
  };
})();
