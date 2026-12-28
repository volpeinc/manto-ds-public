MANTO_DOCS({
  id: 'swipe', title: 'Swipe rows',
  rule: 'Fixed Sides: Edit is always left, Delete is always right. Short shows, full does.',
  hint: 'Drag a row right for Edit or left for Delete. A short swipe waits for a tap, a swipe across performs it. Tab reaches the buttons.',
  html: ['Ring dips', 'Front lever rows', 'Pistol squats'].map((n) => `<div class="ds-swipe">
      <div class="ds-swipe__side ds-swipe__side--start"><button class="ds-swipe__act">Edit</button></div>
      <div class="ds-swipe__side ds-swipe__side--end"><button class="ds-swipe__act">Delete</button></div>
      <div class="ds-swipe__content ds-body">${n}</div></div>`).join('') + '<p class="ds-small" data-status aria-live="polite">No action yet</p>',
  init(root) {
    const status = root.querySelector('[data-status]');
    root.querySelectorAll('.ds-swipe').forEach((r) => {
      MANTO.swipe(r);
      r.addEventListener('ds:action', (e) => { status.textContent = `${e.detail.side === 'start' ? 'Edit' : 'Delete'}: ${r.querySelector('.ds-swipe__content').textContent}`; });
    });
  },
});
