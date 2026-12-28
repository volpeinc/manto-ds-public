// MANTO recipe: term. A word in running text that discloses its meaning in a note below its paragraph.
// MANTO.term(root = document) binds once per root. Click (or Enter and Space on the button) opens the note;
// another term closes the open one, a click outside closes it, Escape closes it and returns focus to the term.
// The page does not jump: the note goes in after the block that holds the term, and the scroll is
// corrected so the term stays where it was on screen.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  let seq = 0;

  MANTO.term = (root = document) => {
    if (root.__dsTerm) return root.__dsTerm;
    let open = null, note = null;

    const remove = () => {
      if (note) note.remove();
      if (open) { open.setAttribute('aria-expanded', 'false'); open.removeAttribute('aria-controls'); }
      note = open = null;
    };

    const show = (term) => {
      note = document.createElement('div');
      note.className = 'ds-termnote';
      note.id = `ds-termnote-${++seq}`;
      note.setAttribute('role', 'note');
      note.textContent = term.dataset.note || '';
      open = term;
      term.setAttribute('aria-expanded', 'true');
      term.setAttribute('aria-controls', note.id);
      const block = term.classList.contains('ds-term--chip')
        ? (term.closest('.ds-cluster, .ds-chips') || term.parentElement)
        : (term.closest('p, li, dd, td') || term.parentElement);
      if (block.tagName === 'LI') block.appendChild(note);
      else block.insertAdjacentElement('afterend', note);
    };

    const scrollParent = (el) => {
      for (let p = el.parentElement; p && p !== document.body && p !== document.documentElement; p = p.parentElement) {
        const oy = getComputedStyle(p).overflowY;
        if ((oy === 'auto' || oy === 'scroll' || oy === 'overlay') && p.scrollHeight > p.clientHeight) return p;
      }
      return window;
    };

    // Opening or closing a note changes the height of the page; keep the element at `el` where it was on screen.
    const keepAt = (el, fn) => {
      const scroller = scrollParent(el);
      const y = el.getBoundingClientRect().top;
      fn();
      const delta = el.getBoundingClientRect().top - y;
      if (!delta) return;
      if (scroller === window) window.scrollBy({ top: delta, behavior: 'instant' });
      else scroller.scrollTop += delta;
    };

    root.addEventListener('click', (ev) => {
      const term = ev.target.closest && ev.target.closest('.ds-term');
      if (term && root.contains(term)) {
        const same = term === open;
        keepAt(term, () => { remove(); if (!same) show(term); });
        return;
      }
      if (open && !(ev.target.closest && ev.target.closest('.ds-termnote'))) {
        const term = open;
        keepAt(term, remove);
      }
    });

    root.addEventListener('keydown', (ev) => {
      if (ev.key !== 'Escape' || !open) return;
      const term = open;
      keepAt(term, remove);
      term.focus({ preventScroll: true });
    });

    const api = { close: remove, get open() { return open; } };
    root.__dsTerm = api;
    return api;
  };
})();
