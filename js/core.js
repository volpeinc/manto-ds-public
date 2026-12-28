// MANTO motion core. Classic script, no build, works from file:// (D-014).
// Recipes attach to window.MANTO as MANTO.<name>(el, opts) and return { destroy() }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Resolve a duration token (it may be a calc) to milliseconds, as seen by el.
  MANTO.ms = (el, token) => {
    const probe = document.createElement('i');
    probe.style.transitionDuration = `var(${token})`;
    el.appendChild(probe);
    const ms = parseFloat(getComputedStyle(probe).transitionDuration) * 1000 || 0;
    probe.remove();
    return ms;
  };

  MANTO.emit = (el, name, detail) => el.dispatchEvent(new CustomEvent(`ds:${name}`, { bubbles: true, detail }));

  // Haptics map. Silent where unsupported (iOS Safari, desktop).
  const HAPTICS = { tap: 8, select: 12, hold: 20, success: [12, 60, 24], warn: [30, 40, 30] };
  MANTO.haptics = HAPTICS;
  MANTO.haptic = (name) => { if (!MANTO.reduced() && navigator.vibrate && HAPTICS[name]) navigator.vibrate(HAPTICS[name]); };

  // Progressive resistance past a boundary.
  MANTO.rubber = (over, size) => (over * size * 0.55) / (size + 0.55 * Math.abs(over));

  // Where a fling would come to rest, from velocity in px/ms.
  MANTO.project = (velocity, rate = 0.998) => (velocity * rate) / (1 - rate);

  // Pointer tracker: slop, axis lock, capture, velocity over the last 100ms.
  // onStart(s) may return false to reject. s = { x, y, dx, dy, vx, vy, event, target }.
  MANTO.track = (el, { axis = 'both', slop = 8, onStart, onMove, onEnd } = {}) => {
    let id = null, origin = null, active = false, samples = [];
    const state = (e) => {
      const now = e.timeStamp;
      samples.push({ t: now, x: e.clientX, y: e.clientY });
      while (samples.length > 2 && now - samples[0].t > 100) samples.shift();
      const first = samples[0], span = now - first.t || 1;
      return { x: e.clientX, y: e.clientY, dx: e.clientX - origin.x, dy: e.clientY - origin.y,
        vx: (e.clientX - first.x) / span, vy: (e.clientY - first.y) / span, event: e, target: origin.target };
    };
    const reset = () => { id = null; active = false; samples = []; };
    const down = (e) => {
      if (id !== null || e.button > 0) return;
      id = e.pointerId; origin = { x: e.clientX, y: e.clientY, target: e.target };
      samples = [{ t: e.timeStamp, x: e.clientX, y: e.clientY }];
    };
    const move = (e) => {
      if (e.pointerId !== id) return;
      const s = state(e);
      if (!active) {
        const ax = Math.abs(s.dx), ay = Math.abs(s.dy);
        if (Math.max(ax, ay) < slop) return;
        if ((axis === 'x' && ay > ax) || (axis === 'y' && ax > ay) || (onStart && onStart(s) === false)) return reset();
        active = true; el.setPointerCapture(id);
        origin.x = e.clientX; origin.y = e.clientY; // no jump by the slop distance
        s.dx = 0; s.dy = 0;
      }
      onMove && onMove(s);
    };
    const up = (e) => {
      if (e.pointerId !== id) return;
      if (active) {
        const s = state(e);
        if (e.type === 'pointercancel') { s.vx = 0; s.vy = 0; s.cancelled = true; }
        // A drag must not also click whatever sat under the finger.
        const stop = (c) => { c.stopPropagation(); c.preventDefault(); };
        el.addEventListener('click', stop, { capture: true, once: true });
        setTimeout(() => el.removeEventListener('click', stop, { capture: true }), 0);
        onEnd && onEnd(s);
      }
      reset();
    };
    const events = { pointerdown: down, pointermove: move, pointerup: up, pointercancel: up };
    for (const [k, f] of Object.entries(events)) el.addEventListener(k, f);
    return { destroy: () => { for (const [k, f] of Object.entries(events)) el.removeEventListener(k, f); } };
  };

  // Interruptible spring seeded with release velocity (px/ms). Returns stop().
  MANTO.spring = ({ from, to, velocity = 0, duration = 350, bounce = 0, precision = 0.5, onUpdate, onDone }) => {
    if (MANTO.reduced() || !(duration > 0)) { onUpdate(to); onDone && onDone(); return () => {}; }
    const d = duration / 1000, k = (2 * Math.PI / d) ** 2, c = (4 * Math.PI * (1 - bounce)) / d;
    let x = from, v = velocity * 1000, last = performance.now(), raf;
    const step = (now) => {
      let dt = Math.min((now - last) / 1000, 0.064); last = now;
      while (dt > 0) { const h = Math.min(dt, 0.004); v += (-k * (x - to) - c * v) * h; x += v * h; dt -= h; }
      if (Math.abs(x - to) < precision && Math.abs(v) < precision * 20) { onUpdate(to); onDone && onDone(); return; }
      onUpdate(x); raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  };
})();
