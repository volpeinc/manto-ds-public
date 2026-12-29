MANTO_SECTION({
  id: 'pat-reading',
  html: `
    <h1 class="ds-headline">Reading parts</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Code</span>
      <figure class="ds-code"><div class="ds-code__head"><span class="ds-code__lang">shell</span><button type="button" class="ds-btn ds-btn--ghost ds-code__copy">Copy</button></div>
<pre><code><span class="ds-tok-fn">docker</span> build --progress=plain --no-cache-filter=dependencies --tag registry.example.org/team/app:latest .  <span class="ds-tok-cmt"># long lines scroll inside the block</span></code></pre></figure>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Quick panel</span>
      <div class="ds-cluster"><button type="button" class="ds-btn" data-pr-quick>Reading</button></div>
      <div class="ds-quick" data-pr-panel aria-label="Reading settings"><h2 class="ds-dialog__title">Reading</h2><button type="button" class="ds-btn" data-ds-close>Done</button></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Comparison rows</span>
      <div class="ds-table-wrap"><table class="ds-table ds-table--wrap"><thead><tr><th>Option</th><th>When</th></tr></thead><tbody>
        <tr data-row><th scope="row">Copy first</th><td data-label="When">The list of dependencies changes less often than the source.</td></tr>
        <tr data-row><th scope="row">Copy all</th><td data-label="When">There is nothing to install.</td></tr>
      </tbody></table></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Selected dense row</span>
      <div class="ds-list"><button type="button" class="ds-listrow ds-listrow--dense"><span class="ds-listrow__main"><span class="ds-listrow__title">What an image is</span></span></button><button type="button" class="ds-listrow ds-listrow--dense is-selected" aria-current="true"><span class="ds-listrow__main"><span class="ds-listrow__title">Layers and the cache</span></span></button></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Screens</span>
      <div class="ds-cluster"><a class="ds-btn" href="../template/screens/library.html">Library</a><a class="ds-btn" href="../template/screens/overview.html">Overview</a><a class="ds-btn" href="../template/screens/reading.html">Reading</a></div>
    </section>
  `,
  init(root) {
    MANTO.codeCopy(root);
    MANTO.quickPanel(root.querySelector('[data-pr-quick]'), { panel: root.querySelector('[data-pr-panel]') });
  },
});
