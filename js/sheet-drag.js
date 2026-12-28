// Drag to dismiss a .ds-sheet. Commits on distance (40%) or a downward flick.
(() => {
  const M = window.MANTO;
  M.sheetDrag = (sheet, { scrim, onClose } = {}) => {
    let h = 0, y = 0, stop = null;
    const paint = (v) => { y = v; sheet.style.transform = `translateY(${v}px)`; if (scrim) scrim.style.opacity = Math.max(0, Math.min(1, 1 - v / h)); };
    const clear = () => { stop = null; y = 0; sheet.style.transform = sheet.style.transition = ''; if (scrim) scrim.style.opacity = scrim.style.transition = ''; };
    const shut = () => { sheet.classList.remove('is-open'); scrim && scrim.classList.remove('is-open'); clear(); M.emit(sheet, 'close'); onClose && onClose(); };
    const close = (velocity = 0) => {
      stop && stop();
      stop = M.spring({ from: y, to: h, velocity, duration: M.ms(sheet, '--dur-exit') * 1.6, onUpdate: paint, onDone: shut });
    };
    let base = 0;
    const tracker = M.track(sheet, {
      axis: 'y',
      onStart: (s) => {
        // Scrolled content and form controls keep their own gestures.
        if (s.target.closest('input, textarea, select, [data-ds-no-drag]') || sheet.scrollTop > 0) return false;
        if (sheet.scrollHeight > sheet.clientHeight && !s.target.closest('.ds-sheet__handle, .ds-sheet__title')) return false;
        if (s.dy < 0 && !stop) return false;
        stop && stop(); stop = null;
        h = sheet.offsetHeight; base = y;
        sheet.style.transition = 'none'; if (scrim) scrim.style.transition = 'none';
      },
      onMove: (s) => { const v = base + s.dy; paint(v < 0 ? M.rubber(v, h) : v); },
      onEnd: (s) => {
        if (!s.cancelled && (s.vy > 0.5 || (y > h * 0.4 && s.vy > -0.5))) { M.haptic('tap'); close(s.vy); }
        else stop = M.spring({ from: y, to: 0, velocity: s.vy, duration: M.ms(sheet, '--dur-enter') * 1.4, bounce: 0.15, onUpdate: paint, onDone: clear });
      },
    });
    const key = (e) => { if (e.key === 'Escape' && sheet.classList.contains('is-open')) { stop && stop(); shut(); } };
    document.addEventListener('keydown', key);
    sheet.classList.add('ds-sheet--drag');
    if (sheet.scrollHeight > sheet.clientHeight) sheet.classList.add('has-scroll');
    return { destroy: () => { stop && stop(); clear(); tracker.destroy(); document.removeEventListener('keydown', key); sheet.classList.remove('ds-sheet--drag', 'has-scroll'); } };
  };
})();
