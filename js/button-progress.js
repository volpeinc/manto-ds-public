// button-progress: the button narrows into its own progress bar and turns back when done.
// opts: { run(report) => Promise, doneLabel }. report takes 0..1.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.buttonProgress = (el, { run, doneLabel = 'Done' } = {}) => {
    let busy = false, timer = 0, dead = false;
    el.classList.add('ds-bprog');
    const idle = el.textContent.trim();
    el.textContent = '';
    const make = (cls) => { const n = document.createElement('span'); n.className = cls; el.appendChild(n); return n; };
    const face = make('ds-bprog__face'), fill = make('ds-bprog__fill'), label = make('ds-bprog__label'), live = make('ds-sr');
    face.appendChild(fill);
    face.setAttribute('aria-hidden', 'true');
    live.setAttribute('aria-live', 'polite');
    label.textContent = idle;
    const set = (p) => { fill.style.transform = `scaleX(${Math.min(1, Math.max(0, p))})`; };
    const reset = () => { el.classList.remove('is-done', 'is-failed'); label.textContent = idle; live.textContent = ''; set(0); el.removeAttribute('aria-disabled'); busy = false; };

    const click = async () => {
      if (busy) return;
      busy = true;
      el.style.minWidth = `${el.offsetWidth}px`; // the label changes, the button must not
      el.setAttribute('aria-disabled', 'true');
      el.classList.add('is-busy');
      live.textContent = `${idle}: in progress`;
      set(0);
      let ok = true;
      try { await (run && run(set)); } catch (error) { ok = false; MANTO.emit(el, 'progress-error', { error }); }
      if (dead) return;
      if (ok) set(1);
      // Let the bar be seen full before it turns back into a button.
      timer = setTimeout(() => {
        el.classList.remove('is-busy');
        el.classList.add(ok ? 'is-done' : 'is-failed');
        label.textContent = live.textContent = ok ? doneLabel : 'Failed, try again';
        MANTO.haptic(ok ? 'success' : 'warn');
        if (ok) MANTO.emit(el, 'progress-done', {});
        timer = setTimeout(reset, MANTO.ms(el, '--dur-linger') || 2400);
      }, MANTO.ms(el, '--dur-enter') || 250);
    };
    el.addEventListener('click', click);
    return {
      destroy: () => {
        dead = true; clearTimeout(timer); el.removeEventListener('click', click);
        el.textContent = idle; el.style.minWidth = ''; el.removeAttribute('aria-disabled');
        el.classList.remove('ds-bprog', 'is-busy', 'is-done', 'is-failed');
      },
    };
  };
})();
