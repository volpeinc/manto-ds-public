MANTO_DOCS({
  id: 'sheet-drag', title: 'Drag-to-dismiss sheet',
  rule: 'Leave The Way You Came: a sheet enters from the bottom, so it is thrown back down.',
  hint: 'Open, then drag it down. A quick flick closes it, a slow short drag springs back. Catch it mid-flight. Escape closes too.',
  html: `<button class="ds-btn ds-btn--primary" data-open>Open sheet</button>
    <div class="ds-scrim"></div>
    <div class="ds-sheet" role="dialog" aria-label="Session options"><div class="ds-sheet__handle"></div>
      <div class="ds-sheet__title">Finish session?</div><p class="ds-body">Four of five sets logged.</p>
      <div class="ds-sheet__actions"><button class="ds-btn ds-btn--primary" data-close>Save</button><button class="ds-btn ds-btn--ghost" data-close>Keep going</button></div></div>`,
  init(root) {
    const sheet = root.querySelector('.ds-sheet'), scrim = root.querySelector('.ds-scrim');
    const set = (on) => { sheet.classList.toggle('is-open', on); scrim.classList.toggle('is-open', on); };
    root.querySelector('[data-open]').addEventListener('click', () => set(true));
    root.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => set(false)));
    scrim.addEventListener('click', () => set(false));
    MANTO.sheetDrag(sheet, { scrim });
  },
});
