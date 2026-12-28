MANTO_DOCS({
  id: 'long-press',
  title: 'Long press',
  rule: 'Show the wait: the button fills or draws a ring while held, and letting go early costs nothing.',
  hint: 'Hold the first button for a menu, or hold the ring tile for a callback (tap still increments, hold swallows click).',
  html: `
    <div class="ds-cluster">
      <button type="button" data-target>Pull day A</button>
      <button type="button" class="ds-set" data-ring-target aria-label="Set 1, tap to count or hold for edit">8</button>
    </div>
    <div class="ds-actions" role="menu" aria-label="Workout actions">
      <button type="button" role="menuitem" class="ds-actions__item">Duplicate</button>
      <button type="button" role="menuitem" class="ds-actions__item">Rename</button>
      <button type="button" role="menuitem" class="ds-actions__item">Archive</button>
    </div>
    <p class="ds-small" data-lp-status aria-live="polite">Taps: 0, holds: 0</p>`,
  init(root) {
    const status = root.querySelector('[data-lp-status]');
    let taps = 0, holds = 0;
    const sync = () => { status.textContent = `Taps: ${taps}, holds: ${holds}`; };
    const menuApi = MANTO.longPress(root.querySelector('[data-target]'), { menu: root.querySelector('[role="menu"]') });
    const ringBtn = root.querySelector('[data-ring-target]');
    const onTap = () => { taps++; sync(); };
    ringBtn.addEventListener('click', onTap);
    const ringApi = MANTO.longPress(ringBtn, { ring: true, onLongPress: () => { holds++; sync(); } });
    return () => { ringBtn.removeEventListener('click', onTap); menuApi.destroy(); ringApi.destroy(); };
  },
});
