MANTO_SECTION({
  id: 'gravva-d',
  html: `
    <h1 class="ds-headline">Value cells, ladder, superset, warm-up</h1>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Value cells over a compact wheel</span>
      <div class="ds-card ds-stack ds-stack--related">
        <div class="ds-cells" data-gd-cells>
          <button type="button" class="ds-cells__cell" aria-pressed="true"><span class="ds-cells__label">Reps</span><b class="ds-cells__value">8</b></button>
          <button type="button" class="ds-cells__cell is-changed" aria-pressed="false"><span class="ds-cells__label">Strap</span><b class="ds-cells__value">9</b></button>
          <button type="button" class="ds-cells__cell" aria-pressed="false"><span class="ds-cells__label">Steps</span><b class="ds-cells__value">2</b></button>
        </div>
        <div data-gd-wheel></div>
        <div class="ds-chips ds-chips--even" role="group" aria-label="Effort">
          <button type="button" class="ds-chip" aria-pressed="false">1</button>
          <button type="button" class="ds-chip" aria-pressed="false">2</button>
          <button type="button" class="ds-chip is-on" aria-pressed="true">3</button>
          <button type="button" class="ds-chip" aria-pressed="false">4</button>
          <button type="button" class="ds-chip" aria-pressed="false">5</button>
        </div>
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Ladder</span>
      <div class="ds-card">
        <div class="ds-ladder">
          <button type="button" class="ds-ladder__rung" data-h="1" aria-pressed="false" aria-label="1 step"></button>
          <button type="button" class="ds-ladder__rung is-last" data-h="2" aria-pressed="false" aria-label="2 steps, last time"></button>
          <button type="button" class="ds-ladder__rung is-on" data-h="4" aria-pressed="true" aria-label="3 steps, today"></button>
          <button type="button" class="ds-ladder__rung" data-h="5" aria-pressed="false" aria-label="4 steps"></button>
          <button type="button" class="ds-ladder__rung" data-h="6" aria-pressed="false" aria-label="5 steps"></button>
        </div>
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Superset, with a changed set</span>
      <div class="ds-superset">
        <div class="ds-superset__head"><span>Superset · A + B</span><span>1/3 rounds</span></div>
        <div class="ds-card"><span><span class="ds-superset__tag">A</span>Ring dip</span>
          <div class="ds-sets"><button type="button" class="ds-set is-done" aria-pressed="true" aria-label="8 reps, strap 8">8<span class="ds-set__diff">8</span></button></div>
        </div>
      </div>
    </section>
    <section class="ds-stack ds-stack--related ds-warmup">
      <span class="ds-label">Warm-up tone</span>
      <div class="ds-card"><div class="ds-sets"><button type="button" class="ds-set is-done" aria-pressed="true" aria-label="Done">8</button><button type="button" class="ds-set" aria-pressed="false" aria-label="Pending">8</button></div></div>
    </section>
  `,
  init(root) {
    const el = root.querySelector('[data-gd-wheel]');
    const wheel = el && window.MANTO?.wheelDial?.(el, { items: Array.from({ length: 15 }, (_, i) => String(i + 1)), index: 7, axis: 'x', label: 'Reps' });
    el?.classList.add('ds-wheeldial--compact');
    return () => wheel?.destroy();
  },
});
