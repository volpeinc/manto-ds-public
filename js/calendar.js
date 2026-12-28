// calendar: month grid, week strip, day agenda and date picker.
// Roving focus, arrow/Page/Home/End keys, today/selected/marked days. Keyboard moves are instant (D-026).
// Classic script, zero deps, attaches to window.MANTO, uses textContent for all data.
// MANTO.calendar(el, { view: 'month'|'week', value, today, min, max, marks, events, agenda, input, onSelect })
//   -> { getDate(), setDate(iso), setView(v), goToday(), destroy() }
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'];

  const pad = (n) => String(n).padStart(2, '0');
  const toIso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromIso = (s) => {
    if (!s || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return null;
    const [y, m, d] = s.split('-').map(Number);
    return new Date(y, m - 1, d);
  };
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const addMonths = (d, n) => {
    const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
    const maxDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), maxDay));
  };
  const monIndex = (d) => (d.getDay() + 6) % 7; // Monday = 0
  const startOfWeek = (d) => addDays(d, -monIndex(d));

  MANTO.calendar = (el, opts = {}) => {
    const todayDate = fromIso(opts.today) || new Date();
    const todayIso = toIso(todayDate);
    const minIso = opts.min || null;
    const maxIso = opts.max || null;
    const events = opts.events || {};
    const markSet = new Set(opts.marks || Object.keys(events));
    const agendaEl = opts.agenda || null;
    const inputEl = opts.input || null;

    let view = opts.view === 'week' ? 'week' : 'month';
    let selected = fromIso(opts.value || (inputEl && inputEl.value)) || new Date(todayDate.getFullYear(), todayDate.getMonth(), todayDate.getDate());
    let focused = new Date(selected.getFullYear(), selected.getMonth(), selected.getDate());

    el.classList.add('ds-cal');
    el.classList.toggle('ds-cal--week', view === 'week');

    const head = document.createElement('div');
    head.className = 'ds-cal__head';
    const title = document.createElement('h2');
    title.className = 'ds-cal__title';
    title.setAttribute('aria-live', 'polite');

    const nav = document.createElement('div');
    nav.className = 'ds-cal__nav';
    const mkBtn = (text, label, act) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ds-cal__btn';
      b.textContent = text;
      b.setAttribute('aria-label', label);
      b.dataset.calAct = act;
      return b;
    };
    const prevBtn = mkBtn('\u2039', 'Previous', 'prev');
    const todayBtn = mkBtn('Today', 'Jump to today', 'today');
    const nextBtn = mkBtn('\u203a', 'Next', 'next');
    nav.append(prevBtn, todayBtn, nextBtn);
    head.append(title, nav);

    const weekdays = document.createElement('div');
    weekdays.className = 'ds-cal__weekdays';
    weekdays.setAttribute('aria-hidden', 'true');
    DAYS.forEach((d) => {
      const s = document.createElement('span');
      s.className = 'ds-cal__weekday';
      s.textContent = d;
      weekdays.append(s);
    });

    const grid = document.createElement('div');
    grid.className = 'ds-cal__grid';
    grid.setAttribute('role', 'grid');

    el.textContent = '';
    el.append(head, weekdays, grid);

    const isDisabled = (iso) => (minIso && iso < minIso) || (maxIso && iso > maxIso);

    const renderAgenda = () => {
      if (!agendaEl) return;
      const iso = toIso(selected);
      const list = events[iso] || [];
      agendaEl.classList.add('ds-agenda');
      agendaEl.textContent = '';

      const ahead = document.createElement('div');
      ahead.className = 'ds-agenda__head';
      const atitle = document.createElement('h3');
      atitle.className = 'ds-agenda__title';
      atitle.textContent = `${DAYS[monIndex(selected)]} ${selected.getDate()} ${MONTHS[selected.getMonth()]}`;
      const acount = document.createElement('span');
      acount.className = 'ds-agenda__count';
      acount.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;
      ahead.append(atitle, acount);
      agendaEl.append(ahead);

      if (!list.length) {
        const empty = document.createElement('div');
        empty.className = 'ds-agenda__empty';
        empty.textContent = 'No sessions scheduled.';
        agendaEl.append(empty);
        return;
      }

      const ul = document.createElement('ul');
      ul.className = 'ds-agenda__list';
      list.forEach((item) => {
        const li = document.createElement('li');
        li.className = 'ds-agenda__item';
        const main = document.createElement('span');
        main.className = 'ds-agenda__main';
        const lbl = document.createElement('span');
        lbl.className = 'ds-agenda__label';
        lbl.textContent = item.title || '';
        main.append(lbl);
        if (item.meta) {
          const meta = document.createElement('span');
          meta.className = 'ds-agenda__meta';
          meta.textContent = item.meta;
          main.append(meta);
        }
        if (item.time) {
          const tm = document.createElement('span');
          tm.className = 'ds-agenda__time';
          tm.textContent = item.time;
          li.append(tm);
        }
        li.append(main);
        ul.append(li);
      });
      agendaEl.append(ul);
    };

    const render = (focusActive = false) => {
      el.classList.toggle('ds-cal--week', view === 'week');
      weekdays.hidden = view === 'week';
      const selIso = toIso(selected);
      const focIso = toIso(focused);
      const curMonth = focused.getMonth();

      let cells = [];
      if (view === 'week') {
        const start = startOfWeek(focused);
        for (let i = 0; i < 7; i++) cells.push(addDays(start, i));
        const end = cells[6];
        title.textContent = start.getMonth() === end.getMonth()
          ? `${MONTHS[start.getMonth()]} ${start.getFullYear()}`
          : `${MONTHS[start.getMonth()].slice(0, 3)} / ${MONTHS[end.getMonth()].slice(0, 3)} ${end.getFullYear()}`;
        prevBtn.setAttribute('aria-label', 'Previous week');
        nextBtn.setAttribute('aria-label', 'Next week');
      } else {
        const first = new Date(focused.getFullYear(), curMonth, 1);
        const start = startOfWeek(first);
        for (let i = 0; i < 42; i++) cells.push(addDays(start, i));
        title.textContent = `${MONTHS[curMonth]} ${focused.getFullYear()}`;
        prevBtn.setAttribute('aria-label', 'Previous month');
        nextBtn.setAttribute('aria-label', 'Next month');
      }

      grid.textContent = '';
      grid.setAttribute('aria-label', title.textContent);
      let activeBtn = null;

      cells.forEach((d) => {
        const iso = toIso(d);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ds-cal__day';
        btn.dataset.date = iso;
        btn.setAttribute('role', 'gridcell');
        btn.setAttribute('aria-label', `${DAYS[monIndex(d)]} ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`);
        btn.tabIndex = iso === focIso ? 0 : -1;
        if (iso === focIso) activeBtn = btn;

        if (view === 'month' && d.getMonth() !== curMonth) btn.classList.add('is-outside');
        if (iso === todayIso) { btn.classList.add('is-today'); btn.setAttribute('aria-current', 'date'); }
        if (iso === selIso) { btn.classList.add('is-selected'); btn.setAttribute('aria-selected', 'true'); }
        else btn.setAttribute('aria-selected', 'false');
        if (isDisabled(iso)) btn.disabled = true;

        if (view === 'week') {
          const dow = document.createElement('span');
          dow.className = 'ds-cal__dow';
          dow.textContent = DAYS[monIndex(d)];
          btn.append(dow);
        }
        const num = document.createElement('span');
        num.textContent = String(d.getDate());
        btn.append(num);

        if (markSet.has(iso)) {
          const mark = document.createElement('span');
          mark.className = 'ds-cal__mark';
          mark.setAttribute('aria-hidden', 'true');
          btn.append(mark);
        }
        grid.append(btn);
      });

      if (focusActive && activeBtn) activeBtn.focus({ preventScroll: true });
      renderAgenda();
    };

    const selectDate = (d, { emit = true, focusActive = false } = {}) => {
      const iso = toIso(d);
      if (isDisabled(iso)) return;
      selected = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      focused = new Date(selected.getFullYear(), selected.getMonth(), selected.getDate());
      if (inputEl && inputEl.value !== iso) inputEl.value = iso;
      render(focusActive);
      if (emit) {
        opts.onSelect && opts.onSelect(iso, selected);
        MANTO.emit && MANTO.emit(el, 'select', { date: iso });
      }
    };

    const moveFocus = (d) => {
      focused = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      render(true);
    };

    const onClick = (e) => {
      const actBtn = e.target.closest('[data-cal-act]');
      if (actBtn) {
        const act = actBtn.dataset.calAct;
        if (act === 'prev') moveFocus(view === 'week' ? addDays(focused, -7) : addMonths(focused, -1));
        else if (act === 'next') moveFocus(view === 'week' ? addDays(focused, 7) : addMonths(focused, 1));
        else if (act === 'today') selectDate(todayDate, { focusActive: false });
        return;
      }
      const dayBtn = e.target.closest('.ds-cal__day');
      if (dayBtn && !dayBtn.disabled) {
        const d = fromIso(dayBtn.dataset.date);
        if (d) selectDate(d, { focusActive: true });
      }
    };

    const onKeyDown = (e) => {
      if (!e.target.closest('.ds-cal__day')) return;
      let next = null;
      if (e.key === 'ArrowLeft') next = addDays(focused, -1);
      else if (e.key === 'ArrowRight') next = addDays(focused, 1);
      else if (e.key === 'ArrowUp') next = addDays(focused, -7);
      else if (e.key === 'ArrowDown') next = addDays(focused, 7);
      else if (e.key === 'Home') next = startOfWeek(focused);
      else if (e.key === 'End') next = addDays(startOfWeek(focused), 6);
      else if (e.key === 'PageUp') next = addMonths(focused, e.shiftKey ? -12 : -1);
      else if (e.key === 'PageDown') next = addMonths(focused, e.shiftKey ? 12 : 1);
      else if (e.key === 't' || e.key === 'T') { e.preventDefault(); selectDate(todayDate, { focusActive: true }); return; }
      else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectDate(focused, { focusActive: true }); return; }
      if (!next) return;
      e.preventDefault();
      moveFocus(next);
    };

    const onInputChange = () => {
      const d = fromIso(inputEl.value);
      if (d) selectDate(d, { emit: false });
    };

    el.addEventListener('click', onClick);
    el.addEventListener('keydown', onKeyDown);
    inputEl?.addEventListener('change', onInputChange);

    if (inputEl && !inputEl.value) inputEl.value = toIso(selected);
    render(false);

    return {
      getDate: () => toIso(selected),
      setDate: (iso) => { const d = fromIso(iso); if (d) selectDate(d, { emit: false }); },
      setView: (v) => { view = v === 'week' ? 'week' : 'month'; render(false); },
      goToday: () => selectDate(todayDate),
      destroy() {
        el.removeEventListener('click', onClick);
        el.removeEventListener('keydown', onKeyDown);
        inputEl?.removeEventListener('change', onInputChange);
        el.textContent = '';
        el.classList.remove('ds-cal', 'ds-cal--week');
      },
    };
  };
})();
