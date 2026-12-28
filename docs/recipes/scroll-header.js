MANTO_DOCS({
  id: 'scroll-header',
  title: 'Scroll header',
  rule: 'The large title compresses under a solid bar plate that slides down and locks; transform only, never half-transparent.',
  hint: 'Scroll the list inside the frame. The bar plate slides down and locks cleanly. Reduced motion snaps at halfway.',
  html: `
    <div class="ds-scroll-header__demo" data-sh-scroller>
      <header class="ds-scroll-header" data-sh-bar>Exercises</header>
      <h2 class="ds-scroll-header__large" data-sh-large>Exercises</h2>
      <ul class="ds-scroll-header__list ds-body">
        <li>Ring dips</li><li>Pull-ups</li><li>Front lever rows</li><li>Pistol squats</li><li>Pike push-ups</li><li>Chin-ups</li><li>L-sit</li><li>Skin the cat</li><li>Back lever</li><li>Hollow hold</li><li>Nordic curls</li><li>Calf raises</li>
      </ul>
    </div>
    <p class="ds-small" data-sh-status aria-live="off">Scroll to collapse</p>
  `,
  init(root) {
    const scroller = root.querySelector('[data-sh-scroller]');
    const bar = root.querySelector('[data-sh-bar]');
    const large = root.querySelector('[data-sh-large]');
    const status = root.querySelector('[data-sh-status]');
    const demo = MANTO.scrollHeader(bar, { large, scroller });
    bar.addEventListener('ds:collapse', (e) => {
      status.textContent = e.detail.collapsed ? 'Collapsed' : 'Scroll to collapse';
    });
    return () => demo.destroy();
  },
});
