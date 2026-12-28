MANTO_DOCS({
  id: 'liquid-fill',
  title: 'Liquid fill',
  rule: 'On is full, off is empty: the state is a level you can see.',
  hint: 'Tap to fill, tap again to drain. Space and Enter work.',
  html: `<button type="button" data-target>Session logged</button>`,
  init(root) {
    return MANTO.liquidFill(root.querySelector('[data-target]'));
  },
});
