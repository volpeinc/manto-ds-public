// data: sort and row selection for .ds-table. Only the table's own rows move; group, total and
// empty rows stay where they are. Sort is a native button in each sortable header (data-sort="text"
// or "number"); row selection is native checkboxes, so Space toggles them from the keyboard.
// Markup: data rows carry data-row; the header checkbox carries data-select-all; the row checkbox
// carries data-select. Emits ds:sort and ds:select on the table. Reads text only (textContent).
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.table = (el, { onSort, onSelect } = {}) => {
    const body = el.tBodies[0];
    const dataRows = () => [...body.querySelectorAll(':scope > tr[data-row]')];
    const selectAll = el.querySelector('[data-select-all]');

    const sortValue = (row, col, type) => {
      const text = row.cells[col].getAttribute('data-value') ?? row.cells[col].textContent.trim();
      return type === 'number' ? Number(text) || 0 : text;
    };

    const sort = (th) => {
      const next = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending';
      el.querySelectorAll('thead th[aria-sort]').forEach((h) => { if (h !== th) h.removeAttribute('aria-sort'); });
      th.setAttribute('aria-sort', next);
      const col = th.cellIndex, type = th.dataset.sort === 'number' ? 'number' : 'text';
      const dir = next === 'ascending' ? 1 : -1;
      const rows = dataRows().sort((a, b) => {
        const va = sortValue(a, col, type), vb = sortValue(b, col, type);
        if (type === 'number') return dir * (va - vb);
        return dir * String(va).localeCompare(String(vb), undefined, { numeric: true });
      });
      // Re-append in order: the group and total rows keep their positions relative to the body.
      rows.forEach((r) => body.append(r));
      onSort && onSort({ column: col, direction: next });
      MANTO.emit(el, 'sort', { column: col, direction: next });
    };

    // Selection: the row's checkbox drives aria-selected and the tint; the header reflects the set.
    const syncHeader = () => {
      if (!selectAll) return;
      const boxes = dataRows().map((r) => r.querySelector('[data-select]')).filter(Boolean);
      const n = boxes.filter((b) => b.checked).length;
      selectAll.checked = n > 0 && n === boxes.length;
      selectAll.indeterminate = n > 0 && n < boxes.length;
    };

    const setRow = (box, on) => {
      const row = box.closest('tr');
      if (!row) return;
      box.checked = on;
      row.setAttribute('aria-selected', String(on));
    };

    const onClick = (e) => {
      const btn = e.target.closest('.ds-table__sort');
      if (btn) sort(btn.closest('th'));
    };

    const onChange = (e) => {
      const t = e.target;
      if (t === selectAll) {
        dataRows().forEach((r) => { const b = r.querySelector('[data-select]'); if (b) setRow(b, selectAll.checked); });
      } else if (t.matches('[data-select]')) {
        setRow(t, t.checked);
      } else {
        return;
      }
      syncHeader();
      const count = dataRows().filter((r) => r.getAttribute('aria-selected') === 'true').length;
      onSelect && onSelect({ count });
      MANTO.emit(el, 'select', { count });
    };

    // Under the card layout the header is visually hidden (data.css). Its sort buttons keep their names for
    // screen readers but leave the tab order; the container query decides, so read the computed style.
    const syncTabs = () => {
      const hidden = !!el.tHead && getComputedStyle(el.tHead).position === 'absolute';
      el.querySelectorAll('thead .ds-table__sort').forEach((b) => { if (hidden) b.tabIndex = -1; else b.removeAttribute('tabindex'); });
    };
    const resizer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(syncTabs) : null;
    resizer && resizer.observe(el.closest('.ds-table-wrap') || el);
    syncTabs();

    el.addEventListener('click', onClick);
    el.addEventListener('change', onChange);
    // Start from what the markup says, so the header is right on first paint.
    syncHeader();

    return {
      sort: (col, dir) => {
        const th = el.querySelectorAll('thead th')[col];
        if (!th) return;
        th.setAttribute('aria-sort', dir === 'descending' ? 'ascending' : 'descending');
        sort(th);
      },
      destroy() {
        resizer && resizer.disconnect();
        el.removeEventListener('click', onClick);
        el.removeEventListener('change', onChange);
      },
    };
  };
})();
