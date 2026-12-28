MANTO_DOCS({
  id: 'hold-confirm',
  title: 'Hold to confirm',
  rule: 'Destructive intent is held, not tapped: slow going in, fast coming back.',
  hint: 'Hold the button with finger, mouse, Space or Enter. Let go early to abort.',
  html: `<button type="button" class="ds-btn" data-target>Hold to delete</button>`,
  init(root) {
    return MANTO.holdConfirm(root.querySelector('[data-target]'));
  },
});
