// stepper: plus/minus number entry with tap-to-edit inline input.
// Classic script, zero deps, attaches to window.MANTO.
// MANTO.stepper(el, { value, min, max, step, unit, onChange }) -> { getValue(), setValue(v), edit(), destroy() }
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.stepper = (el, { value = 0, min = -Infinity, max = Infinity, step = 1, unit = '', onChange } = {}) => {
    const dec = el.querySelector('[data-step="-1"]');
    const inc = el.querySelector('[data-step="1"]');
    const valBtn = el.querySelector('.ds-stepper__val');
    let cur = Number(value) || 0;
    let editing = false;
    let input = null;

    const round = (n) => Math.round(n * 1000) / 1000;
    const clamp = (n) => Math.max(min, Math.min(max, round(n)));

    const render = () => {
      if (valBtn) {
        valBtn.textContent = '';
        valBtn.append(document.createTextNode(String(cur)));
        if (unit) {
          const u = document.createElement('span');
          u.className = 'ds-stepper__unit';
          u.textContent = unit;
          valBtn.append(u);
        }
      }
      if (dec) dec.disabled = cur <= min;
      if (inc) inc.disabled = cur >= max;
    };

    const setValue = (next, { emit = true } = {}) => {
      const clamped = clamp(next);
      if (clamped === cur) { render(); return; }
      cur = clamped;
      render();
      if (emit) {
        onChange && onChange(cur);
        MANTO.emit && MANTO.emit(el, 'change', { value: cur });
      }
    };

    const finishEdit = (commit) => {
      if (!editing || !input) return;
      const raw = input.value.trim().replace(',', '.');
      const parsed = Number(raw);
      const restore = input;
      editing = false;
      input = null;
      restore.replaceWith(valBtn);
      if (commit && raw !== '' && Number.isFinite(parsed)) setValue(parsed);
      else render();
      valBtn.focus({ preventScroll: true });
    };

    const edit = () => {
      if (editing || !valBtn || !valBtn.classList.contains('ds-stepper__val--edit')) return;
      editing = true;
      input = document.createElement('input');
      input.type = 'text';
      input.inputMode = 'decimal';
      input.className = 'ds-stepper__input';
      input.value = String(cur);
      input.setAttribute('aria-label', valBtn.getAttribute('aria-label') || 'Edit value');
      input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); finishEdit(true); }
        else if (e.key === 'Escape') { e.preventDefault(); finishEdit(false); }
      });
      input.addEventListener('blur', () => finishEdit(true));
      valBtn.replaceWith(input);
      input.focus();
      input.select();
    };

    const onDec = () => setValue(cur - step);
    const onInc = () => setValue(cur + step);
    const onValClick = () => edit();
    const onValKey = (e) => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); setValue(cur + step); }
      else if (e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); setValue(cur - step); }
    };

    dec?.addEventListener('click', onDec);
    inc?.addEventListener('click', onInc);
    valBtn?.addEventListener('click', onValClick);
    valBtn?.addEventListener('keydown', onValKey);
    render();

    return {
      getValue: () => cur,
      setValue: (v) => setValue(v, { emit: false }),
      edit,
      destroy() {
        if (editing) finishEdit(false);
        dec?.removeEventListener('click', onDec);
        inc?.removeEventListener('click', onInc);
        valBtn?.removeEventListener('click', onValClick);
        valBtn?.removeEventListener('keydown', onValKey);
      },
    };
  };
})();
