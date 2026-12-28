MANTO_SECTION({
  id: 'field-c',
  html: `
    <h1 class="ds-headline">Diagram and jump rail</h1>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">SVG diagram: neutral, key (heavy solid), good (long dash + check), bad (short dash + cross)</span>
      <figure class="ds-diagram">
        <svg viewBox="0 0 400 180" role="img" aria-label="Signal chain comparing good and bad gain staging">
          <rect class="ds-diagram__box" x="12" y="64" width="88" height="52" rx="4"/>
          <text class="ds-diagram__heading" x="56" y="88" text-anchor="middle">Input</text>
          <text class="ds-diagram__sub" x="56" y="104" text-anchor="middle">Neutral</text>

          <line class="ds-diagram__line ds-diagram__line--key" x1="100" y1="90" x2="144" y2="90"/>
          <polygon class="ds-diagram__arrow ds-diagram__arrow--key" points="144,85 154,90 144,95"/>

          <rect class="ds-diagram__box ds-diagram__box--key" x="156" y="60" width="96" height="60" rx="4"/>
          <text class="ds-diagram__heading ds-diagram__heading--key" x="204" y="86" text-anchor="middle">Preamp</text>
          <text class="ds-diagram__sub" x="204" y="104" text-anchor="middle">Key stage</text>

          <path class="ds-diagram__line ds-diagram__line--good" d="M252 76 H284 V40 H292"/>
          <polygon class="ds-diagram__arrow ds-diagram__arrow--good" points="292,35 302,40 292,45"/>
          <rect class="ds-diagram__box ds-diagram__box--good" x="304" y="14" width="84" height="52" rx="4"/>
          <text class="ds-diagram__heading ds-diagram__heading--good" x="346" y="38" text-anchor="middle">&#10003; -12 dB</text>
          <text class="ds-diagram__sub" x="346" y="54" text-anchor="middle">Good</text>

          <path class="ds-diagram__line ds-diagram__line--bad" d="M252 104 H284 V140 H292"/>
          <polygon class="ds-diagram__arrow ds-diagram__arrow--bad" points="292,135 302,140 292,145"/>
          <rect class="ds-diagram__box ds-diagram__box--bad" x="304" y="114" width="84" height="52" rx="4"/>
          <text class="ds-diagram__heading ds-diagram__heading--bad" x="346" y="138" text-anchor="middle">&#10005; Clip</text>
          <text class="ds-diagram__sub" x="346" y="154" text-anchor="middle">Bad</text>
        </svg>
        <figcaption>Key uses a heavy solid border; good uses a long dash and check; bad uses a short dash and cross.</figcaption>
      </figure>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Jump rail: 44px touch strip, title bubble, scrub or arrow keys</span>
      <div class="ds-rail-stage ds-stack ds-stack--tight" data-fc-stage>
        <span class="ds-label">Active section</span>
        <h2 class="ds-title" data-fc-title>01 Mesh tension</h2>
        <p class="ds-body" data-fc-part>Part I: Screen prep</p>
        <p class="ds-small" data-fc-meta aria-live="polite">Section 1 of 10</p>
      </div>
    </section>
  `,
  init(root) {
    const stage = root.querySelector('[data-fc-stage]');
    const titleEl = root.querySelector('[data-fc-title]');
    const partEl = root.querySelector('[data-fc-part]');
    const metaEl = root.querySelector('[data-fc-meta]');

    const chapters = [
      { title: 'Mesh tension', partName: 'Part I: Screen prep', part: true, done: true },
      { title: 'Emulsion coat', partName: 'Part I: Screen prep', done: true },
      { title: 'Exposure wedge', partName: 'Part I: Screen prep', done: true },
      { title: 'Halftone angles', partName: 'Part II: Separation', part: true },
      { title: 'Spot underbase', partName: 'Part II: Separation' },
      { title: 'Registration marks', partName: 'Part II: Separation' },
      { title: 'Squeegee durometer', partName: 'Part III: Press run', part: true },
      { title: 'Flood and pull', partName: 'Part III: Press run' },
      { title: 'Flash cure check', partName: 'Part III: Press run' },
      { title: 'Reclaim and degrease', partName: 'Part III: Press run' },
    ];

    if (!stage || !window.MANTO?.jumpRail) return () => {};
    const rail = MANTO.jumpRail(stage, {
      items: chapters,
      current: 0,
      label: 'Jump to chapter',
      onJump: (i, item) => {
        titleEl.textContent = `${String(i + 1).padStart(2, '0')} ${item.title}`;
        partEl.textContent = item.partName;
        metaEl.textContent = `Section ${i + 1} of ${chapters.length}`;
      },
    });
    return () => rail.destroy();
  },
});
