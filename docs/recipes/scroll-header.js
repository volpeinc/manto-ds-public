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
    <div class="ds-scroll-header__demo" data-sh-scroller="slots">
      <div class="ds-scroll-header" data-sh-bar="slots">
        <div class="ds-scroll-header__side"><button type="button" class="ds-btn ds-btn--icon ds-btn--bare" aria-label="Back">&#8592;</button></div>
        <h2 class="ds-scroll-header__centre">Ring dips</h2>
        <div class="ds-scroll-header__action"><button type="button" class="ds-btn">Edit</button></div>
      </div>
      <ul class="ds-scroll-header__list ds-body">
        <li>Week 1</li><li>Week 2</li><li>Week 3</li><li>Week 4</li><li>Week 5</li><li>Week 6</li><li>Week 7</li><li>Week 8</li><li>Week 9</li><li>Week 10</li>
      </ul>
    </div>
  `,
  init(root) {
    const make = (suffix) => MANTO.scrollHeader(root.querySelector(`[data-sh-bar${suffix}]`), { scroller: root.querySelector(`[data-sh-scroller${suffix}]`) });
    const all = [make(''), make('="slots"')];
    return { destroy: () => all.forEach((h) => h.destroy()) };
  },
});
