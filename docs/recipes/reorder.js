MANTO_DOCS({
  id: 'reorder',
  title: 'Reorder',
  rule: 'The held row follows the finger 1:1, everyone else makes room.',
  hint: 'Drag a handle (or long-press a row in the second list) to reorder or drop across lists. Keyboard: Alt+Up or Alt+Down. Escape aborts.',
  html: `
    <div class="ds-stack ds-stack--related">
      <ul class="ds-reorder" data-target-a>${['Ring dips', 'Pull-ups', 'Pike push-ups'].map((n) => `
        <li><span>${n}</span><button type="button" class="ds-reorder__handle" aria-label="Reorder ${n}" aria-keyshortcuts="Alt+ArrowUp Alt+ArrowDown">≡</button></li>`).join('')}</ul>
      <ul class="ds-reorder" data-target-b>${['Rows (hold row)', 'L-sit (hold row)'].map((n) => `
        <li tabindex="0"><span>${n}</span></li>`).join('')}</ul>
      <p class="ds-small" data-reorder-status aria-live="polite">Drag or Alt+Arrow to reorder</p>
    </div>`,
  init(root) {
    const status = root.querySelector('[data-reorder-status]');
    const report = (from, to, _row, meta) => {
      status.textContent = meta?.toList ? `Moved across lists (${from + 1} to ${to + 1})` : `Moved ${from + 1} to ${to + 1}`;
    };
    const a = MANTO.reorder(root.querySelector('[data-target-a]'), { group: 'demo-reorder', onReorder: report });
    const b = MANTO.reorder(root.querySelector('[data-target-b]'), { group: 'demo-reorder', longPress: 300, onReorder: report });
    return () => { a.destroy(); b.destroy(); };
  },
});
