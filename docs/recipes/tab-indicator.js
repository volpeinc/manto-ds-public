MANTO_DOCS({
  id: 'tab-indicator',
  title: 'Tab indicator',
  rule: 'One active pill glides between tabs: its front edge leads and its back edge catches up, in either direction.',
  hint: 'Tap a tab, or focus the tablist and use Left and Right (Home and End jump to the ends). Drag is not used here: tabs are chosen, not flung.',
  html: `
    <div class="ds-tabs" role="tablist" aria-label="Views" data-tabs-demo>
      <button class="ds-tab" role="tab" aria-selected="true" tabindex="0">Today</button>
      <button class="ds-tab" role="tab" aria-selected="false" tabindex="-1">Week</button>
      <button class="ds-tab" role="tab" aria-selected="false" tabindex="-1">Month</button>
      <button class="ds-tab" role="tab" aria-selected="false" tabindex="-1">Year</button>
    </div>
    <p class="ds-small" data-tabs-status aria-live="polite">Showing Today</p>
  `,
  init(root) {
    const el = root.querySelector('[data-tabs-demo]');
    const status = root.querySelector('[data-tabs-status]');
    const demo = MANTO.tabIndicator(el, { index: 0 });
    el.addEventListener('ds:change', (e) => {
      const label = el.querySelectorAll('[role="tab"]')[e.detail.index].textContent;
      status.textContent = `Showing ${label}`;
    });
    return () => demo.destroy();
  },
});
