MANTO_SECTION({
  id: 'keys',
  html: `
    <h1 class="ds-headline">Keys and multi-select</h1>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Keycaps and shortcut dialog</span>
      <div class="ds-cluster">
        <button type="button" class="ds-btn" data-keys-open>Shortcuts <kbd class="ds-kbd">?</kbd></button>
        <span class="ds-cluster"><kbd class="ds-kbd">Shift</kbd><kbd class="ds-kbd">Click</kbd><span class="ds-small">Range</span></span>
        <span class="ds-cluster"><kbd class="ds-kbd">Ctrl</kbd><kbd class="ds-kbd">A</kbd><span class="ds-small">All</span></span>
        <span class="ds-cluster"><kbd class="ds-kbd">Esc</kbd><span class="ds-small">Clear</span></span>
        <span class="ds-cluster"><kbd class="ds-kbd">Del</kbd><span class="ds-small">Remove</span></span>
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Multi-select list, selection bar and bulk bar</span>
      <div class="ds-select">
        <div class="ds-selectbar" data-keys-selectbar>
          <span class="ds-selectbar__count" aria-live="polite">0 selected</span>
          <div class="ds-cluster">
            <button type="button" class="ds-btn ds-btn--ghost" data-select-action="all">Select all</button>
            <button type="button" class="ds-btn ds-btn--ghost" data-select-action="clear">Clear</button>
          </div>
        </div>
        <div class="ds-bulkbar" data-keys-bulkbar hidden>
          <span class="ds-selectbar__count ds-bulkbar__count">0 selected</span>
          <div class="ds-bulkbar__actions">
            <button type="button" class="ds-btn ds-btn--ghost" data-select-action="clear">Done</button>
            <button type="button" class="ds-btn ds-btn--danger" data-select-action="delete">Delete</button>
          </div>
        </div>
        <ul class="ds-select-list" data-keys-list aria-label="Print plates">
          ${[
            ['plate-1', 'Cyan halftone 45 lpi', '120T mesh'],
            ['plate-2', 'Magenta halftone 45 lpi', '120T mesh'],
            ['plate-3', 'Yellow halftone 45 lpi', '120T mesh'],
            ['plate-4', 'Key black solid', '90T mesh'],
            ['plate-5', 'Spot varnish gloss', '62T mesh'],
          ].map(([id, name, meta]) => `
            <li class="ds-select-list__item" data-id="${id}">
              <span class="ds-select-list__check" aria-hidden="true">&#10003;</span>
              <span class="ds-select-list__main ds-body">${name}</span>
              <span class="ds-small">${meta}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </section>
  `,
  init(root) {
    const list = root.querySelector('[data-keys-list]');
    const selectBar = root.querySelector('[data-keys-selectbar]');
    const bulkBar = root.querySelector('[data-keys-bulkbar]');
    const openBtn = root.querySelector('[data-keys-open]');

    const shortcuts = MANTO.shortcuts({
      title: 'Keyboard shortcuts',
      groups: [
        {
          label: 'Navigation',
          items: [
            { label: 'Open shortcuts', keys: ['?'] },
            { label: 'Focus search', keys: ['/'] },
            { label: 'Close dialog', keys: ['Esc'] },
          ],
        },
        {
          label: 'Selection',
          items: [
            { label: 'Select range', keys: ['Shift', 'Click'] },
            { label: 'Select all', keys: ['Ctrl', 'A'] },
            { label: 'Clear selection', keys: ['Esc'] },
            { label: 'Delete selected', keys: ['Del'] },
          ],
        },
      ],
    });
    const onOpen = () => shortcuts.open();
    openBtn.addEventListener('click', onOpen);

    const multi = MANTO.multiSelect(list, {
      selectBar,
      bulkBar,
      onDelete: (ids) => {
        ids.forEach((id) => list.querySelector(`[data-id="${CSS.escape(id)}"]`)?.remove());
        multi.clear();
      },
    });

    return () => {
      openBtn.removeEventListener('click', onOpen);
      shortcuts.destroy();
      multi.destroy();
    };
  },
});
