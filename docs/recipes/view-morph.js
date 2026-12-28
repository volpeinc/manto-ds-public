MANTO_DOCS({
  id: 'view-morph',
  title: 'View morph',
  rule: 'The thing you touched is the thing that opens.',
  hint: 'Tap or click a card (Enter works too). Close with the button or Escape.',
  html: `
    <div data-target>
      <div class="ds-morph__list" data-ds-list>
        <button type="button" class="ds-morph__card" data-ds-morph="a"><strong>Day A</strong><span>Dips, pull-ups, rows</span></button>
        <button type="button" class="ds-morph__card" data-ds-morph="b"><strong>Day B</strong><span>Pike push-ups, chin-ups, L-sit</span></button>
      </div>
      <section class="ds-morph__detail" data-ds-detail="a" aria-label="Day A"><strong>Day A</strong><span>Dips 5x5, pull-ups 5x5, rows 3x8</span><button type="button" class="ds-btn" data-ds-close>Close</button></section>
      <section class="ds-morph__detail" data-ds-detail="b" aria-label="Day B"><strong>Day B</strong><span>Pike push-ups 5x5, chin-ups 5x5, L-sit 3x20 s</span><button type="button" class="ds-btn" data-ds-close>Close</button></section>
    </div>`,
  init(root) {
    return MANTO.viewMorph(root.querySelector('[data-target]'));
  },
});
