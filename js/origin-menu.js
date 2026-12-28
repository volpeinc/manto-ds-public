// origin-menu: the menu grows out of its button and shrinks back into it, like the popover.
// el is the trigger. opts: { menu, onSelect(item) }. Wrap both in .ds-omenu (position: relative).
// The menu sits below the button and never covers it. Scale 0.9 to 1 and opacity, from the
// button's centre, on --dur-enter / --dur-exit, with CSS transitions (interruptible).
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.originMenu = (el, { menu, onSelect } = {}) => {
    let opened = false;
    el.setAttribute('aria-haspopup', 'menu');
    el.setAttribute('aria-expanded', 'false');
    const items = () => [...menu.querySelectorAll('[role^="menuitem"]:not(:disabled)')];

    // Origin: the button's centre, in the menu's own coordinates. Layout offsets only: the menu's
    // transform would skew a getBoundingClientRect, and both sit in the same positioned wrapper.
    const measure = () => {
      menu.style.setProperty('--ds-origin-x', `${el.offsetLeft + el.offsetWidth / 2 - menu.offsetLeft}px`);
      menu.style.setProperty('--ds-origin-y', `${el.offsetTop + el.offsetHeight / 2 - menu.offsetTop}px`);
    };
    const outside = (e) => { if (!menu.contains(e.target) && !el.contains(e.target)) close(false); };
    const open = (at = 0, instant = false) => {
      if (opened) return;
      opened = true;
      measure();
      menu.classList.toggle('is-instant', instant); // keyboard use is never made to wait
      void menu.offsetWidth;
      menu.classList.add('is-open');
      el.setAttribute('aria-expanded', 'true');
      document.addEventListener('pointerdown', outside, true);
      items().at(at)?.focus({ preventScroll: true });
    };
    const close = (refocus = true, instant = false) => {
      if (!opened) return;
      opened = false;
      menu.classList.toggle('is-instant', instant);
      menu.classList.remove('is-open');
      el.setAttribute('aria-expanded', 'false');
      document.removeEventListener('pointerdown', outside, true);
      if (refocus) el.focus({ preventScroll: true });
    };
    const click = (e) => (opened ? close() : open(0, e.detail === 0));
    const buttonKey = (e) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
      e.preventDefault();
      open(e.key === 'ArrowDown' ? 0 : -1, true);
    };
    const menuKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); return close(true, true); }
      if (e.key === 'Tab') return close(false, true);
      const list = items(), i = list.indexOf(document.activeElement);
      const next = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: -1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      list.at(next % list.length)?.focus();
    };
    const pick = (e) => {
      const item = e.target.closest('[role^="menuitem"]');
      if (!item) return;
      onSelect && onSelect(item); // first, so a new button label is what the menu shrinks into
      MANTO.haptic('select');
      MANTO.emit(el, 'select', { item });
      close(true, e.detail === 0);
    };
    el.addEventListener('click', click);
    el.addEventListener('keydown', buttonKey);
    menu.addEventListener('keydown', menuKey);
    menu.addEventListener('click', pick);
    return {
      open: () => open(), close: () => close(),
      destroy: () => {
        close(false, true);
        el.removeEventListener('click', click);
        el.removeEventListener('keydown', buttonKey);
        menu.removeEventListener('keydown', menuKey);
        menu.removeEventListener('click', pick);
        el.removeAttribute('aria-haspopup'); el.removeAttribute('aria-expanded');
      },
    };
  };
})();
