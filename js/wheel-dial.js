// wheel-dial: a picker on a cylinder. Drag 1:1, fling, detents, mouse wheel, arrows.
// opts: { items: string[], index, axis: 'y'|'x', label, onChange(index, item) }. Returns { set(i), destroy() }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const ANGLE = 22; // degrees between two detents
  let uid = 0;
  MANTO.wheelDial = (el, { items = [], index = 0, axis = 'y', label, onChange } = {}) => {
    const x = axis === 'x', last = items.length - 1, id = `ds-dial-${++uid}`;
    const clamp = (i) => Math.max(0, Math.min(last, i));
    let pos = clamp(index), target = pos, committed = pos, near = -1, stop = null, from = 0, turned = 0;
    el.classList.add('ds-wheeldial');
    el.classList.toggle('ds-wheeldial--x', x);
    el.tabIndex = 0;
    el.setAttribute('role', 'listbox');
    el.setAttribute('aria-orientation', x ? 'horizontal' : 'vertical');
    if (label) el.setAttribute('aria-label', label);
    el.innerHTML = '<div class="ds-wheeldial__window" aria-hidden="true"></div><div class="ds-wheeldial__face" role="presentation"></div>';
    const face = el.lastChild;
    const nodes = items.map((text, i) => {
      const n = document.createElement('div');
      n.className = 'ds-wheeldial__item';
      n.id = `${id}-${i}`;
      n.setAttribute('role', 'option');
      n.textContent = text;
      face.appendChild(n);
      return n;
    });
    const pitch = () => (nodes[0] && (x ? nodes[0].offsetWidth : nodes[0].offsetHeight)) || 44;

    const paint = () => {
      const radius = pitch() / (ANGLE * Math.PI / 180);
      nodes.forEach((n, i) => {
        const a = (i - pos) * ANGLE, seen = Math.abs(a) < 90;
        n.style.visibility = seen ? '' : 'hidden';
        if (!seen) return;
        n.style.transform = `translateZ(${-radius}px) ${x ? `rotateY(${a}deg)` : `rotateX(${-a}deg)`} translateZ(${radius}px)`;
        n.style.opacity = Math.cos(a * Math.PI / 180) ** 2;
      });
      const now = clamp(Math.round(pos));
      if (now === near) return;
      if (near >= 0) { MANTO.haptic('tap'); nodes[near].classList.remove('is-selected'); nodes[near].setAttribute('aria-selected', 'false'); }
      near = now;
      nodes[now]?.classList.add('is-selected');
      nodes[now]?.setAttribute('aria-selected', 'true');
      el.setAttribute('aria-activedescendant', `${id}-${now}`);
    };
    let said = committed;
    const say = (i) => { if (i !== said) { said = i; MANTO.emit(el, 'input', { index: i, value: items[i] }); } };
    const commit = () => {
      if (near === committed) return say(near); // turned back before landing: take the earlier 'input' back
      committed = said = near;
      onChange && onChange(near, items[near]);
      MANTO.emit(el, 'change', { index: near, value: items[near] });
    };
    const halt = () => { stop && stop(); stop = null; };
    const go = (to, velocity = 0) => {
      halt();
      target = clamp(to);
      say(target); // where it is heading
      const p = pitch();
      const far = Math.abs(target - pos) > 1.5;
      const duration = far ? 2 * (MANTO.ms(el, '--dur-spring-soft') || 420) : MANTO.ms(el, '--dur-spring-snappy') || 300;
      stop = MANTO.spring({ from: pos * p, to: target * p, velocity, duration,
        onUpdate: (v) => { pos = v / p; paint(); }, onDone: () => { stop = null; commit(); } });
    };

    const down = () => { halt(); turned = 0; };
    const up = () => { if (!stop && pos !== Math.round(pos)) go(Math.round(pos)); }; // caught, not dragged
    const tracker = MANTO.track(el, {
      axis, slop: 4,
      onStart: () => { halt(); from = pos; el.classList.add('is-dragging'); },
      onMove: (s) => {
        const p = pitch();
        let next = from - (x ? s.dx : s.dy) / p;
        if (next < 0) next = MANTO.rubber(next * p, p * 3) / p;
        else if (next > last) next = last + MANTO.rubber((next - last) * p, p * 3) / p;
        pos = next; paint();
      },
      onEnd: (s) => {
        el.classList.remove('is-dragging');
        const v = -(x ? s.vx : s.vy); // px/ms
        go(Math.round(pos + MANTO.project(v, 0.995) / pitch()), v);
      },
    });
    const click = (e) => { const i = nodes.indexOf(e.target.closest('.ds-wheeldial__item')); if (i >= 0) go(i); };
    const scroll = (e) => {
      e.preventDefault();
      let d = x ? e.deltaX || e.deltaY : e.deltaY;
      if (e.deltaMode === 1) d *= pitch();
      turned += d;
      // A mouse notch is one detent; a trackpad adds up to it.
      const step = Math.abs(d) >= pitch() ? Math.sign(d) : Math.trunc(turned / pitch());
      if (!step) return;
      turned = 0;
      go((stop ? target : Math.round(pos)) + step);
    };
    const keydown = (e) => {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1, PageDown: 5, PageUp: -5, Home: -items.length, End: items.length }[e.key];
      if (step === undefined) return;
      e.preventDefault();
      go((stop ? target : Math.round(pos)) + step);
    };
    const events = { pointerdown: down, pointerup: up, pointercancel: up, click, keydown };
    for (const [k, f] of Object.entries(events)) el.addEventListener(k, f);
    el.addEventListener('wheel', scroll, { passive: false });
    const size = new ResizeObserver(paint);
    size.observe(el);
    paint();
    return {
      set: (i) => go(i),
      destroy: () => {
        halt(); tracker.destroy(); size.disconnect();
        for (const [k, f] of Object.entries(events)) el.removeEventListener(k, f);
        el.removeEventListener('wheel', scroll);
        el.innerHTML = '';
        el.classList.remove('ds-wheeldial', 'ds-wheeldial--x', 'is-dragging');
      },
    };
  };
})();
