// jump-rail: chapter tick slider on the edge with 44px touch hit strip, title bubble,
// scrub-to-jump and arrow-key navigation. Classic script, zero deps, attaches to window.MANTO.
// On touch a tap jumps, a short hold scrubs, and a swipe up or down scrolls `scroller` instead.
// MANTO.jumpRail(host, { items, current, side, slim, scroller, label, onJump }) -> { setCurrent(i), setDone(i, done), destroy() }
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.jumpRail = (host, { items = [], current = 0, side = 'right', label = 'Jump to section', onJump, slim = false, scroller } = {}) => {
    const list = items.map((it) => (typeof it === 'string' ? { title: it } : it));
    const n = list.length;
    const clamp = (i) => Math.max(0, Math.min(n - 1, i));
    let cur = n ? clamp(current) : -1;
    let scrubbing = false;
    let pointerId = null;

    const rail = document.createElement('div');
    rail.className = `ds-rail${side === 'left' ? ' ds-rail--left' : ''}${slim ? ' ds-rail--slim' : ''}`;
    rail.tabIndex = 0;
    rail.setAttribute('role', 'slider');
    rail.setAttribute('aria-label', label);
    rail.setAttribute('aria-orientation', 'vertical');
    rail.setAttribute('aria-valuemin', '1');
    rail.setAttribute('aria-valuemax', String(Math.max(1, n)));

    const ticks = list.map((it) => {
      const t = document.createElement('span');
      t.className = 'ds-rail__tick';
      if (it.part) t.classList.add('is-part');
      if (it.done) t.classList.add('is-done');
      rail.append(t);
      return t;
    });

    const bubble = document.createElement('output');
    bubble.className = `ds-rail__bubble${side === 'left' ? ' ds-rail__bubble--left' : ''}`;
    bubble.hidden = true;
    host.append(rail, bubble);

    const syncAria = () => {
      if (cur < 0) return;
      rail.setAttribute('aria-valuenow', String(cur + 1));
      rail.setAttribute('aria-valuetext', list[cur].title);
      ticks.forEach((t, i) => {
        t.classList.toggle('is-here', i === cur);
        t.classList.toggle('is-past', i < cur);
      });
    };

    const indexAt = (clientY) => {
      if (!n) return -1;
      const r = rail.getBoundingClientRect();
      if (!r.height) return 0;
      return clamp(Math.floor(((clientY - r.top) / r.height) * n));
    };

    const showBubble = (i) => {
      if (i < 0 || i >= n) return;
      const tr = ticks[i].getBoundingClientRect();
      const hr = host.getBoundingClientRect();
      bubble.textContent = `${String(i + 1).padStart(2, '0')} ${list[i].title}`;
      bubble.style.top = `${tr.top + tr.height / 2 - hr.top}px`;
      bubble.hidden = false;
    };

    const hideBubble = () => { bubble.hidden = true; };

    const jumpTo = (i, { haptic = false, notify = true } = {}) => {
      if (!n) return;
      const next = clamp(i);
      const changed = next !== cur;
      cur = next;
      syncAria();
      if (changed && haptic) MANTO.haptic && MANTO.haptic('tap');
      if (changed && notify) {
        onJump && onJump(cur, list[cur]);
        MANTO.emit && MANTO.emit(rail, 'jump', { index: cur, item: list[cur] });
      }
    };

    const partStep = (from, dir) => {
      let i = from + dir;
      while (i > 0 && i < n - 1 && !ticks[i].classList.contains('is-part')) i += dir;
      return clamp(i);
    };

    // Touch: undecided until the finger holds still (scrub), moves (scroll) or lifts (jump).
    let pending = null;
    const settle = () => { if (pending) clearTimeout(pending.timer); pending = null; };

    const scrub = (clientY) => {
      settle();
      scrubbing = true;
      const i = indexAt(clientY);
      showBubble(i);
      jumpTo(i, { haptic: true });
    };

    const onDown = (e) => {
      if (e.button > 0 || !n) return;
      e.preventDefault();
      pointerId = e.pointerId;
      if (typeof rail.setPointerCapture === 'function') {
        try { rail.setPointerCapture(pointerId); } catch (_) { /* ignore */ }
      }
      if (e.pointerType !== 'touch') return scrub(e.clientY);
      const y = e.clientY;
      pending = { start: y, last: y, scrolling: false, timer: setTimeout(() => scrub(pending.last), 160) };
    };

    const onMove = (e) => {
      if (!n) return;
      if (pending && e.pointerId === pointerId) {
        const step = e.clientY - pending.last;
        pending.last = e.clientY;
        if (!pending.scrolling && Math.abs(e.clientY - pending.start) > 8) {
          pending.scrolling = true;
          clearTimeout(pending.timer);
        }
        if (pending.scrolling && scroller) scroller.scrollTop -= step;
        return;
      }
      if (!scrubbing && e.pointerType !== 'mouse') return;
      if (scrubbing && e.pointerId !== pointerId) return;
      const i = indexAt(e.clientY);
      showBubble(i);
      if (scrubbing) jumpTo(i, { haptic: true });
    };

    const release = (e) => {
      if (e && pointerId !== null && e.pointerId !== undefined && e.pointerId !== pointerId) return;
      if (pending && !pending.scrolling && e && e.type === 'pointerup') jumpTo(indexAt(e.clientY), { haptic: true });
      settle();
      scrubbing = false;
      pointerId = null;
      hideBubble();
    };

    const onLeave = () => { if (!scrubbing) hideBubble(); };

    const onKeyDown = (e) => {
      if (!n) return;
      let next = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = cur + 1;
      else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = cur - 1;
      else if (e.key === 'PageDown') next = partStep(cur, 1);
      else if (e.key === 'PageUp') next = partStep(cur, -1);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = n - 1;
      else if (e.key === 'Escape') { hideBubble(); return; }
      if (next === null) return;
      e.preventDefault();
      jumpTo(next, { haptic: false });
      showBubble(cur);
    };

    rail.addEventListener('pointerdown', onDown);
    rail.addEventListener('pointermove', onMove);
    rail.addEventListener('pointerup', release);
    rail.addEventListener('pointercancel', release);
    rail.addEventListener('pointerleave', onLeave);
    rail.addEventListener('blur', release);
    rail.addEventListener('keydown', onKeyDown);

    syncAria();

    return {
      setCurrent: (i) => jumpTo(i, { notify: false }),
      setDone: (i, done) => { if (ticks[i]) ticks[i].classList.toggle('is-done', Boolean(done)); },
      destroy() {
        settle();
        rail.removeEventListener('pointerdown', onDown);
        rail.removeEventListener('pointermove', onMove);
        rail.removeEventListener('pointerup', release);
        rail.removeEventListener('pointercancel', release);
        rail.removeEventListener('pointerleave', onLeave);
        rail.removeEventListener('blur', release);
        rail.removeEventListener('keydown', onKeyDown);
        rail.remove();
        bubble.remove();
      },
    };
  };
})();
