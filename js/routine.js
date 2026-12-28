// routine: checklist, steps indicator, countdown, streak. Each returns { destroy() } plus its own calls.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  // MANTO.checklist(el, { onChange(done, total) }). Native checkboxes; [data-count] shows "2 of 5".
  MANTO.checklist = (el, { onChange } = {}) => {
    const boxes = () => [...el.querySelectorAll('input[type="checkbox"]')];
    const count = el.querySelector('[data-count]');
    const state = () => ({ done: boxes().filter((b) => b.checked).length, total: boxes().length });
    const paint = () => { const { done, total } = state(); if (count) count.textContent = `${done} of ${total}`; };
    const change = () => {
      paint();
      const { done, total } = state();
      if (total && done === total) MANTO.haptic('success');
      onChange && onChange(done, total);
      MANTO.emit(el, 'change', { done, total });
    };
    el.addEventListener('change', change);
    paint();
    return {
      state,
      reset() { boxes().forEach((b) => { b.checked = false; }); paint(); },
      destroy() { el.removeEventListener('change', change); },
    };
  };

  // MANTO.steps(ol) => { go(index), index }. Earlier steps are done, one is current.
  MANTO.steps = (el) => {
    const items = () => [...el.querySelectorAll('.ds-steps__item')];
    let index = Math.max(0, items().findIndex((n) => n.getAttribute('aria-current') === 'step'));
    const go = (next) => {
      const list = items();
      index = Math.max(0, Math.min(list.length, next)); // list.length: every step is done
      list.forEach((n, i) => {
        n.classList.toggle('is-done', i < index);
        if (i === index) n.setAttribute('aria-current', 'step'); else n.removeAttribute('aria-current');
        // The check mark is drawn by CSS; say it in words too.
        let said = n.querySelector('.ds-sr');
        if (!said) { said = document.createElement('span'); said.className = 'ds-sr'; n.appendChild(said); }
        said.textContent = i < index ? ', done' : '';
      });
      MANTO.emit(el, 'change', { index });
    };
    go(index);
    return { go, get index() { return index; }, destroy() {} };
  };

  const clock = (s) => {
    const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = String(s % 60).padStart(2, '0');
    return h ? `${h}:${String(m).padStart(2, '0')}:${r}` : `${m}:${r}`;
  };

  // MANTO.countdown(el, { seconds, onEnd }). Parts: .ds-timer__time, .ds-bar > i,
  // [data-timer="toggle"|"reset"], [data-timer-status]. Time comes from a deadline, so a sleeping tab stays right.
  MANTO.countdown = (el, { seconds = 60, onEnd } = {}) => {
    const out = el.querySelector('.ds-timer__time'), fill = el.querySelector('.ds-bar > i'), bar = el.querySelector('[role="progressbar"]');
    const toggle = el.querySelector('[data-timer="toggle"]'), status = el.querySelector('[data-timer-status]');
    let total = seconds, left = seconds * 1000, until = 0, timer = 0;

    const paint = () => {
      const s = Math.ceil(left / 1000), pct = total ? Math.round((left / (total * 1000)) * 100) : 0;
      out.textContent = clock(s);
      if (fill) fill.dataset.v = pct;
      if (bar) bar.setAttribute('aria-valuenow', pct);
      if (toggle) toggle.textContent = timer ? 'Pause' : 'Start';
      el.classList.toggle('is-done', left <= 0);
    };
    const stop = () => { clearInterval(timer); timer = 0; };
    const tick = () => {
      left = Math.max(0, until - Date.now());
      if (!left) {
        stop();
        MANTO.haptic('success');
        if (status) status.textContent = 'Time is up';
        onEnd && onEnd();
        MANTO.emit(el, 'end');
      }
      paint();
    };
    const start = () => {
      if (timer) return;
      if (left <= 0) left = total * 1000;
      if (status) status.textContent = '';
      until = Date.now() + left;
      timer = setInterval(tick, 200);
      paint();
    };
    const pause = () => { if (!timer) return; left = Math.max(0, until - Date.now()); stop(); paint(); };
    const reset = (next = total) => { stop(); total = next; left = next * 1000; if (status) status.textContent = ''; paint(); };
    const click = (e) => {
      const act = e.target.closest('[data-timer]')?.dataset.timer;
      if (act === 'toggle') (timer ? pause : start)();
      if (act === 'reset') reset();
    };
    const wake = () => { if (timer && !document.hidden) tick(); };
    el.addEventListener('click', click);
    document.addEventListener('visibilitychange', wake);
    paint();
    return {
      start, pause, reset,
      get remaining() { return Math.ceil(left / 1000); },
      destroy() { stop(); el.removeEventListener('click', click); document.removeEventListener('visibilitychange', wake); },
    };
  };

  // MANTO.streak(el, { days }) with days oldest first, each { label, done }; the last one is today.
  // An unfinished today does not break the run.
  MANTO.streak = (el, { days = [] } = {}) => {
    const num = el.querySelector('.ds-streak__num'), list = el.querySelector('.ds-streak__days');
    const update = (next) => {
      let i = next.length - 1, run = 0;
      if (i >= 0 && !next[i].done) i -= 1;
      while (i >= 0 && next[i].done) { run += 1; i -= 1; }
      num.textContent = run;
      list.replaceChildren(...next.map((day, n) => {
        const today = n === next.length - 1;
        const li = document.createElement('li');
        li.className = `ds-streak__day${day.done ? ' is-done' : ''}${today ? ' is-today' : ''}`;
        const said = document.createElement('span');
        said.className = 'ds-sr';
        said.textContent = `${day.label}${today ? ', today' : ''}: ${day.done ? 'done' : 'not done'}`;
        li.appendChild(said);
        return li;
      }));
    };
    update(days);
    return { update, destroy() { list.replaceChildren(); } };
  };
})();
