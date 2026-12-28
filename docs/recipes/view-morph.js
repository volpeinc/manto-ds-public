MANTO_DOCS({
  id: 'view-morph',
  title: 'View morph',
  rule: 'The thing you touched is the thing that opens, and the rest make room.',
  hint: 'Tap or click a card (Enter works too). Tap it again, Close or Escape to shut it.',
  html: `
    <div data-target>
      <div class="ds-morph__card">
        <button type="button" class="ds-morph__head" data-ds-morph="a"><strong>Day A</strong><span>Dips, pull-ups, rows</span></button>
        <div class="ds-morph__body"><div><div class="ds-morph__content"><span>Dips 5x5, pull-ups 5x5, rows 3x8</span><button type="button" class="ds-btn" data-ds-close>Close</button></div></div></div>
      </div>
      <div class="ds-morph__card">
        <button type="button" class="ds-morph__head" data-ds-morph="b"><strong>Day B</strong><span>Pike push-ups, chin-ups, L-sit</span></button>
        <div class="ds-morph__body"><div><div class="ds-morph__content"><span>Pike push-ups 5x5, chin-ups 5x5, L-sit 3x20 s</span><button type="button" class="ds-btn" data-ds-close>Close</button></div></div></div>
      </div>
      <div class="ds-morph__card">
        <button type="button" class="ds-morph__head" data-ds-morph="c"><strong>Day C</strong><span>Squats, lunges, hollow hold</span></button>
        <div class="ds-morph__body"><div><div class="ds-morph__content"><span>Pistol squats 3x6, lunges 3x10, hollow 3x30 s</span><button type="button" class="ds-btn" data-ds-close>Close</button></div></div></div>
      </div>
    </div>`,
  init(root) {
    return MANTO.viewMorph(root.querySelector('[data-target]'));
  },
});
