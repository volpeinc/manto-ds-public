// keep-selected: a scrolling or wrapping row of chips or segments keeps its selected option in view.
// MANTO.keepSelected(row, { selected }) => { refresh(), destroy() }
//   row       .ds-chips / .ds-seg; an inner .ds-fade-x is found by itself.
//   selected  selector of the chosen option.
// It follows the app: whenever another option takes the selected state, the row moves to it.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.keepSelected = (row, { selected = '.is-on, [aria-pressed="true"], [aria-selected="true"], [aria-checked="true"]' } = {}) => {
    const box = row.querySelector(':scope > .ds-fade-x') || row;
    let last = null, pointer = false;

    // still: first paint or a resize, where only the row itself may move, never the page.
    const show = (still) => {
      const on = box.querySelector(selected);
      last = on;
      if (!on) return;
      if (box.scrollWidth <= box.clientWidth) {
        if (!still) on.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        return;
      }
      const item = on.getBoundingClientRect(), view = box.getBoundingClientRect();
      const pad = parseFloat(getComputedStyle(box).paddingLeft) || 0;
      const left = item.left < view.left + pad ? item.left - view.left - pad
        : item.right > view.right - pad ? item.right - view.right + pad : 0;
      // Only a pointer choice glides; keys and code move at once.
      if (left) box.scrollBy({ left, behavior: !still && pointer && !MANTO.reduced() ? 'smooth' : 'auto' });
    };

    const down = () => { pointer = true; };
    const key = () => { pointer = false; };
    row.addEventListener('pointerdown', down);
    row.addEventListener('keydown', key);
    const watch = new MutationObserver(() => { if (box.querySelector(selected) !== last) show(false); });
    watch.observe(box, { subtree: true, childList: true, attributes: true, attributeFilter: ['class', 'aria-pressed', 'aria-selected', 'aria-checked'] });
    const size = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => show(true));
    size && size.observe(box);
    show(true);

    return {
      refresh: () => show(true),
      destroy() {
        watch.disconnect();
        size && size.disconnect();
        row.removeEventListener('pointerdown', down);
        row.removeEventListener('keydown', key);
      },
    };
  };
})();
