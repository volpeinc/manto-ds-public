// Swipe rows with fixed sides (D-019): Edit on the left (swipe right), Delete on the right (swipe left).
// Short swipe: the button shows and waits for a tap. Full swipe: the action runs.
// Markup: .ds-swipe > .ds-swipe__side--start > button, .ds-swipe__side--end > button, .ds-swipe__content.
// opts: { ignore = '[data-swipe-ignore]', onClick, rest = true, noRest = false, keys = true }.
(() => {
  const M = window.MANTO;
  const FULL = 0.6; // share of the row width that commits
  const EDITABLE = 'input, textarea, select, [contenteditable]';
  let openRow = null; // one open row at a time
  M.swipe = (row, { ignore = '[data-swipe-ignore]', onClick, rest = true, noRest = false, keys = true } = {}) => {
    const allowRest = rest && !noRest;
    const content = row.querySelector('.ds-swipe__content');
    const sides = { 1: row.querySelector('.ds-swipe__side--start'), '-1': row.querySelector('.ds-swipe__side--end') };
    const btn = (dir) => sides[dir]?.querySelector('button');
    let x = 0, base = 0, stop = null, open = 0, armed = false;
    const reveal = (dir) => (sides[dir] && btn(dir) ? btn(dir).offsetWidth : 0);
    const paint = (v) => {
      x = v;
      content.style.transform = v ? `translateX(${v}px)` : '';
      row.classList.toggle('is-start', v > 0); row.classList.toggle('is-end', v < 0);
      // Past the commit point the button leaves its corner and rides the edge of the content.
      for (const dir of [1, -1]) if (btn(dir)) btn(dir).style.transform = armed && Math.sign(v) === dir ? `translateX(${v - dir * reveal(dir)}px)` : '';
    };
    const settle = (to, velocity = 0, done, bounce = 0) => {
      stop && stop();
      stop = M.spring({ from: x, to, velocity, duration: M.ms(row, '--dur-base') * 1.5, bounce, onUpdate: paint, onDone: () => { stop = null; done && done(); } });
    };
    const show = (dir, velocity, dragged = false) => {
      if (dir && openRow && openRow !== api) openRow.close();
      openRow = dir ? api : openRow === api ? null : openRow;
      open = dir; armed = false; row.classList.remove('is-armed');
      settle(dir * reveal(dir), velocity, undefined, dragged && dir ? 0.12 : 0);
    };
    const commit = (dir, velocity) => {
      if (openRow && openRow !== api) openRow.close();
      settle(dir * row.offsetWidth, velocity, () => { btn(dir)?.click(); });
    };
    const tracker = M.track(content, {
      axis: 'x',
      onStart: (s) => {
        if (ignore && s.target?.closest?.(ignore)) return false;
        stop && stop(); stop = null; base = x; row.classList.add('is-dragging');
      },
      onMove: (s) => {
        let v = base + s.dx;
        const dir = Math.sign(v);
        if (dir && !sides[dir]) v = M.rubber(v, row.offsetWidth * 0.3);
        const now = !!sides[dir] && Math.abs(v) > row.offsetWidth * FULL;
        if (now !== armed) { armed = now; row.classList.toggle('is-armed', now); if (now) M.haptic('hold'); }
        paint(v);
      },
      onEnd: (s) => {
        row.classList.remove('is-dragging');
        const dir = Math.sign(x);
        if (s.cancelled) return show(allowRest ? open : 0);
        if (armed) return commit(dir, s.vx);
        if (!allowRest) return show(0, s.vx, true);
        // A flick reveals, it never commits: destructive actions need distance or a tap.
        const flick = Math.abs(s.vx) > 0.5;
        const keep = sides[dir] && (flick ? Math.sign(s.vx) === dir : Math.abs(x) > reveal(dir) / 2);
        if (keep && !open) M.haptic('select');
        show(keep ? dir : 0, s.vx, true);
      },
    });
    const sideOf = (el) => (sides[1]?.contains(el) ? 1 : sides['-1']?.contains(el) ? -1 : 0);
    const focusin = (e) => { if (allowRest && sideOf(e.target) && e.target.matches(':focus-visible')) show(sideOf(e.target)); };
    const focusout = (e) => { if (sideOf(e.target) && !row.contains(e.relatedTarget)) show(0); };
    const key = (e) => {
      if (e.key === 'Escape' && open) {
        if (sideOf(document.activeElement)) { row.tabIndex = -1; row.focus({ preventScroll: true }); }
        show(0);
        return;
      }
      if (!keys || e.ctrlKey || e.metaKey || e.altKey || e.target?.closest?.(EDITABLE)) return;
      if ((e.key === 'e' || e.key === 'E') && btn(1)) { e.preventDefault(); btn(1).click(); }
      else if ((e.key === 'Delete' || e.key === 'Backspace') && btn(-1)) { e.preventDefault(); btn(-1).click(); }
    };
    const click = (e) => {
      const dir = sideOf(e.target);
      if (dir) { M.emit(row, 'action', { side: dir === 1 ? 'start' : 'end' }); show(0); }
      else if (open) show(0);
      else if (onClick && (!ignore || !e.target?.closest?.(ignore))) onClick(e, row);
    };
    row.addEventListener('focusin', focusin); row.addEventListener('focusout', focusout); row.addEventListener('keydown', key); row.addEventListener('click', click);
    const api = {
      open: (side = 'end') => show(side === 'start' ? 1 : -1),
      close: () => show(0),
      destroy: () => {
        stop && stop(); armed = false; paint(0); row.classList.remove('is-armed', 'is-dragging'); tracker.destroy();
        row.removeEventListener('focusin', focusin); row.removeEventListener('focusout', focusout); row.removeEventListener('keydown', key); row.removeEventListener('click', click);
        if (openRow === api) openRow = null;
      },
    };
    return api;
  };
})();
