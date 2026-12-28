// MANTO recipe: popover. A dialog that scales and fades out of its trigger.
// MANTO.popover(trigger, { panel }) where panel defaults to the .ds-popover in the trigger's parent.
// One spring drives scale and opacity together, so open and close are interruptible.
// Escape closes and returns focus to the trigger; a pointer down outside closes without moving focus.
// Emits ds:open and ds:close on the trigger.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const FROM_SCALE = 0.9; // closed, the panel sits at 90% at the trigger and opacity 0; open, it rests at 100%

  MANTO.popover = (trigger, opts = {}) => {
    const panel = typeof opts.panel === 'string' ? document.querySelector(opts.panel)
      : opts.panel || trigger.parentElement.querySelector('.ds-popover');
    if (!panel) throw new Error('MANTO.popover: no panel found');

    if (!panel.id) panel.id = `ds-popover-${Math.random().toString(36).slice(2, 8)}`;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-controls', panel.id);
    trigger.setAttribute('aria-expanded', 'false');
    panel.setAttribute('role', 'dialog');
    panel.tabIndex = -1;

    let open = false, p = 0, stop = () => {};

    // p runs 0 (closed) to 1 (open). Scale and opacity both follow it.
    const render = (v) => {
      p = v;
      panel.style.transform = `scale(${FROM_SCALE + (1 - FROM_SCALE) * v})`;
      panel.style.opacity = String(v);
    };

    // Origin: the trigger's centre, in the panel's own coordinates. Taken from layout offsets, not
    // from getBoundingClientRect, because the panel's scale (and its old origin) would skew a rect.
    const setOrigin = () => {
      const parent = panel.offsetParent, t = trigger.getBoundingClientRect(), pr = parent.getBoundingClientRect();
      const triggerX = t.left - pr.left - parent.clientLeft + t.width / 2;
      const triggerY = t.top - pr.top - parent.clientTop + t.height / 2;
      panel.style.setProperty('--ds-origin-x', `${triggerX - panel.offsetLeft}px`);
      panel.style.setProperty('--ds-origin-y', `${triggerY - panel.offsetTop}px`);
    };

    const animateTo = (target, duration, onDone) => {
      stop();
      // p is a 0..1 progress, so the spring's px default (0.5) would end it at p≈0.5. Use 0.001.
      stop = MANTO.spring({ from: p, to: target, duration, bounce: 0, precision: 0.001, onUpdate: render, onDone });
    };

    const onDocKey = (e) => {
      if (e.key === 'Escape' && open) { e.preventDefault(); close({ restoreFocus: true, instant: true }); }
    };

    // Keyboard and Escape snap (no spring): the panel appears or leaves in one frame. The inline
    // transition is cleared after a reflow, so the next pointer open animates again.
    const snapTo = (target) => {
      stop();
      panel.style.transition = 'none';
      render(target);
      void panel.offsetWidth;
      panel.style.transition = '';
    };
    const onDocDown = (e) => {
      if (open && !panel.contains(e.target) && !trigger.contains(e.target)) close({ restoreFocus: false });
    };

    function openPanel({ instant = false } = {}) {
      if (open) return;
      open = true;
      trigger.setAttribute('aria-expanded', 'true');
      panel.classList.add('is-open');
      setOrigin();
      if (instant) snapTo(1);
      else animateTo(1, MANTO.ms(panel, '--dur-enter'));
      panel.focus({ preventScroll: true });
      MANTO.haptic('select');
      document.addEventListener('keydown', onDocKey);
      document.addEventListener('pointerdown', onDocDown, true);
      MANTO.emit(trigger, 'open', {});
    }

    function close({ restoreFocus = true, instant = false } = {}) {
      if (!open) return;
      open = false;
      const hadFocus = panel.contains(document.activeElement);
      trigger.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', onDocKey);
      document.removeEventListener('pointerdown', onDocDown, true);
      if (instant) {
        snapTo(0);
        panel.classList.remove('is-open');
      } else {
        // Exit is faster than enter: --dur-exit against --dur-enter.
        // Hidden only once the spring lands, so a reopen mid-exit keeps the panel visible.
        animateTo(0, MANTO.ms(panel, '--dur-exit'), () => { if (!open) panel.classList.remove('is-open'); });
      }
      if (restoreFocus && hadFocus) trigger.focus({ preventScroll: true });
      MANTO.emit(trigger, 'close', {});
    }

    // A click with detail 0 came from the keyboard (Enter or Space), so it snaps.
    const onTrigger = (e) => {
      const instant = e.detail === 0;
      if (open) close({ restoreFocus: true, instant });
      else openPanel({ instant });
    };

    render(0);
    trigger.addEventListener('click', onTrigger);

    return {
      open: openPanel,
      close: () => close({ restoreFocus: true }),
      get isOpen() { return open; },
      destroy() {
        stop();
        trigger.removeEventListener('click', onTrigger);
        document.removeEventListener('keydown', onDocKey);
        document.removeEventListener('pointerdown', onDocDown, true);
        ['aria-haspopup', 'aria-controls', 'aria-expanded'].forEach((a) => trigger.removeAttribute(a));
        panel.classList.remove('is-open');
        panel.style.transform = '';
        panel.style.opacity = '';
      },
    };
  };
})();
