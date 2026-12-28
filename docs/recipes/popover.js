MANTO_DOCS({
  id: 'popover',
  title: 'Popover',
  rule: 'The panel grows out of its trigger, and Escape or a tap outside closes it with a faster exit.',
  hint: 'Tap the trigger to open. Tap outside, press Escape, or tap the trigger again to close. Escape returns focus to the trigger.',
  html: `
    <div style="position: relative;">
      <button class="ds-btn ds-btn--block ds-popover-trigger" data-pop-trigger>Sort by</button>
      <div class="ds-popover" data-pop-panel>
        <p class="ds-popover__title">Sort by</p>
        <button class="ds-popover__item" type="button">Newest first</button>
        <button class="ds-popover__item" type="button">Oldest first</button>
        <button class="ds-popover__item" type="button">Largest</button>
      </div>
    </div>
    <p class="ds-small" data-pop-status aria-live="polite">Closed</p>
  `,
  init(root) {
    const trigger = root.querySelector('[data-pop-trigger]');
    const status = root.querySelector('[data-pop-status]');
    const demo = MANTO.popover(trigger, { panel: root.querySelector('[data-pop-panel]') });
    trigger.addEventListener('ds:open', () => { status.textContent = 'Open'; });
    trigger.addEventListener('ds:close', () => { status.textContent = 'Closed'; });
    return () => demo.destroy();
  },
});
