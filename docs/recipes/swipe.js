MANTO_DOCS({
  id: 'swipe', title: 'Swipe rows',
  rule: 'Fixed Sides: Edit is always left, Delete is always right. Short shows, full does.',
  hint: 'Drag right for Edit or left for Delete, tap to open, or focus a row and press E or Delete. Last row uses bare content, no half-open rest, and an ignored handle.',
  html: ['Ring dips', 'Front lever rows'].map((n) => `<div class="ds-swipe" tabindex="0">
      <div class="ds-swipe__side ds-swipe__side--start"><button type="button" class="ds-swipe__act">Edit</button></div>
      <div class="ds-swipe__side ds-swipe__side--end"><button type="button" class="ds-swipe__act">Delete</button></div>
      <div class="ds-swipe__content ds-body">${n}</div></div>`).join('')
    + `<div class="ds-swipe" tabindex="0" data-bare-row>
      <div class="ds-swipe__side ds-swipe__side--start"><button type="button" class="ds-swipe__act">Edit</button></div>
      <div class="ds-swipe__side ds-swipe__side--end"><button type="button" class="ds-swipe__act">Delete</button></div>
      <div class="ds-swipe__content ds-swipe__content--bare"><div class="ds-card ds-cluster ds-cluster--between"><span class="ds-body">Pistol squats (no rest)</span><button type="button" class="ds-btn ds-btn--ghost" data-swipe-ignore>Hold</button></div></div></div>`
    + '<p class="ds-small" data-status aria-live="polite">No action yet</p>',
  init(root) {
    const status = root.querySelector('[data-status]');
    const apis = [...root.querySelectorAll('.ds-swipe')].map((r) => {
      const bare = r.hasAttribute('data-bare-row');
      const api = MANTO.swipe(r, {
        rest: !bare,
        onClick: () => { status.textContent = `Tap: ${r.querySelector('.ds-swipe__content').textContent.trim()}`; },
      });
      r.addEventListener('ds:action', (e) => { status.textContent = `${e.detail.side === 'start' ? 'Edit' : 'Delete'}: ${r.querySelector('.ds-swipe__content').textContent.trim()}`; });
      return api;
    });
    return () => apis.forEach((a) => a.destroy());
  },
});
