// MANTO recipe: tab-indicator. A tablist with one active pill that glides between tabs.
// The pill spans the whole tablist; two clip-path insets reveal the active window. The front
// edge (the one facing the direction of travel) moves on a short spring, and the back edge
// catches up on a longer one. Both directions. Arrow keys (wrapping), Home and End move and
// select. Emits ds:change with { index }.
// Markup: el is the tablist (position: relative, tabs fill its height), tabs are [role="tab"].
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.tabIndicator = (el, opts = {}) => {
    const tabs = () => [...el.querySelectorAll('[role="tab"]')];
    const pill = el.querySelector('.ds-tabs__pill') ||
      el.insertBefore(Object.assign(document.createElement('span'), { className: 'ds-tabs__pill' }), el.firstChild);

    el.setAttribute('role', 'tablist');
    pill.setAttribute('aria-hidden', 'true');

    let index = -1;
    let left = 0, right = 0;               // visible window of the pill, px from the tablist's left
    let stopFront = () => {}, stopBack = () => {};

    // Paint the window as clip-path insets. The pill is as wide as the scrollable tablist.
    const render = () => {
      const w = el.scrollWidth, l = Math.min(left, right), r = Math.max(left, right);
      pill.style.setProperty('--ds-pill-w', `${w}px`);
      pill.style.clipPath = `inset(0 ${Math.max(0, w - r)}px 0 ${Math.max(0, l)}px round var(--r-full))`;
    };

    const windowOf = (tab) => ({ l: tab.offsetLeft, r: tab.offsetLeft + tab.offsetWidth });

    // One edge on one spring. Returns the stop function.
    const drive = (edge, to, durToken) => MANTO.spring({
      from: edge === 'l' ? left : right,
      to,
      duration: MANTO.ms(el, durToken),
      bounce: 0,
      precision: 0.5, // px
      onUpdate: (v) => { if (edge === 'l') left = v; else right = v; render(); },
    });

    const move = (tab, { animate = true } = {}) => {
      const t = windowOf(tab);
      stopFront();
      stopBack();
      if (!animate || MANTO.reduced()) { left = t.l; right = t.r; render(); return; }

      // Travel direction from the centres. Front edge leads, back edge trails.
      const dir = (t.l + t.r) / 2 >= (left + right) / 2 ? 1 : -1;
      const front = dir > 0 ? 'r' : 'l', back = dir > 0 ? 'l' : 'r';
      stopFront = drive(front, t[front], '--dur-fast');
      stopBack = drive(back, t[back], '--dur-base');
    };

    const select = (i, { animate = true } = {}) => {
      const list = tabs(), tab = list[i];
      if (!tab) return;
      index = i;
      list.forEach((t, n) => {
        const on = n === i;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        t.classList.toggle('is-active', on);
      });
      move(tab, { animate });
    };

    // Commit a user choice: select, haptic, notify.
    // Keys snap (animate: false): repeated arrows should not queue glides. Pointer taps keep the glide.
    const choose = (i, { animate = true } = {}) => {
      if (i === index) return;
      select(i, { animate });
      MANTO.haptic('tap');
      MANTO.emit(el, 'change', { index: i });
    };

    const onClick = (e) => {
      const i = tabs().indexOf(e.target.closest('[role="tab"]'));
      if (i >= 0) choose(i);
    };

    const onKey = (e) => {
      const list = tabs(), cur = list.indexOf(e.target.closest('[role="tab"]'));
      if (cur < 0) return;
      const n = list.length;
      const next = {
        ArrowRight: (cur + 1) % n,
        ArrowLeft: (cur - 1 + n) % n,
        Home: 0,
        End: n - 1,
      }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      list[next].focus();
      choose(next, { animate: false });
    };

    el.addEventListener('click', onClick);
    el.addEventListener('keydown', onKey);

    // Keep the window on its tab when the layout changes; no animation for a resize.
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      if (index >= 0) select(index, { animate: false });
    });
    ro && ro.observe(el);

    const start = opts.index ?? Math.max(0, tabs().findIndex((t) => t.getAttribute('aria-selected') === 'true'));
    select(start, { animate: false });

    return {
      select: (i) => choose(i),
      get index() { return index; },
      destroy() {
        stopFront();
        stopBack();
        ro && ro.disconnect();
        el.removeEventListener('click', onClick);
        el.removeEventListener('keydown', onKey);
        el.removeAttribute('role');
        pill.style.clipPath = '';
        pill.style.removeProperty('--ds-pill-w');
      },
    };
  };
})();
