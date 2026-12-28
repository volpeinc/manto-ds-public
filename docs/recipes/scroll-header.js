MANTO_DOCS({
  id: 'scroll-header',
  title: 'Scroll header',
  rule: 'The title stays where it is; the bar arrives behind it only when there is something underneath.',
  hint: 'Scroll the list inside the frame.',
  html: `
    <div class="ds-scroll-header__demo" data-sh-scroller>
      <h2 class="ds-scroll-header" data-sh-bar>Exercises</h2>
      <ul class="ds-scroll-header__list ds-body">
        <li>Ring dips</li><li>Pull-ups</li><li>Front lever rows</li><li>Pistol squats</li><li>Pike push-ups</li><li>Chin-ups</li><li>L-sit</li><li>Skin the cat</li><li>Back lever</li><li>Hollow hold</li><li>Nordic curls</li><li>Calf raises</li>
      </ul>
    </div>
  `,
  init(root) {
    return MANTO.scrollHeader(root.querySelector('[data-sh-bar]'), { scroller: root.querySelector('[data-sh-scroller]') });
  },
});
