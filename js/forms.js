// forms: validation timing (first on blur, then on every input), date range order, search clear, slider value.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  let uid = 0;

  // Controls opt in with a .ds-formfield wrapper. data-error overrides the browser's message.
  MANTO.validate = (form, { onSubmit } = {}) => {
    const touched = new WeakSet();
    const noValidate = form.noValidate;
    form.noValidate = true;
    const controls = () => [...form.querySelectorAll('input, select, textarea')].filter((c) => c.willValidate);
    const slot = (control) => {
      const field = control.closest('.ds-formfield');
      if (!field) return null;
      let node = field.querySelector('.ds-fielderror');
      if (!node) { node = document.createElement('span'); node.className = 'ds-fielderror'; field.appendChild(node); }
      if (!node.id) node.id = `ds-err-${++uid}`;
      return node;
    };
    const check = (control) => {
      const node = slot(control), ok = control.validity.valid;
      const ids = new Set((control.getAttribute('aria-describedby') || '').split(' ').filter(Boolean));
      if (node) {
        node.textContent = ok ? '' : control.dataset.error || control.validationMessage;
        ok ? ids.delete(node.id) : ids.add(node.id);
      }
      ok ? control.removeAttribute('aria-invalid') : control.setAttribute('aria-invalid', 'true');
      ids.size ? control.setAttribute('aria-describedby', [...ids].join(' ')) : control.removeAttribute('aria-describedby');
      return ok;
    };
    const blur = (e) => {
      const c = e.target;
      // Tabbing through an untouched empty field is not a mistake yet.
      if (!c.willValidate || (!c.value && !touched.has(c))) return;
      touched.add(c); check(c);
    };
    const input = (e) => {
      const c = e.target;
      if (!c.willValidate) return;
      if (touched.has(c)) check(c);
    };
    const submit = (e) => {
      e.preventDefault();
      const bad = controls().filter((c) => { touched.add(c); return !check(c); });
      if (bad.length) { bad[0].focus(); MANTO.haptic('warn'); return; }
      onSubmit && onSubmit(new FormData(form));
    };
    form.addEventListener('focusout', blur);
    form.addEventListener('input', input);
    form.addEventListener('submit', submit);
    return {
      validate: () => controls().map(check).every(Boolean),
      destroy: () => {
        form.noValidate = noValidate;
        form.removeEventListener('focusout', blur);
        form.removeEventListener('input', input);
        form.removeEventListener('submit', submit);
      },
    };
  };

  // Keeps the end of a range from preceding its start.
  MANTO.dateRange = (el) => {
    const [from, to] = el.querySelectorAll('input[type="date"]');
    const sync = () => { to.min = from.value; from.max = to.value; };
    el.addEventListener('input', sync);
    sync();
    return { destroy: () => el.removeEventListener('input', sync) };
  };

  MANTO.searchField = (el) => {
    const input = el.querySelector('input'), clear = el.querySelector('.ds-searchfield__clear');
    if (!input.placeholder) input.placeholder = ' ';
    const wipe = () => { input.value = ''; input.dispatchEvent(new Event('input', { bubbles: true })); input.focus(); };
    const key = (e) => { if (e.key === 'Escape' && input.value) { e.preventDefault(); e.stopPropagation(); wipe(); } };
    clear.addEventListener('click', wipe);
    input.addEventListener('keydown', key);
    return { destroy: () => { clear.removeEventListener('click', wipe); input.removeEventListener('keydown', key); } };
  };

  MANTO.slider = (el, { format = String } = {}) => {
    const input = el.querySelector('input[type="range"]'), out = el.querySelector('.ds-slider__value');
    const paint = () => { out.textContent = format(input.value); input.setAttribute('aria-valuetext', out.textContent); };
    input.addEventListener('input', paint);
    paint();
    return { destroy: () => input.removeEventListener('input', paint) };
  };
})();
