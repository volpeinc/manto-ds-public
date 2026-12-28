MANTO_SECTION({
  id: 'gravva-c',
  html: `
    <h1 class="ds-headline">Stepper and set tiles</h1>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Stepper with inline value edit</span>
      <div class="ds-card ds-cluster">
        <div class="ds-stepper" data-gc-stepper>
          <button type="button" class="ds-stepper__btn" data-step="-1" aria-label="Decrease weight">&minus;</button>
          <button type="button" class="ds-stepper__val ds-stepper__val--edit" aria-label="Weight value, tap to edit">12.5<span class="ds-stepper__unit">kg</span></button>
          <button type="button" class="ds-stepper__btn" data-step="1" aria-label="Increase weight">+</button>
        </div>
        <span class="ds-small" data-gc-val aria-live="polite">12.5 kg</span>
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Stepper with wheel-row layout</span>
      <div class="ds-card">
        <div class="ds-stepper ds-stepper--wrap" data-gc-wrap>
          <div class="ds-stepper__row">
            <button type="button" class="ds-stepper__btn" data-step="-1" aria-label="Decrease reps">&minus;</button>
            <button type="button" class="ds-stepper__val ds-stepper__val--edit" aria-label="Reps value, tap to edit">8<span class="ds-stepper__unit">reps</span></button>
            <button type="button" class="ds-stepper__btn" data-step="1" aria-label="Increase reps">+</button>
          </div>
          <div class="ds-stepper__wheel" data-gc-wheel></div>
        </div>
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Set tiles: pending, done pop, partial, PR, corner weight, read-only, add</span>
      <div class="ds-card">
        <div class="ds-sets" data-gc-sets>
          <button type="button" class="ds-set is-done" aria-pressed="true" aria-label="Set 1, 8 reps, 20 kg, PR">
            8
            <span class="ds-set__pr">PR</span>
            <span class="ds-set__badge">20kg</span>
          </button>
          <button type="button" class="ds-set is-done" aria-pressed="true" aria-label="Set 2, 8 reps, 20 kg">
            8
            <span class="ds-set__badge">20kg</span>
          </button>
          <button type="button" class="ds-set ds-set--partial" aria-pressed="mixed" aria-label="Set 3, partial, 6 of 8 reps">
            6
            <span class="ds-set__badge">20kg</span>
          </button>
          <button type="button" class="ds-set" aria-pressed="false" aria-label="Set 4, pending, 8 reps">
            8
            <span class="ds-set__w">20 kg</span>
          </button>
          <span class="ds-set ds-set--ro is-done" aria-label="Logged set, 8 reps, read-only">
            8
            <span class="ds-set__badge">15kg</span>
          </span>
          <button type="button" class="ds-set" disabled aria-label="Set locked">8</button>
          <button type="button" class="ds-set ds-set--add" data-gc-add aria-label="Add set">+</button>
        </div>
      </div>
    </section>
  `,
  init(root) {
    const cleanups = [];
    const valOut = root.querySelector('[data-gc-val]');
    const stEl = root.querySelector('[data-gc-stepper]');
    if (stEl && window.MANTO?.stepper) {
      const s = MANTO.stepper(stEl, {
        value: 12.5,
        min: 0,
        max: 100,
        step: 2.5,
        unit: 'kg',
        onChange: (v) => { if (valOut) valOut.textContent = `${v} kg`; },
      });
      cleanups.push(() => s.destroy());
    }

    const wrapEl = root.querySelector('[data-gc-wrap]');
    const wheelEl = root.querySelector('[data-gc-wheel]');
    if (wrapEl && window.MANTO?.stepper) {
      const repItems = Array.from({ length: 20 }, (_, i) => String(i + 1));
      let dial = null;
      const ws = MANTO.stepper(wrapEl, {
        value: 8,
        min: 1,
        max: 20,
        step: 1,
        unit: 'reps',
        onChange: (v) => { dial?.set(v - 1); },
      });
      cleanups.push(() => ws.destroy());
      if (wheelEl && window.MANTO?.wheelDial) {
        dial = MANTO.wheelDial(wheelEl, {
          items: repItems,
          index: 7,
          axis: 'x',
          label: 'Reps',
          onChange: (i) => { ws.setValue(i + 1); },
        });
        cleanups.push(() => dial.destroy());
      }
    }

    const sets = root.querySelector('[data-gc-sets]');
    const onSetClick = (e) => {
      const btn = e.target.closest('.ds-set:not(.ds-set--ro):not(:disabled)');
      if (!btn || !sets.contains(btn)) return;
      if (btn.classList.contains('ds-set--add')) {
        const tile = document.createElement('button');
        tile.type = 'button';
        tile.className = 'ds-set';
        tile.setAttribute('aria-pressed', 'false');
        tile.textContent = '8';
        btn.before(tile);
        return;
      }
      const nextDone = !btn.classList.contains('is-done');
      btn.classList.remove('ds-set--partial', 'is-pop');
      btn.classList.toggle('is-done', nextDone);
      btn.setAttribute('aria-pressed', String(nextDone));
      // Keyboard activations (detail === 0) stay instant (D-026).
      if (nextDone && e.detail !== 0) {
        void btn.offsetWidth;
        btn.classList.add('is-pop');
      }
    };
    sets?.addEventListener('click', onSetClick);
    cleanups.push(() => sets?.removeEventListener('click', onSetClick));

    return () => cleanups.forEach((fn) => fn());
  },
});
