MANTO_DOCS({
  id: 'long-press',
  title: 'Long press',
  rule: 'Show the wait: the button fills while held, and letting go early costs nothing.',
  hint: 'Touch: press and hold the card. Mouse: hold or right click. Keyboard: Menu key or Shift+F10.',
  html: `
    <button type="button" class="ds-btn" data-target>Pull day A</button>
    <div class="ds-actions" role="menu" aria-label="Workout actions">
      <button type="button" role="menuitem" class="ds-actions__item">Duplicate</button>
      <button type="button" role="menuitem" class="ds-actions__item">Rename</button>
      <button type="button" role="menuitem" class="ds-actions__item">Archive</button>
    </div>`,
  init(root) {
    return MANTO.longPress(root.querySelector('[data-target]'), { menu: root.querySelector('[role="menu"]') });
  },
});
