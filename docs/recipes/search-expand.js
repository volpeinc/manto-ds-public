MANTO_DOCS({
  id: 'search-expand',
  title: 'Search expand',
  rule: 'The icon is the field folded up, so it unfolds from where it sits.',
  hint: 'Tap the glass. Escape or the cross folds it back.',
  html: `
    <form role="search" data-target>
      <div class="ds-search__box"><input class="ds-search__field" type="search" aria-label="Search exercises" placeholder="Search exercises" enterkeyhint="search"></div>
      <button type="button" class="ds-search__btn" aria-label="Search">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20"/></svg>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18"/></svg>
      </button>
    </form>`,
  init(root) {
    return MANTO.searchExpand(root.querySelector('[data-target]'));
  },
});
