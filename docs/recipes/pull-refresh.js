MANTO_DOCS({
  id: 'pull-refresh',
  title: 'Pull to refresh',
  rule: 'Resistance says where the edge is: the further past it, the less it gives.',
  hint: 'At the top of the list, drag down with finger or mouse. Keyboard: the Refresh button.',
  html: `
    <div class="ds-pull-demo" data-target tabindex="0" aria-label="Sessions">
      <div data-rows>${['Monday', 'Wednesday', 'Friday', 'Saturday', 'Sunday', 'Tuesday'].map((d) => `<div class="ds-pull-demo__row">${d}</div>`).join('')}</div>
    </div>
    <button type="button" class="ds-btn" data-refresh>Refresh</button>`,
  init(root) {
    const rows = root.querySelector('[data-rows]');
    let n = 0;
    const pull = MANTO.pullRefresh(root.querySelector('[data-target]'), {
      onRefresh: () => new Promise((done) => setTimeout(() => {
        const row = document.createElement('div');
        row.className = 'ds-pull-demo__row';
        row.textContent = `New session ${++n}`;
        const old = [...rows.children];
        rows.prepend(row);
        // FLIP: the old rows start where they were and slide down as the new one fades in.
        const timing = { duration: MANTO.ms(rows, '--dur-enter') || 250, easing: getComputedStyle(rows).getPropertyValue('--ease-out').trim(), fill: 'backwards' };
        if (!MANTO.reduced()) old.forEach((r) => r.animate([{ transform: `translateY(${-row.offsetHeight}px)` }, { transform: 'none' }], timing));
        row.animate([{ opacity: 0 }, { opacity: 1 }], timing);
        done();
      }, 1200)),
    });
    root.querySelector('[data-refresh]').addEventListener('click', pull.refresh);
    return pull;
  },
});
