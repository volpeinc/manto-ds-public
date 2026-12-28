// search-expand: the search icon button grows into the field and back.
// el is a [role=search] form with a .ds-search__field input and a .ds-search__btn button. opts: { onSearch(query) }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.searchExpand = (el, { onSearch } = {}) => {
    const input = el.querySelector('.ds-search__field'), button = el.querySelector('.ds-search__btn');
    let opened = false;
    el.classList.add('ds-search');
    button.setAttribute('aria-expanded', 'false');
    const openLabel = button.getAttribute('aria-label') || 'Search';
    const set = (next, { instant = false, refocus = true } = {}) => {
      if (next === opened) return;
      opened = next;
      el.classList.toggle('is-instant', instant);
      el.classList.toggle('is-open', next);
      button.setAttribute('aria-expanded', String(next));
      button.setAttribute('aria-label', next ? 'Close search' : openLabel);
      if (next) input.focus({ preventScroll: true });
      else { input.value = ''; if (refocus) button.focus({ preventScroll: true }); }
    };
    const click = (e) => set(!opened, { instant: e.detail === 0 });
    const keydown = (e) => { if (e.key === 'Escape' && opened) { e.preventDefault(); set(false, { instant: true }); } };
    const focusout = (e) => { if (opened && !input.value && !el.contains(e.relatedTarget)) set(false, { refocus: false }); };
    const submit = (e) => {
      e.preventDefault();
      const query = input.value.trim();
      if (!opened || !query) return;
      onSearch && onSearch(query);
      MANTO.emit(el, 'search', { query });
    };
    // Keep focus in the input while the pointer is on the button, so focusout cannot close it under the finger.
    const hold = (e) => e.preventDefault();
    button.addEventListener('click', click);
    button.addEventListener('pointerdown', hold);
    el.addEventListener('keydown', keydown);
    el.addEventListener('focusout', focusout);
    el.addEventListener('submit', submit);
    return {
      open: () => set(true), close: () => set(false),
      destroy: () => {
        set(false, { instant: true, refocus: false });
        button.removeEventListener('click', click);
        button.removeEventListener('pointerdown', hold);
        el.removeEventListener('keydown', keydown);
        el.removeEventListener('focusout', focusout);
        el.removeEventListener('submit', submit);
        el.classList.remove('ds-search', 'is-instant');
      },
    };
  };
})();
