MANTO_DOCS({
  id: 'reorder',
  title: 'Reorder',
  rule: 'The held row follows the finger 1:1, everyone else makes room.',
  hint: 'Drag a handle with finger or mouse. Keyboard: focus a handle, Alt+Up or Alt+Down. Escape aborts a drag.',
  html: `<ul class="ds-reorder" data-target>${['Ring dips', 'Pull-ups', 'Pike push-ups', 'Rows', 'L-sit'].map((n) => `
    <li><span>${n}</span><button type="button" class="ds-reorder__handle" aria-label="Reorder ${n}" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown">≡</button></li>`).join('')}</ul>`,
  init(root) {
    return MANTO.reorder(root.querySelector('[data-target]'));
  },
});
