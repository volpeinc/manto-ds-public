MANTO_SECTION({
  id: 'field-a',
  html: `
    <h1 class="ds-headline">Long-form text</h1>
    <div class="ds-cluster" data-set="leading" role="group" aria-label="Line spacing">${['tight', 'normal', 'loose'].map((v) => `<button type="button" class="ds-chip${v === 'normal' ? ' is-on' : ''}" aria-pressed="${v === 'normal'}" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="ds-cluster" data-set="width" role="group" aria-label="Width">${['narrow', 'normal', 'wide'].map((v) => `<button type="button" class="ds-chip${v === 'normal' ? ' is-on' : ''}" aria-pressed="${v === 'normal'}" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="ds-stack" data-reading>
      <p class="ds-lead">A halftone trades tone for dot size, so one ink can print every grey.</p>
      <p class="ds-read">The eye averages what it cannot resolve. Coarser screens print more easily and show their pattern sooner.</p>
      <div class="ds-prose">
        <h3>Exposing a screen</h3>
        <p>Coat both sides, dry it flat in the dark, then expose. Keep the <code>lines_per_inch</code> below a quarter of the <a href="#field-a">mesh count</a>.</p>
        <ul><li>Degrease the mesh.</li><li>Coat from the print side first, then from the squeegee side, until the surface is even.</li></ul>
        <ol><li>Expose.</li><li>Wash out with cold water.</li></ol>
        <pre><code>export --screen halftone --angle 45 --lines 55 --output plates/black-plate-with-a-very-long-file-name.pdf</code></pre>
      </div>
      <div class="ds-table-wrap">
        <table class="ds-table ds-table--wrap">
          <thead><tr><th scope="col">Option</th><th scope="col">Pick when</th><th scope="col" class="ds-table__num">Mesh</th></tr></thead>
          <tbody>
            <tr data-row><td data-label="Option">Water-based</td><td data-label="Pick when">The print should feel like part of the paper, and the screen can be washed straight after the run.</td><td class="ds-table__num" data-label="Mesh">55</td></tr>
            <tr data-row><td data-label="Option">Solvent</td><td data-label="Pick when">The surface does not absorb: <code>polypropylene-corrugated-board</code>, metal, glass.</td><td class="ds-table__num" data-label="Mesh">90</td></tr>
          </tbody>
        </table>
      </div>
      <div class="ds-list">
        <button type="button" class="ds-listrow ds-listrow--wrap"><span class="ds-listrow__lead ds-num">12</span><span class="ds-listrow__main"><span class="ds-listrow__title">Registration, trapping and what to do when the paper moves between colours</span><span class="ds-listrow__meta">Twelve minutes of reading, with one exercise at the end of the chapter</span></span></button>
      </div>
    </div>`,
  init(root) {
    const reading = root.querySelector('[data-reading]');
    root.querySelectorAll('[data-set]').forEach((group) => group.addEventListener('click', (e) => {
      const picked = e.target.closest('button');
      if (!picked) return;
      reading.dataset[group.dataset.set] = picked.dataset.v;
      group.querySelectorAll('button').forEach((b) => { b.classList.toggle('is-on', b === picked); b.setAttribute('aria-pressed', String(b === picked)); });
    }));
  },
});
