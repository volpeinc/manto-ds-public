MANTO_SECTION({
  id: 'field-b',
  html: `
    <h1 class="ds-headline">Field guide parts</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Term</span>
      <p class="ds-body">Sedimentary rock forms when layers of grains settle and <button type="button" class="ds-term" aria-expanded="false" data-note="Grains cemented together by minerals that precipitate between them, over long burial." data-geo-allow="inline term, text-link exception"><span>cement</span></button> binds them, and the layers keep the order they were laid in.</p>
      <p class="ds-body">A second term, <button type="button" class="ds-term" aria-expanded="false" data-note="The order of rock layers, oldest at the bottom unless they have been overturned." data-geo-allow="inline term, text-link exception">stratigraphy</button>, reads that order.</p>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Term chips</span>
      <div class="ds-cluster">
        <button type="button" class="ds-term ds-term--chip" aria-expanded="false" data-note="The angle and compass direction of an inclined rock bed.">Strike and dip</button>
        <button type="button" class="ds-term ds-term--chip" aria-expanded="false" data-note="A break in the stratigraphic record where erosion removed older layers before new ones settled.">Angular unconformity between older and younger beds</button>
        <button type="button" class="ds-term ds-term--chip" aria-expanded="false" data-note="A mineral grain carried from its source by wind, water or ice before deposition.">Detrital clast</button>
      </div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Disclosure</span>
      <details class="ds-disclosure"><summary>Sources</summary>
        <div class="ds-disclosure__body"><p class="ds-small">Survey notes, 2024 edition.</p></div>
      </details>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">File</span>
      <div class="ds-file"><input class="ds-file__input" id="fb-file" type="file" accept="application/json"><label class="ds-btn" for="fb-file">Restore a backup</label></div>
    </section>
  `,
  init(root) {
    MANTO.term(root);
  },
});
