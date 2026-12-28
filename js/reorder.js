// reorder: drag list rows, siblings move with FLIP, Alt+arrows from the keyboard.
// Supports React-controlled lists (mutate: false / controlled: true), long-press whole-row drag
// (longPress: true|ms), and cross-list drops (group: 'name').
// opts: { onReorder(from, to, row, meta), mutate = true, controlled = false, longPress = false, group = null }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const groups = new Map();

  MANTO.reorder = (el, { onReorder, mutate = true, controlled = false, longPress = false, group = null } = {}) => {
    const shouldMutate = mutate && !controlled;
    const holdMs = longPress === true ? (MANTO.ms(el, '--dur-hold-press') || 350) : Number(longPress) || 0;
    const SLOP = 8;

    let row = null, startTop = 0, startNext = null, from = -1, to = -1, dy = 0;
    let slots = [], stepH = 0, targetList = null, targetIndex = -1;
    let holdTimer = 0, holdId = null, holdOrigin = null, holdItem = null, holdDragging = false;

    el.classList.add('ds-reorder');
    if (holdMs > 0) el.classList.add('ds-reorder--longpress');
    const live = document.createElement('div');
    live.className = 'ds-reorder__live';
    live.setAttribute('aria-live', 'polite');
    el.after(live);

    const rows = (list = el) => [...list.children];
    const rowOf = (node) => rows().find((r) => r.contains(node));

    const entry = { el, rows: () => rows(el) };
    if (group) {
      if (!groups.has(group)) groups.set(group, new Set());
      groups.get(group).add(entry);
    }

    // FLIP: measure (mid-flight included), mutate, invert, let CSS play it back.
    const flip = (moving, mutateFn) => {
      const first = moving.map((n) => n.getBoundingClientRect().top);
      mutateFn();
      moving.forEach((n) => { n.style.transition = 'none'; n.style.transform = ''; });
      const delta = moving.map((n, i) => first[i] - n.getBoundingClientRect().top);
      moving.forEach((n, i) => { n.style.transform = delta[i] ? `translateY(${delta[i]}px)` : ''; });
      void el.offsetHeight;
      moving.forEach((n) => { n.style.transition = ''; n.style.transform = ''; });
    };

    const announceAndReport = (was, now, item, meta) => {
      const destList = meta?.toList || el;
      live.textContent = `Moved to position ${now + 1} of ${destList.children.length}`;
      onReorder && onReorder(was, now, item, meta);
      MANTO.emit(el, 'reorder', { from: was, to: now, ...(meta || {}) });
    };

    const clearDropTarget = () => {
      if (targetList && targetList !== el) targetList.classList.remove('is-drop-target');
      targetList = null;
      targetIndex = -1;
    };

    const clearVirtual = () => {
      rows().forEach((n) => { n.style.transform = ''; });
    };

    const follow = () => {
      if (!row) return;
      row.style.transform = shouldMutate
        ? `translateY(${dy - (row.offsetTop - startTop)}px)`
        : `translateY(${dy}px)`;
    };
    const mid = (n) => n.offsetTop + n.offsetHeight / 2;

    const updateVirtual = () => {
      const centre = slots[from].mid + dy;
      let next = from;
      for (let i = 0; i < slots.length; i++) {
        if (i < from && centre < slots[i].mid) { next = i; break; }
        if (i > from && centre > slots[i].mid) next = i;
      }
      if (next !== to) {
        to = next;
        MANTO.haptic('select');
      }
      rows().forEach((n, i) => {
        if (n === row) return;
        let shift = 0;
        if (to > from && i > from && i <= to) shift = -stepH;
        else if (to < from && i >= to && i < from) shift = stepH;
        n.style.transform = shift ? `translateY(${shift}px)` : '';
      });
      follow();
    };

    const sortDom = () => {
      const centre = startTop + dy + row.offsetHeight / 2;
      let prev, next, moved = false;
      while ((prev = row.previousElementSibling) && centre < mid(prev)) { flip([prev], () => row.after(prev)); moved = true; }
      while ((next = row.nextElementSibling) && centre > mid(next)) { flip([next], () => row.before(next)); moved = true; }
      if (moved) MANTO.haptic('select');
      follow();
    };

    const checkCrossList = (clientX, clientY) => {
      if (!group) return false;
      const peers = groups.get(group);
      if (!peers || peers.size < 2) return false;
      let hit = null;
      for (const peer of peers) {
        if (peer.el === el) continue;
        const r = peer.el.getBoundingClientRect();
        if (clientX >= r.left && clientX <= r.right && clientY >= r.top && clientY <= r.bottom) {
          hit = peer.el;
          break;
        }
      }
      if (hit !== targetList) {
        clearDropTarget();
        if (hit) {
          targetList = hit;
          targetList.classList.add('is-drop-target');
          MANTO.haptic('select');
        }
      }
      if (!targetList) return false;
      const destRows = rows(targetList);
      let idx = destRows.length;
      for (let i = 0; i < destRows.length; i++) {
        const r = destRows[i].getBoundingClientRect();
        if (clientY < r.top + r.height / 2) { idx = i; break; }
      }
      targetIndex = idx;
      if (!shouldMutate) rows().forEach((n) => { if (n !== row) n.style.transform = ''; });
      follow();
      return true;
    };

    const beginDrag = (item) => {
      row = item;
      const list = rows();
      const shift = new DOMMatrix(getComputedStyle(item).transform).m42;
      startTop = item.offsetTop + shift;
      from = list.indexOf(item);
      to = from;
      startNext = item.nextElementSibling;
      dy = 0;
      if (!shouldMutate) {
        slots = list.map((n) => {
          const r = n.getBoundingClientRect();
          return { top: r.top, mid: r.top + r.height / 2, h: r.height };
        });
        stepH = slots.length > 1 ? Math.abs(slots[1].top - slots[0].top) : item.offsetHeight;
      }
      item.classList.add('is-dragging');
      follow();
      document.addEventListener('keydown', escape);
      MANTO.haptic('hold');
    };

    const moveDrag = (deltaY, clientX, clientY) => {
      if (!row) return;
      dy = deltaY;
      if (checkCrossList(clientX, clientY)) return;
      if (shouldMutate) sortDom();
      else updateVirtual();
    };

    const end = (cancelled) => {
      if (!row) return;
      const item = row;
      const destList = targetList;
      const destIdx = targetIndex;
      row = null;
      document.removeEventListener('keydown', escape);
      clearDropTarget();

      if (cancelled) {
        item.classList.remove('is-dragging');
        if (shouldMutate) flip(rows(), () => el.insertBefore(item, startNext));
        else clearVirtual();
        return;
      }

      if (destList && destList !== el) {
        item.classList.remove('is-dragging');
        if (shouldMutate) {
          item.style.transform = '';
          const ref = destList.children[destIdx] || null;
          destList.insertBefore(item, ref);
        } else {
          clearVirtual();
        }
        announceAndReport(from, destIdx, item, { fromList: el, toList: destList });
        return;
      }

      if (shouldMutate) {
        item.classList.remove('is-dragging');
        void item.offsetHeight;
        item.style.transform = '';
        const now = rows().indexOf(item);
        if (now !== from) announceAndReport(from, now, item);
      } else {
        item.classList.remove('is-dragging');
        clearVirtual();
        if (to !== from) announceAndReport(from, to, item);
      }
    };

    const escape = (e) => { if (e.key === 'Escape') { e.preventDefault(); end(true); } };

    const tracker = MANTO.track(el, {
      axis: 'y',
      slop: 4,
      onStart: (s) => {
        if (holdDragging) return false;
        const item = rowOf(s.target);
        if (!item) return false;
        const hasHandle = Boolean(item.querySelector('.ds-reorder__handle'));
        const onHandle = Boolean(s.target.closest('.ds-reorder__handle'));
        if (hasHandle && !onHandle) return false;
        if (!hasHandle && holdMs > 0) return false; // whole-row long-press handles this
        beginDrag(item);
      },
      onMove: (s) => moveDrag(s.dy, s.x, s.y),
      onEnd: (s) => end(s.cancelled),
    });

    // Optional whole-row long-press drag (keeps normal vertical scroll until hold completes).
    const clearHold = () => {
      clearTimeout(holdTimer);
      holdTimer = 0;
      holdId = null;
      holdOrigin = null;
      holdItem = null;
      holdDragging = false;
    };

    const onHoldDown = (e) => {
      if (!holdMs || row || e.button > 0) return;
      if (e.target.closest('.ds-reorder__handle')) return;
      const item = rowOf(e.target);
      if (!item) return;
      holdId = e.pointerId;
      holdOrigin = { x: e.clientX, y: e.clientY };
      holdItem = item;
      holdTimer = setTimeout(() => {
        holdTimer = 0;
        if (!holdItem) return;
        holdDragging = true;
        try { el.setPointerCapture(holdId); } catch (_) { /* ignore */ }
        beginDrag(holdItem);
      }, holdMs);
    };

    const onHoldMove = (e) => {
      if (e.pointerId !== holdId) return;
      if (!holdDragging) {
        if (holdOrigin && Math.hypot(e.clientX - holdOrigin.x, e.clientY - holdOrigin.y) > SLOP) clearHold();
        return;
      }
      moveDrag(e.clientY - holdOrigin.y, e.clientX, e.clientY);
    };

    const onHoldUp = (e) => {
      if (e.pointerId !== holdId) return;
      if (holdDragging) {
        const stopClick = (c) => { c.stopImmediatePropagation(); c.preventDefault(); };
        el.addEventListener('click', stopClick, { capture: true, once: true });
        setTimeout(() => el.removeEventListener('click', stopClick, { capture: true }), 0);
        end(e.type === 'pointercancel');
      }
      clearHold();
    };

    if (holdMs > 0) {
      el.addEventListener('pointerdown', onHoldDown);
      el.addEventListener('pointermove', onHoldMove);
      el.addEventListener('pointerup', onHoldUp);
      el.addEventListener('pointercancel', onHoldUp);
    }

    const keydown = (e) => {
      if (row || !e.altKey || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
      const item = rowOf(e.target);
      if (!item) return;
      e.preventDefault();
      const list = rows();
      const was = list.indexOf(item);
      const nextIdx = e.key === 'ArrowUp' ? was - 1 : was + 1;
      if (nextIdx < 0 || nextIdx >= list.length) return;
      if (shouldMutate) {
        const other = list[nextIdx];
        if (e.key === 'ArrowUp') item.after(other); else item.before(other);
        item.scrollIntoView({ block: 'nearest' });
      }
      MANTO.haptic('select');
      announceAndReport(was, nextIdx, item);
    };
    el.addEventListener('keydown', keydown);

    return {
      destroy: () => {
        clearHold();
        end(true);
        tracker.destroy();
        if (holdMs > 0) {
          el.removeEventListener('pointerdown', onHoldDown);
          el.removeEventListener('pointermove', onHoldMove);
          el.removeEventListener('pointerup', onHoldUp);
          el.removeEventListener('pointercancel', onHoldUp);
        }
        el.removeEventListener('keydown', keydown);
        if (group && groups.has(group)) {
          groups.get(group).delete(entry);
          if (groups.get(group).size === 0) groups.delete(group);
        }
        live.remove();
        el.classList.remove('ds-reorder', 'ds-reorder--longpress', 'is-drop-target');
      },
    };
  };
})();
