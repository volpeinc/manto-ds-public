// reorder: drag list rows, siblings move with FLIP, Alt+arrows from the keyboard.
// el is the list, its element children are rows. A .ds-reorder__handle limits where a drag starts.
// opts: { onReorder(from, to, row) }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.reorder = (el, { onReorder } = {}) => {
    let row = null, startTop = 0, startNext = null, from = -1, dy = 0;
    el.classList.add('ds-reorder');
    const live = document.createElement('div');
    live.className = 'ds-reorder__live';
    live.setAttribute('aria-live', 'polite');
    el.after(live);
    const rows = () => [...el.children];
    const rowOf = (node) => rows().find((r) => r.contains(node));

    // FLIP: measure (mid-flight included), mutate, invert, let CSS play it back.
    const flip = (moving, mutate) => {
      const first = moving.map((n) => n.getBoundingClientRect().top);
      mutate();
      moving.forEach((n) => { n.style.transition = 'none'; n.style.transform = ''; });
      const delta = moving.map((n, i) => first[i] - n.getBoundingClientRect().top);
      moving.forEach((n, i) => { n.style.transform = delta[i] ? `translateY(${delta[i]}px)` : ''; });
      void el.offsetHeight;
      moving.forEach((n) => { n.style.transition = ''; n.style.transform = ''; });
    };

    const commit = (item, was) => {
      const now = rows().indexOf(item);
      if (now === was) return;
      live.textContent = `Moved to position ${now + 1} of ${el.children.length}`;
      onReorder && onReorder(was, now, item);
      MANTO.emit(el, 'reorder', { from: was, to: now });
    };

    const follow = () => { row.style.transform = `translateY(${dy - (row.offsetTop - startTop)}px)`; };
    const mid = (n) => n.offsetTop + n.offsetHeight / 2;

    const sort = () => {
      const centre = startTop + dy + row.offsetHeight / 2;
      // Siblings move around the held row, so the held node is never detached.
      let prev, next, moved = false;
      while ((prev = row.previousElementSibling) && centre < mid(prev)) { flip([prev], () => row.after(prev)); moved = true; }
      while ((next = row.nextElementSibling) && centre > mid(next)) { flip([next], () => row.before(next)); moved = true; }
      if (moved) MANTO.haptic('select');
      follow();
    };

    const end = (cancelled) => {
      if (!row) return;
      const item = row;
      row = null;
      document.removeEventListener('keydown', escape);
      if (cancelled) {
        flip(rows(), () => el.insertBefore(item, startNext));
        item.classList.remove('is-dragging');
      } else {
        item.classList.remove('is-dragging');
        void item.offsetHeight;
        item.style.transform = '';
        commit(item, from);
      }
    };
    const escape = (e) => { if (e.key === 'Escape') { e.preventDefault(); end(true); } };

    const tracker = MANTO.track(el, {
      axis: 'y',
      slop: 4,
      onStart: (s) => {
        const item = rowOf(s.target);
        if (!item || (item.querySelector('.ds-reorder__handle') && !s.target.closest('.ds-reorder__handle'))) return false;
        row = item;
        // Catching a settling row: start where it is on screen.
        const shift = new DOMMatrix(getComputedStyle(item).transform).m42;
        startTop = item.offsetTop + shift;
        from = rows().indexOf(item);
        startNext = item.nextElementSibling;
        dy = 0;
        item.classList.add('is-dragging');
        follow();
        document.addEventListener('keydown', escape);
        MANTO.haptic('hold');
      },
      onMove: (s) => { if (row) { dy = s.dy; sort(); } },
      onEnd: (s) => end(s.cancelled),
    });

    const keydown = (e) => {
      if (row || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      const item = rowOf(e.target);
      if (!item) return;
      e.preventDefault();
      const other = e.key === 'ArrowUp' ? item.previousElementSibling : item.nextElementSibling;
      if (!other) return;
      const was = rows().indexOf(item);
      // Move the neighbour, not the focused row, so focus stays put. Keys snap: no FLIP, the swap is one step.
      // Drag keeps FLIP (sort() above).
      if (e.key === 'ArrowUp') item.after(other); else item.before(other);
      item.scrollIntoView({ block: 'nearest' });
      MANTO.haptic('select');
      commit(item, was);
    };
    el.addEventListener('keydown', keydown);

    return {
      destroy: () => {
        end(true); tracker.destroy();
        el.removeEventListener('keydown', keydown);
        live.remove();
        el.classList.remove('ds-reorder');
      },
    };
  };
})();
