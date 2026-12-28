// view-morph: a card opens into its detail in place and pushes the cards below it, one open at a time.
// The title never changes element, so nothing swaps or flickers; CSS grid rows carry the motion.
// Markup inside el: [data-ds-morph="key"] head buttons inside .ds-morph__card, each followed by
// .ds-morph__body > div. opts: { onChange(key|null) }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.viewMorph = (el, { onChange } = {}) => {
    let key = null;
    el.classList.add('ds-morph');
    const heads = () => [...el.querySelectorAll('[data-ds-morph]')];
    const paint = () => heads().forEach((head) => {
      const on = head.dataset.dsMorph === key, card = head.closest('.ds-morph__card');
      card.classList.toggle('is-open', on);
      head.setAttribute('aria-expanded', String(on));
      card.querySelector('.ds-morph__body').inert = !on;
    });
    const show = (next) => {
      if (next === key || (next !== null && !heads().some((h) => h.dataset.dsMorph === next))) return;
      const prev = key;
      key = next;
      paint();
      if (next === null) heads().find((h) => h.dataset.dsMorph === prev)?.focus({ preventScroll: true });
      onChange && onChange(next);
      MANTO.emit(el, 'morph', { key: next });
    };
    const click = (e) => {
      const head = e.target.closest('[data-ds-morph]');
      if (head) return show(head.dataset.dsMorph === key ? null : head.dataset.dsMorph);
      if (e.target.closest('[data-ds-close]')) show(null);
    };
    const keydown = (e) => { if (e.key === 'Escape' && key !== null) { e.preventDefault(); show(null); } };
    el.addEventListener('click', click);
    el.addEventListener('keydown', keydown);
    paint();
    return {
      open: (k) => show(k),
      close: () => show(null),
      destroy: () => {
        el.removeEventListener('click', click);
        el.removeEventListener('keydown', keydown);
        el.classList.remove('ds-morph');
      },
    };
  };
})();
