// pull-refresh: rubber-banded indicator on a scroll container.
// opts: { onRefresh() => Promise }. Returns { refresh, destroy }; wire refresh() to a button for keyboard users.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.pullRefresh = (el, { onRefresh } = {}) => {
    const SLOP = 8;
    let y = 0, stop = null, busy = false, dead = false, base = 0, touch = null;
    el.classList.add('ds-pull');
    const slot = document.createElement('div');
    slot.className = 'ds-pull__slot';
    slot.innerHTML = '<div class="ds-pull__ind" role="status"><span class="ds-pull__arrow" aria-hidden="true">↓</span><span class="ds-pull__label"></span></div>';
    el.prepend(slot);
    const ind = slot.firstChild, arrow = ind.querySelector('.ds-pull__arrow'), label = ind.querySelector('.ds-pull__label');
    const threshold = () => (parseFloat(getComputedStyle(ind).minHeight) || 44) * 1.25;

    const paint = (v) => {
      y = v;
      const p = Math.min(1, Math.max(0, v / threshold()));
      // The plate's lower edge follows the pull; its upper part stays beyond the top border.
      ind.style.transform = `translateY(${Math.min(v, ind.offsetHeight) - ind.offsetHeight}px)`;
      ind.style.visibility = v > 0 ? 'visible' : 'hidden';
      arrow.style.transform = `rotate(${p * 180}deg)`;
      if (!busy) {
        const text = p >= 1 ? 'Release to refresh' : v > 0 ? 'Pull to refresh' : '';
        if (label.textContent !== text) { if (p >= 1) MANTO.haptic('select'); label.textContent = text; }
      }
    };
    const settle = (to, velocity = 0) => {
      stop && stop();
      const token = to >= y ? '--dur-spring-snappy' : '--dur-base';
      stop = MANTO.spring({ from: y, to, velocity, duration: MANTO.ms(el, token) || 250, onUpdate: paint });
    };

    const refresh = async (velocity = 0) => {
      if (busy) return;
      busy = true; el.classList.add('is-refreshing'); el.setAttribute('aria-busy', 'true');
      label.textContent = 'Refreshing'; label.classList.add('ds-cursor');
      settle(threshold(), velocity);
      try {
        await (onRefresh && onRefresh());
        MANTO.emit(el, 'refresh', {});
      } catch (error) {
        MANTO.haptic('warn');
        MANTO.emit(el, 'refresh-error', { error });
      } finally {
        if (!dead) {
          busy = false; el.classList.remove('is-refreshing'); el.removeAttribute('aria-busy');
          label.textContent = ''; label.classList.remove('ds-cursor');
          settle(0);
        }
      }
    };

    const atTop = () => el.scrollTop <= 0;
    const grab = () => { stop && stop(); base = y; };
    // Catching mid-flight starts from the current offset, converted back to finger distance.
    const drag = (dy) => {
      const size = el.clientHeight || 1;
      const from = base > 0 ? (base * size) / (0.55 * Math.max(1, size - base)) : 0;
      const raw = Math.max(0, from + dy);
      paint(MANTO.rubber(raw, size));
    };
    const release = (velocity) => {
      const t = threshold();
      if (y >= t || (velocity > 0.5 && y > t / 3)) refresh(velocity);
      else settle(0, velocity);
    };

    // Touch needs touch events: pointer events are cancelled once the browser starts to pan.
    const find = (list) => [...list].find((t) => t.identifier === touch.id);
    const sample = (t, time) => {
      touch.samples.push({ y: t.clientY, t: time });
      while (touch.samples.length > 2 && time - touch.samples[0].t > 100) touch.samples.shift();
    };
    const velocity = (time) => {
      const first = touch.samples[0], last = touch.samples.at(-1);
      return time - last.t > 100 ? 0 : (last.y - first.y) / (last.t - first.t || 1);
    };
    const drop = () => {
      const caught = touch?.caught || touch?.on;
      touch = null;
      if (caught && !busy) settle(0);
    };
    const touchstart = (e) => {
      if (busy || (touch && find(e.touches))) return;
      const t = e.changedTouches[0];
      touch = { id: t.identifier, x: t.clientX, y: t.clientY, on: false, caught: y > 0, samples: [] };
      sample(t, e.timeStamp);
      if (touch.caught) grab(); // a settling indicator stops under the finger
    };
    const touchmove = (e) => {
      if (!touch) return;
      const t = find(e.touches);
      if (!t) return;
      if (busy) { touch = null; return; }
      sample(t, e.timeStamp);
      if (!touch.on) {
        const dx = t.clientX - touch.x, dy = t.clientY - touch.y;
        // A caught indicator can be pushed back up; a resting one only pulls down.
        const ours = atTop() && Math.abs(dy) >= Math.abs(dx) && (touch.caught || dy > 0);
        if (!ours) {
          if (touch.caught) drop();
          else if (!atTop()) touch.y = t.clientY;
          return;
        }
        e.preventDefault(); // claim before the browser starts to pan
        if (Math.abs(dy) < SLOP) return;
        if (!touch.caught) grab();
        touch.on = true; touch.y = t.clientY; // no jump by the slop distance
      }
      e.preventDefault();
      drag(t.clientY - touch.y);
    };
    const touchend = (e) => {
      if (!touch || !find(e.changedTouches)) return;
      if (!touch.on) return drop();
      const v = e.type === 'touchcancel' ? 0 : velocity(e.timeStamp);
      touch = null;
      release(v);
    };
    el.addEventListener('touchstart', touchstart, { passive: true });
    el.addEventListener('touchmove', touchmove, { passive: false });
    el.addEventListener('touchend', touchend);
    el.addEventListener('touchcancel', touchend);

    const mouse = MANTO.track(el, {
      axis: 'y',
      onStart: (s) => {
        if (busy || s.event.pointerType === 'touch' || !atTop() || (s.dy < 0 && y <= 0)) return false;
        grab();
      },
      onMove: (s) => drag(s.dy),
      onEnd: (s) => release(s.vy),
    });

    paint(0);
    return {
      refresh: () => refresh(),
      destroy: () => {
        dead = true; stop && stop(); mouse.destroy();
        el.removeEventListener('touchstart', touchstart);
        el.removeEventListener('touchmove', touchmove);
        el.removeEventListener('touchend', touchend);
        el.removeEventListener('touchcancel', touchend);
        slot.remove(); el.classList.remove('ds-pull', 'is-refreshing'); el.removeAttribute('aria-busy');
      },
    };
  };
})();
