// hold-confirm: the button fills with a strong ease-out while held and slides back on early release.
// opts: { duration, onConfirm(el) }. Screen reader "click" falls back to press twice.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.holdConfirm = (el, { duration, onConfirm } = {}) => {
    let timer = 0, rearm = 0, disarm = 0, holding = false, pointerAt = 0;
    el.classList.add('ds-holdconfirm');
    const fill = document.createElement('span');
    fill.className = 'ds-holdconfirm__fill';
    fill.setAttribute('aria-hidden', 'true');
    fill.textContent = el.textContent.trim();
    const live = document.createElement('span');
    live.className = 'ds-holdconfirm__live';
    live.setAttribute('aria-live', 'polite');
    el.append(fill, live);

    const time = () => duration || MANTO.ms(el, '--dur-hold-confirm') || 900;

    const cancel = () => {
      if (!holding) return;
      holding = false; clearTimeout(timer);
      el.classList.remove('is-holding');
    };
    const confirm = () => {
      holding = false; clearTimeout(timer); clearTimeout(disarm);
      el.classList.remove('is-holding', 'is-armed');
      el.classList.add('is-done');
      live.textContent = 'Confirmed';
      MANTO.haptic('success');
      onConfirm && onConfirm(el);
      MANTO.emit(el, 'confirm', {});
      rearm = setTimeout(() => { el.classList.remove('is-done'); live.textContent = ''; }, MANTO.ms(el, '--dur-linger') || 2400);
    };
    const start = () => {
      if (holding || el.disabled || el.classList.contains('is-done')) return;
      holding = true;
      const ms = time();
      el.style.setProperty('--ds-hold', `${ms}ms`);
      el.classList.add('is-holding');
      MANTO.haptic('tap');
      timer = setTimeout(confirm, ms);
    };

    const down = (e) => { if (e.button > 0) return; pointerAt = e.timeStamp; start(); };
    const move = (e) => {
      if (!holding) return;
      const b = el.getBoundingClientRect();
      if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) cancel();
    };
    const up = (e) => { pointerAt = e.timeStamp; cancel(); };
    const keydown = (e) => {
      if (e.key === 'Escape') return cancel();
      if (e.key !== ' ' && e.key !== 'Enter') return;
      e.preventDefault();
      if (!e.repeat) start();
    };
    const keyup = (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); cancel(); } };
    const click = (e) => {
      // Only synthetic activation (assistive tech) arrives with detail 0 and no recent pointer.
      if (e.detail !== 0 || e.timeStamp - pointerAt < 1000 || el.classList.contains('is-done')) return;
      if (el.classList.contains('is-armed')) return confirm();
      el.classList.add('is-armed');
      live.textContent = 'Activate again to confirm';
      disarm = setTimeout(() => { el.classList.remove('is-armed'); live.textContent = ''; }, MANTO.ms(el, '--dur-linger') * 2 || 4800);
    };
    const context = (e) => e.preventDefault();

    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up, pointerleave: up, keydown, keyup, click, blur: cancel, contextmenu: context };
    for (const [k, f] of Object.entries(events)) el.addEventListener(k, f);
    return {
      destroy: () => {
        cancel(); clearTimeout(rearm); clearTimeout(disarm);
        for (const [k, f] of Object.entries(events)) el.removeEventListener(k, f);
        fill.remove(); live.remove();
        el.classList.remove('ds-holdconfirm', 'is-done', 'is-armed');
      },
    };
  };
})();
