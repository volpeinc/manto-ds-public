// MANTO recipe: toggle. A switch button (role="switch"). Tap or Space/Enter flips it.
// Drag the thumb: tracks 1:1, then a spring settles to whichever end the distance or
// release velocity points to. The knob stretches along its travel (from its speed), stretches
// while pressed, and springs back to round as it lands. Emits ds:change with { checked }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const STRETCH_PER_SPEED = 0.25; // knob stretch per px/ms of thumb speed
  const MAX_STRETCH = 0.12;       // cap on the stretch along the travel (the gap to the border is only a few px)
  const PRESS_STRETCH = 0.06;     // stretch while the pointer is down on the switch
  const SQUASH = 0.6;             // height gives back this share of the width gain (area roughly kept)

  MANTO.toggle = (el, opts = {}) => {
    const thumb = el.querySelector('.ds-toggle__thumb') ||
      el.appendChild(Object.assign(document.createElement('span'), { className: 'ds-toggle__thumb' }));

    let checked = opts.checked ?? el.getAttribute('aria-checked') === 'true';
    let x = 0, startX = 0, stop = () => {};
    let slide = 0, press = 0;                    // stretch from motion, stretch from pressing
    let stopRelax = () => {}, stopPress = () => {};
    let lastX = null, lastT = 0, pressed = false;

    el.setAttribute('role', 'switch');
    el.setAttribute('type', 'button');
    el.setAttribute('aria-checked', String(checked));
    el.classList.toggle('is-on', checked);

    // Distance the thumb travels: container width minus thumb width minus the inset on both sides.
    const travel = () => Math.max(0, el.clientWidth - thumb.offsetWidth - 2 * thumb.offsetLeft);
    const endFor = (on) => (on ? travel() : 0);

    const paint = () => {
      const s = Math.max(slide, press);
      thumb.style.transform = `translate3d(${x}px, 0, 0) scale(${1 + s}, ${1 - s * SQUASH})`;
    };

    // Stretch is derived from thumb speed each frame: a fast slide elongates, a slow one stays round.
    const place = (v) => {
      const now = performance.now();
      if (lastX !== null && now > lastT) {
        slide = Math.min(MAX_STRETCH, (Math.abs(v - lastX) / (now - lastT)) * STRETCH_PER_SPEED);
      }
      lastX = v; lastT = now; x = v;
      paint();
    };

    // Place without motion (init, set(), reduced motion): no stretch, no spring.
    const snap = (v) => {
      stopRelax();
      lastX = v; lastT = performance.now(); x = v; slide = 0;
      paint();
    };

    // Land round: the slide stretch springs back to 0 once the thumb has settled.
    const relax = () => {
      stopRelax();
      stopRelax = MANTO.spring({
        from: slide, to: 0, duration: MANTO.ms(el, '--dur-spring-snappy'), bounce: 0, precision: 0.001,
        onUpdate: (v) => { slide = v; paint(); },
      });
    };

    // Bounce only where a drag supplied the force: taps and keys settle with no overshoot.
    const settle = (on, velocity = 0, bounce = 0) => {
      stop();
      stop = MANTO.spring({
        from: x, to: endFor(on), velocity,
        duration: MANTO.ms(el, '--dur-spring-snappy'), bounce,
        onUpdate: place, onDone: relax,
      });
    };

    const commit = (on, { animate = true, velocity = 0, bounce = 0, emit = true } = {}) => {
      const changed = on !== checked;
      checked = on;
      el.setAttribute('aria-checked', String(on));
      el.classList.toggle('is-on', on);
      if (animate) settle(on, velocity, bounce); else { stop(); snap(endFor(on)); }
      if (changed && emit) { MANTO.haptic('select'); MANTO.emit(el, 'change', { checked: on }); }
    };

    // Press: the knob swells while the pointer is down, and eases back on release.
    const onDown = () => {
      if (el.disabled) return;
      pressed = true;
      stopPress();
      stopPress = MANTO.spring({
        from: press, to: PRESS_STRETCH, duration: MANTO.ms(el, '--dur-press'), bounce: 0, precision: 0.001,
        onUpdate: (v) => { press = v; paint(); },
      });
    };
    const onUp = () => {
      if (!pressed) return;
      pressed = false;
      stopPress();
      stopPress = MANTO.spring({
        from: press, to: 0, duration: MANTO.ms(el, '--dur-press-out'), bounce: 0, precision: 0.001,
        onUpdate: (v) => { press = v; paint(); },
      });
    };

    // A drag must not also flip the switch through the click that follows pointerup.
    const onClick = () => {
      if (el.hasAttribute('data-dragged')) return;
      commit(!checked);
    };

    const drag = MANTO.track(el, {
      axis: 'x',
      slop: 6,
      onStart: () => {
        if (el.disabled) return false;
        // Anchor to where the thumb is now, which may be mid-spring, not to the end state.
        stop();
        stopRelax();
        startX = x;
        el.classList.add('is-dragging');
      },
      onMove: (s) => {
        const t = travel(), raw = startX + s.dx;
        // Rubber-band past either end, track 1:1 inside.
        const v = raw < 0 ? -MANTO.rubber(-raw, t) : raw > t ? t + MANTO.rubber(raw - t, t) : raw;
        place(v);
      },
      onEnd: (s) => {
        el.classList.remove('is-dragging');
        el.setAttribute('data-dragged', '');
        setTimeout(() => el.removeAttribute('data-dragged'), 0);
        if (s.cancelled) return settle(checked);
        const t = travel();
        const on = s.vx > 0.5 ? true : s.vx < -0.5 ? false : x > t / 2;
        commit(on, { velocity: s.vx, bounce: 0.1 });
      },
    });

    // Paint the initial state with no animation.
    snap(endFor(checked));

    el.addEventListener('click', onClick);
    el.addEventListener('pointerdown', onDown);
    el.addEventListener('pointerup', onUp);
    el.addEventListener('pointercancel', onUp);

    return {
      set: (on) => commit(!!on, { emit: false }),
      get checked() { return checked; },
      destroy() {
        stop();
        stopRelax();
        stopPress();
        drag.destroy();
        el.removeEventListener('click', onClick);
        el.removeEventListener('pointerdown', onDown);
        el.removeEventListener('pointerup', onUp);
        el.removeEventListener('pointercancel', onUp);
        el.removeAttribute('role');
        el.removeAttribute('aria-checked');
        el.classList.remove('is-on');
        thumb.style.transform = '';
      },
    };
  };
})();
