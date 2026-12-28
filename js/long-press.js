// long-press: the button fills from the bottom while held, then the actions open.
// opts: { menu, duration, onOpen(el), onClose() }. menu is an optional [role=menu] element.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.longPress = (el, { menu, duration, onOpen, onClose } = {}) => {
    const SLOP = 8;
    let id = null, timer = 0, origin = null, opened = false, unhold = null, leaving = 0;
    el.classList.add('ds-longpress', 'ds-fillbtn');
    const label = document.createElement('span');
    label.className = 'ds-fillbtn__label';
    label.append(...el.childNodes);
    const fill = document.createElement('span');
    fill.className = 'ds-fillbtn__level';
    fill.setAttribute('aria-hidden', 'true');
    el.append(fill, label);
    if (menu) { el.setAttribute('aria-haspopup', 'menu'); el.setAttribute('aria-expanded', 'false'); menu.hidden = true; }

    const items = () => (menu ? [...menu.querySelectorAll('[role="menuitem"]:not(:disabled)')] : []);
    const clearHold = () => { clearTimeout(timer); id = null; el.classList.remove('is-pressing'); };

    // The menu stays in the DOM for its exit, unless the keyboard asked: then it is simply gone.
    const hide = (instant) => {
      clearTimeout(leaving);
      menu.classList.toggle('is-instant', instant);
      if (instant) { menu.classList.remove('is-leaving'); menu.hidden = true; return; }
      menu.classList.add('is-leaving');
      menu.inert = true;
      leaving = setTimeout(() => { menu.hidden = true; menu.classList.remove('is-leaving'); }, MANTO.ms(menu, '--dur-exit') || 180);
    };

    const close = (refocus = true, instant = false) => {
      if (!opened) return;
      opened = false; el.classList.remove('is-open');
      if (menu) { hide(instant); el.setAttribute('aria-expanded', 'false'); }
      document.removeEventListener('pointerdown', outside, true);
      if (refocus) el.focus();
      onClose && onClose();
    };
    const outside = (e) => { if (!(menu && menu.contains(e.target))) close(false); };

    const open = (instant = false) => {
      clearHold();
      if (opened) return;
      MANTO.haptic('hold');
      // Only a menu gives an open state to hold on to; without one the caller owns what opens.
      if (menu) {
        opened = true; el.classList.add('is-open');
        clearTimeout(leaving);
        menu.classList.toggle('is-instant', instant);
        menu.classList.remove('is-leaving');
        menu.inert = false;
        menu.hidden = false; el.setAttribute('aria-expanded', 'true');
        document.addEventListener('pointerdown', outside, true);
        items()[0]?.focus({ preventScroll: true });
      }
      onOpen && onOpen(el);
      MANTO.emit(el, 'longpress', {});
    };

    // After the hold fires, the finger is still down: block its click and any late touch contextmenu.
    const holdUntilRelease = (pointerId) => {
      let timer = 0;
      const stopClick = (c) => { c.stopImmediatePropagation(); c.preventDefault(); };
      const done = () => {
        clearTimeout(timer);
        el.removeEventListener('click', stopClick, true);
        window.removeEventListener('pointerup', release, true);
        window.removeEventListener('pointercancel', release, true);
        unhold = null;
      };
      const release = (e) => {
        if (e.pointerId !== pointerId) return;
        if (e.type === 'pointercancel') done();
        else timer = setTimeout(done, 0); // the click follows pointerup
      };
      unhold?.();
      unhold = done;
      el.addEventListener('click', stopClick, true);
      window.addEventListener('pointerup', release, true);
      window.addEventListener('pointercancel', release, true);
    };

    const down = (e) => {
      if (id !== null || e.button > 0 || opened) return;
      unhold?.(); // a release that never arrived
      id = e.pointerId; origin = { x: e.clientX, y: e.clientY };
      const total = duration || MANTO.ms(el, '--dur-hold-press') || 500;
      // The fill starts one tick late, so a plain tap never flashes it.
      el.style.setProperty('--ds-hold', `${Math.max(0, total - (MANTO.ms(el, '--dur-tick') || 80))}ms`);
      el.classList.add('is-pressing');
      const pointerId = e.pointerId;
      timer = setTimeout(() => { holdUntilRelease(pointerId); open(); }, total);
    };
    const move = (e) => { if (e.pointerId === id && Math.hypot(e.clientX - origin.x, e.clientY - origin.y) > SLOP) clearHold(); };
    const up = (e) => { if (e.pointerId === id) clearHold(); };
    // Right click, the Menu key and Shift+F10 open at once. A touch hold also fires this: the hold owns that.
    const context = (e) => { e.preventDefault(); if (id === null && !unhold) open(); };
    const menuKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); return close(true, true); }
      if (e.key === 'Tab') return close(false, true);
      const list = items(), i = list.indexOf(document.activeElement);
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
      if (next === undefined) return;
      e.preventDefault(); list.at(next % list.length)?.focus();
    };
    const pick = (e) => { if (e.target.closest('[role="menuitem"]')) close(true, e.detail === 0); };
    // Handled on keydown so a keyboard open is known to be one, also where no Menu key exists.
    const elKey = (e) => {
      if (e.key !== 'ContextMenu' && !(e.key === 'F10' && e.shiftKey)) return;
      e.preventDefault(); open(true);
    };

    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerleave: up, contextmenu: context, keydown: elKey };
    for (const [k, f] of Object.entries(events)) el.addEventListener(k, f);
    menu?.addEventListener('keydown', menuKey);
    menu?.addEventListener('click', pick);
    return {
      open: () => open(), close: () => close(),
      destroy: () => {
        clearHold(); unhold?.(); close(false, true); clearTimeout(leaving);
        if (menu) { menu.hidden = true; menu.inert = false; menu.classList.remove('is-leaving', 'is-instant'); }
        for (const [k, f] of Object.entries(events)) el.removeEventListener(k, f);
        menu?.removeEventListener('keydown', menuKey);
        menu?.removeEventListener('click', pick);
        fill.remove();
        el.append(...label.childNodes); label.remove();
        el.classList.remove('ds-longpress', 'ds-fillbtn');
      },
    };
  };
})();
