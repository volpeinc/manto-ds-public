// overlays: dialog and drawer wiring, menu, tooltip, command palette, user menu.
// Anything opened from the keyboard appears at once (D-026).
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const wide = () => matchMedia('(min-width: 600px)').matches;
  let uid = 0;

  // A <dialog class="ds-dialog">: trigger opens, [data-ds-close] and the backdrop close. Focus returns.
  MANTO.dialog = (dialog, { trigger, onOpen } = {}) => {
    let opener = null, downOutside = false;
    const open = (instant = false) => {
      if (dialog.open) return;
      opener = document.activeElement;
      dialog.toggleAttribute('data-instant', instant);
      dialog.showModal();
      onOpen && onOpen(dialog); // anything that measures itself can do so now
    };
    const close = (instant = false) => { dialog.toggleAttribute('data-instant', instant); dialog.close(); };
    const onTrigger = (e) => open(e.detail === 0);
    const down = (e) => { downOutside = e.target === dialog; };
    const click = (e) => {
      const closer = e.target.closest('[data-ds-close]');
      if (closer) return close(e.detail === 0);
      // The backdrop reports the dialog itself; the content covers the rest of the box.
      if (e.target === dialog && downOutside) close();
    };
    const cancel = () => dialog.setAttribute('data-instant', '');
    const closed = () => opener?.focus?.({ preventScroll: true });
    trigger?.addEventListener('click', onTrigger);
    dialog.addEventListener('pointerdown', down);
    dialog.addEventListener('click', click);
    dialog.addEventListener('cancel', cancel);
    dialog.addEventListener('close', closed);
    return {
      open, close,
      destroy: () => {
        if (dialog.open) dialog.close();
        trigger?.removeEventListener('click', onTrigger);
        dialog.removeEventListener('pointerdown', down);
        dialog.removeEventListener('click', click);
        dialog.removeEventListener('cancel', cancel);
        dialog.removeEventListener('close', closed);
      },
    };
  };

  // menu: a [popover] element holding [role^=menuitem] buttons.
  MANTO.menu = (trigger, { menu, onSelect } = {}) => {
    menu.setAttribute('popover', 'auto');
    trigger.popoverTargetElement = menu;
    trigger.setAttribute('aria-haspopup', 'menu');
    trigger.setAttribute('aria-expanded', 'false');
    const items = () => [...menu.querySelectorAll('[role^="menuitem"]:not(:disabled)')];
    let first = 0;
    const place = () => {
      menu.style.left = menu.style.top = '';
      if (!wide()) return;
      const t = trigger.getBoundingClientRect(), w = menu.offsetWidth, h = menu.offsetHeight, gap = 4;
      const left = Math.max(gap, Math.min(t.left + w > innerWidth - gap ? t.right - w : t.left, innerWidth - w - gap));
      const below = t.bottom + gap + h <= innerHeight || t.top < h + gap;
      menu.style.left = `${left}px`;
      menu.style.top = `${below ? t.bottom + gap : t.top - gap - h}px`;
      menu.style.transformOrigin = `${t.left + t.width / 2 - left}px ${below ? 'top' : 'bottom'}`;
    };
    const toggle = (e) => {
      const open = e.newState === 'open';
      trigger.setAttribute('aria-expanded', String(open));
      if (!open) return;
      place();
      items().at(first)?.focus({ preventScroll: true });
      first = 0;
    };
    const close = (instant) => {
      menu.toggleAttribute('data-instant', instant);
      if (menu.matches(':popover-open')) menu.hidePopover();
      trigger.focus({ preventScroll: true });
    };
    const triggerClick = (e) => menu.toggleAttribute('data-instant', e.detail === 0);
    const triggerKey = (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      first = e.key === 'ArrowDown' ? 0 : -1;
      menu.setAttribute('data-instant', '');
      menu.showPopover();
    };
    const key = (e) => {
      if (e.key === 'Escape' || e.key === 'Tab') { e.preventDefault(); return close(true); }
      const list = items(), i = list.indexOf(document.activeElement);
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      list.at(next % list.length)?.focus();
    };
    const pick = (e) => {
      const item = e.target.closest('[role^="menuitem"]');
      if (!item) return;
      close(e.detail === 0);
      onSelect && onSelect(item);
      MANTO.emit(trigger, 'select', { item });
    };
    const resize = () => { if (menu.matches(':popover-open')) place(); };
    trigger.addEventListener('click', triggerClick);
    trigger.addEventListener('keydown', triggerKey);
    menu.addEventListener('toggle', toggle);
    menu.addEventListener('keydown', key);
    menu.addEventListener('click', pick);
    addEventListener('resize', resize);
    return {
      close: () => close(false),
      destroy: () => {
        if (menu.matches(':popover-open')) menu.hidePopover();
        trigger.popoverTargetElement = null;
        trigger.removeEventListener('click', triggerClick);
        trigger.removeEventListener('keydown', triggerKey);
        menu.removeEventListener('toggle', toggle);
        menu.removeEventListener('keydown', key);
        menu.removeEventListener('click', pick);
        removeEventListener('resize', resize);
      },
    };
  };

  // [data-ds-tip="Name"] inside root. Mouse (after a pause) and keyboard focus; never touch.
  MANTO.tooltips = (root = document.body) => {
    const tip = el('div', 'ds-tooltip');
    tip.id = `ds-tip-${++uid}`;
    tip.setAttribute('role', 'tooltip');
    tip.setAttribute('popover', 'manual');
    root.appendChild(tip);
    let on = null, timer = 0, warmUntil = 0;
    const hide = () => {
      clearTimeout(timer);
      if (!on) return;
      on.removeAttribute('aria-describedby');
      on = null;
      warmUntil = performance.now() + 400;
      if (tip.matches(':popover-open')) tip.hidePopover();
    };
    const show = (target, instant) => {
      hide();
      on = target;
      tip.textContent = target.dataset.dsTip;
      tip.toggleAttribute('data-instant', instant);
      target.setAttribute('aria-describedby', tip.id);
      tip.showPopover();
      const t = target.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
      tip.style.left = `${Math.max(4, Math.min(t.left + t.width / 2 - w / 2, innerWidth - w - 4))}px`;
      tip.style.top = `${t.top - h - 6 < 4 ? t.bottom + 6 : t.top - h - 6}px`;
    };
    const over = (e) => {
      if (e.pointerType !== 'mouse') return;
      const target = e.target.closest('[data-ds-tip]');
      if (target === on) return;
      hide();
      if (!target) return;
      const warm = performance.now() < warmUntil;
      timer = setTimeout(() => show(target, warm), warm ? 0 : MANTO.ms(root, '--dur-slow') || 380);
    };
    const focus = (e) => { const t = e.target.closest('[data-ds-tip]'); if (t && t.matches(':focus-visible')) show(t, true); };
    const key = (e) => { if (e.key === 'Escape' && on) hide(); };
    root.addEventListener('pointerover', over);
    root.addEventListener('pointerleave', hide);
    root.addEventListener('pointerdown', hide);
    root.addEventListener('focusin', focus);
    root.addEventListener('focusout', hide);
    document.addEventListener('keydown', key);
    addEventListener('scroll', hide, true);
    return {
      destroy: () => {
        hide(); tip.remove();
        for (const [k, f] of [['pointerover', over], ['pointerleave', hide], ['pointerdown', hide], ['focusin', focus], ['focusout', hide]]) root.removeEventListener(k, f);
        document.removeEventListener('keydown', key);
        removeEventListener('scroll', hide, true);
      },
    };
  };

  // Command palette. items: [{ label, keys, run, group, meta }]. Opens with / or Ctrl+K, or from trigger.
  // search(query) replaces the label filter and returns the items to show, grouped items next to each other.
  MANTO.palette = ({ items = [], search, trigger, label = 'Search commands' } = {}) => {
    const id = `ds-palette-${++uid}`;
    const dialog = el('dialog', 'ds-palette');
    dialog.setAttribute('aria-label', label);
    const bar = el('div', 'ds-palette__bar'), input = el('input', 'ds-input'), shut = el('button', 'ds-btn ds-btn--ghost', 'Close');
    Object.assign(input, { type: 'text', placeholder: label, autocomplete: 'off', spellcheck: false });
    for (const [k, v] of Object.entries({ role: 'combobox', 'aria-expanded': 'true', 'aria-controls': id, 'aria-autocomplete': 'list', 'aria-label': label, enterkeyhint: 'go' })) input.setAttribute(k, v);
    shut.type = 'button';
    const field = el('div', 'ds-searchfield'), clear = el('button', 'ds-searchfield__clear', '\u00d7');
    clear.type = 'button';
    clear.setAttribute('aria-label', 'Clear search');
    field.append(input, clear);
    bar.append(field, shut);
    const list = el('ul', 'ds-palette__list');
    list.id = id;
    list.setAttribute('role', 'listbox');
    const none = el('p', 'ds-palette__none', 'No matches');
    none.setAttribute('role', 'status');
    dialog.append(bar, list, none);
    document.body.appendChild(dialog);
    let shown = [], at = 0, opener = null;

    const mark = () => {
      const options = list.querySelectorAll('[role="option"]');
      options.forEach((n, i) => n.setAttribute('aria-selected', String(i === at)));
      const cur = options[at];
      cur ? input.setAttribute('aria-activedescendant', cur.id) : input.removeAttribute('aria-activedescendant');
      cur?.scrollIntoView({ block: 'nearest' });
    };
    const render = () => {
      const q = input.value.trim().toLowerCase();
      shown = search ? search(input.value.trim()) : items.filter((i) => i.label.toLowerCase().includes(q));
      at = 0;
      let group = '';
      list.replaceChildren(...shown.flatMap((item, i) => {
        const li = el('li', 'ds-palette__item');
        li.id = `${id}-${i}`;
        li.setAttribute('role', 'option');
        const main = el('span', 'ds-palette__main');
        main.append(el('span', '', item.label));
        if (item.meta) main.append(el('span', 'ds-palette__meta', item.meta));
        li.appendChild(main);
        if (item.keys) li.appendChild(el('span', 'ds-palette__keys', item.keys));
        if (!item.group || item.group === group) return [li];
        group = item.group;
        const head = el('li', 'ds-palette__group', group);
        head.setAttribute('role', 'presentation');
        return [head, li];
      }));
      none.hidden = shown.length > 0;
      mark();
    };
    const open = () => {
      if (dialog.open || document.querySelector('dialog[open]')) return;
      opener = document.activeElement;
      input.value = '';
      render();
      dialog.showModal();
      input.focus();
    };
    const run = (i) => {
      const item = shown[i];
      if (!item) return;
      dialog.close();
      item.run && item.run();
    };
    const key = (e) => {
      if (e.key === 'Enter') { e.preventDefault(); return run(at); }
      const next = { ArrowDown: at + 1, ArrowUp: at - 1 }[e.key];
      if (next === undefined || !shown.length) return;
      e.preventDefault();
      at = (next + shown.length) % shown.length;
      mark();
    };
    const global = (e) => {
      const k = (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k';
      const slash = e.key === '/' && !e.ctrlKey && !e.metaKey && !e.target.closest?.('input, textarea, select, [contenteditable]');
      if (!k && !slash) return;
      e.preventDefault();
      open();
    };
    list.addEventListener('click', (e) => { const li = e.target.closest('[role="option"]'); if (li) run([...list.querySelectorAll('[role="option"]')].indexOf(li)); });
    input.addEventListener('input', render);
    clear.addEventListener('click', () => { input.value = ''; render(); input.focus(); });
    input.addEventListener('keydown', key);
    shut.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => opener?.focus?.({ preventScroll: true }));
    document.addEventListener('keydown', global);
    trigger?.addEventListener('click', open);
    return {
      open,
      destroy: () => { document.removeEventListener('keydown', global); trigger?.removeEventListener('click', open); dialog.remove(); },
    };
  };

  // User menu: name, profile, preferences, theme, sign out.
  MANTO.userMenu = (trigger, { name, themes = [], onProfile, onPreferences, onSignOut, onTheme } = {}) => {
    const root = document.documentElement;
    const menu = el('div', 'ds-menu'), head = el('div', 'ds-menu__head', name), list = el('div', 'ds-menu__list');
    list.setAttribute('role', 'menu');
    list.setAttribute('aria-label', 'Account');
    const item = (text, data, cls = '', role = 'menuitem') => {
      const b = el('button', `ds-menu__item ${cls}`.trim(), text);
      b.type = 'button'; b.tabIndex = -1; b.setAttribute('role', role); b.dataset.act = data;
      list.appendChild(b);
      return b;
    };
    item('Profile', 'profile');
    item('Preferences', 'preferences');
    if (themes.length) {
      const label = el('div', 'ds-menu__label', 'Theme');
      label.setAttribute('role', 'presentation');
      list.appendChild(label);
      themes.forEach(([value, text]) => item(text, `theme:${value}`, '', 'menuitemradio').setAttribute('aria-checked', String(root.dataset.theme === value)));
    }
    item('Sign out', 'signout', 'ds-menu__item--danger');
    menu.append(head, list);
    trigger.after(menu);
    const api = MANTO.menu(trigger, {
      menu,
      onSelect: (b) => {
        const act = b.dataset.act;
        if (act === 'profile') return onProfile?.();
        if (act === 'preferences') return onPreferences?.();
        if (act === 'signout') return onSignOut?.();
        const theme = act.slice(6);
        list.querySelectorAll('[role="menuitemradio"]').forEach((n) => n.setAttribute('aria-checked', String(n === b)));
        onTheme ? onTheme(theme) : (root.dataset.theme = theme);
      },
    });
    return { close: api.close, destroy: () => { api.destroy(); menu.remove(); } };
  };
})();
