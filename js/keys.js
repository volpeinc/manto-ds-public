// keys (D-026): shortcut list dialog on '?' and multi-select list with selection/bulk bars.
// No animation on keys. Classic script, zero deps, works from file://.
// MANTO.shortcuts({ groups, title, dialog, host }) -> { open(), close(), destroy() }
// MANTO.multiSelect(listEl, { selectBar, bulkBar, onSelect, onDelete }) -> { getSelected(), selectAll(), clear(), destroy() }
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const EDITABLE = 'input, textarea, select, [contenteditable]';
  let uid = 0;

  MANTO.shortcuts = ({ groups = [], title = 'Keyboard shortcuts', dialog, host = document.body } = {}) => {
    let owned = false;
    let dlg = dialog || null;
    let returnTo = null;

    if (!dlg) {
      owned = true;
      dlg = document.createElement('dialog');
      dlg.className = 'ds-shortcuts';
      const headId = `ds-shortcuts-${++uid}`;
      dlg.setAttribute('aria-labelledby', headId);

      const head = document.createElement('div');
      head.className = 'ds-shortcuts__head';
      const h2 = document.createElement('h2');
      h2.className = 'ds-title';
      h2.id = headId;
      h2.textContent = title;
      const closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.className = 'ds-btn ds-btn--ghost';
      closeBtn.textContent = 'Close';
      closeBtn.addEventListener('click', () => close());
      head.append(h2, closeBtn);

      const body = document.createElement('div');
      body.className = 'ds-shortcuts__body';
      groups.forEach((g) => {
        const sec = document.createElement('section');
        sec.className = 'ds-shortcuts__group';
        if (g.label) {
          const lbl = document.createElement('h3');
          lbl.className = 'ds-label';
          lbl.textContent = g.label;
          sec.append(lbl);
        }
        (g.items || []).forEach((item) => {
          const row = document.createElement('div');
          row.className = 'ds-shortcuts__row';
          const desc = document.createElement('span');
          desc.className = 'ds-body';
          desc.textContent = item.label;
          const keys = document.createElement('span');
          keys.className = 'ds-shortcuts__keys';
          (item.keys || []).forEach((k) => {
            const kbd = document.createElement('kbd');
            kbd.className = 'ds-kbd';
            kbd.textContent = k;
            keys.append(kbd);
          });
          row.append(desc, keys);
          sec.append(row);
        });
        body.append(sec);
      });

      dlg.append(head, body);
      host.append(dlg);
    }

    const open = () => {
      if (dlg.open) return;
      returnTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      if (typeof dlg.showModal === 'function') dlg.showModal();
      else dlg.setAttribute('open', '');
    };

    const close = () => {
      if (!dlg.open) return;
      if (typeof dlg.close === 'function') dlg.close();
      else dlg.removeAttribute('open');
    };

    const onClose = () => {
      if (returnTo && document.contains(returnTo)) returnTo.focus({ preventScroll: true });
      returnTo = null;
    };

    const onBackdrop = (e) => { if (e.target === dlg) close(); };

    const onKey = (e) => {
      if (e.key !== '?' || e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target && e.target.closest && e.target.closest(EDITABLE)) return;
      e.preventDefault();
      if (dlg.open) close(); else open();
    };

    dlg.addEventListener('close', onClose);
    dlg.addEventListener('click', onBackdrop);
    document.addEventListener('keydown', onKey);

    return {
      open,
      close,
      destroy() {
        document.removeEventListener('keydown', onKey);
        dlg.removeEventListener('close', onClose);
        dlg.removeEventListener('click', onBackdrop);
        if (dlg.open) close();
        if (owned) dlg.remove();
      },
    };
  };

  MANTO.multiSelect = (listEl, { selectBar, bulkBar, onSelect, onDelete } = {}) => {
    const SLOP = 8;
    const HOLD_MS = 500;
    const selected = new Set();
    let anchor = -1;
    let touchMode = false;
    let holdTimer = 0;
    let holdOrigin = null;
    let swallowClick = false;

    listEl.setAttribute('role', 'listbox');
    listEl.setAttribute('aria-multiselectable', 'true');

    const items = () => [...listEl.querySelectorAll('.ds-select-list__item')];
    const idOf = (el, i) => el.dataset.id || String(i);

    const sync = () => {
      const all = items();
      all.forEach((el, i) => {
        const on = selected.has(idOf(el, i));
        el.setAttribute('role', 'option');
        el.setAttribute('aria-selected', String(on));
        el.classList.toggle('is-selected', on);
        if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
      });
      if (selected.size === 0) touchMode = false;
      listEl.classList.toggle('is-selecting', touchMode || selected.size > 0);

      if (selectBar) {
        const count = selectBar.querySelector('.ds-selectbar__count');
        if (count) count.textContent = selected.size ? `${selected.size} selected` : '0 selected';
      }
      if (bulkBar) {
        bulkBar.hidden = selected.size === 0;
        const count = bulkBar.querySelector('.ds-bulkbar__count');
        if (count) count.textContent = `${selected.size} selected`;
      }
      const ids = [...selected];
      onSelect && onSelect(ids);
      MANTO.emit && MANTO.emit(listEl, 'select', { ids });
    };

    const selectAll = () => {
      items().forEach((el, i) => selected.add(idOf(el, i)));
      sync();
    };

    const clear = () => {
      if (selected.size === 0 && !touchMode) return;
      selected.clear();
      anchor = -1;
      touchMode = false;
      sync();
    };

    const triggerDelete = () => {
      if (selected.size === 0) return;
      const ids = [...selected];
      onDelete && onDelete(ids);
      MANTO.emit && MANTO.emit(listEl, 'delete', { ids });
    };

    const toggleIndex = (idx, { range = false, additive = false } = {}) => {
      const all = items();
      if (idx < 0 || idx >= all.length) return;
      if (range && anchor >= 0) {
        const lo = Math.min(anchor, idx);
        const hi = Math.max(anchor, idx);
        if (!additive) selected.clear();
        for (let i = lo; i <= hi; i++) selected.add(idOf(all[i], i));
      } else if (additive || touchMode) {
        const id = idOf(all[idx], idx);
        if (selected.has(id)) selected.delete(id); else selected.add(id);
        anchor = idx;
      } else {
        const id = idOf(all[idx], idx);
        const wasOnly = selected.size === 1 && selected.has(id);
        selected.clear();
        if (!wasOnly) selected.add(id);
        anchor = idx;
      }
      sync();
    };

    const clearHold = () => {
      clearTimeout(holdTimer);
      holdTimer = 0;
      holdOrigin = null;
    };

    const onPointerDown = (e) => {
      if (e.pointerType !== 'touch') return;
      const item = e.target.closest('.ds-select-list__item');
      if (!item || !listEl.contains(item)) return;
      holdOrigin = { x: e.clientX, y: e.clientY };
      const idx = items().indexOf(item);
      holdTimer = setTimeout(() => {
        touchMode = true;
        swallowClick = true;
        MANTO.haptic && MANTO.haptic('hold');
        toggleIndex(idx, { additive: true });
        holdOrigin = null;
      }, HOLD_MS);
    };

    const onPointerMove = (e) => {
      if (!holdOrigin) return;
      if (Math.hypot(e.clientX - holdOrigin.x, e.clientY - holdOrigin.y) > SLOP) clearHold();
    };

    const onClick = (e) => {
      if (swallowClick) { swallowClick = false; return; }
      const item = e.target.closest('.ds-select-list__item');
      if (!item || !listEl.contains(item)) return;
      const idx = items().indexOf(item);
      toggleIndex(idx, { range: e.shiftKey, additive: e.ctrlKey || e.metaKey });
    };

    const onKeyDown = (e) => {
      const all = items();
      if (!all.length) return;
      const idx = all.indexOf(e.target.closest('.ds-select-list__item'));
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        selectAll();
        return;
      }
      if (e.key === 'Escape') {
        if (selected.size) { e.preventDefault(); clear(); }
        return;
      }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selected.size) { e.preventDefault(); triggerDelete(); }
        return;
      }
      if (idx < 0) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        const next = Math.max(0, Math.min(all.length - 1, idx + (e.key === 'ArrowDown' ? 1 : -1)));
        all[next].focus();
        if (e.shiftKey) toggleIndex(next, { range: true });
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        toggleIndex(idx, { range: e.shiftKey, additive: true });
      }
    };

    const onBarClick = (e) => {
      const act = e.target.closest('[data-select-action]');
      if (!act) return;
      const kind = act.dataset.selectAction;
      if (kind === 'all') selectAll();
      else if (kind === 'clear') clear();
      else if (kind === 'delete') triggerDelete();
    };

    listEl.addEventListener('pointerdown', onPointerDown);
    listEl.addEventListener('pointermove', onPointerMove);
    listEl.addEventListener('pointerup', clearHold);
    listEl.addEventListener('pointercancel', clearHold);
    listEl.addEventListener('click', onClick);
    listEl.addEventListener('keydown', onKeyDown);
    selectBar?.addEventListener('click', onBarClick);
    bulkBar?.addEventListener('click', onBarClick);

    sync();

    return {
      getSelected: () => [...selected],
      selectAll,
      clear,
      destroy() {
        clearHold();
        listEl.removeEventListener('pointerdown', onPointerDown);
        listEl.removeEventListener('pointermove', onPointerMove);
        listEl.removeEventListener('pointerup', clearHold);
        listEl.removeEventListener('pointercancel', clearHold);
        listEl.removeEventListener('click', onClick);
        listEl.removeEventListener('keydown', onKeyDown);
        selectBar?.removeEventListener('click', onBarClick);
        bulkBar?.removeEventListener('click', onBarClick);
        listEl.removeAttribute('role');
        listEl.removeAttribute('aria-multiselectable');
        listEl.classList.remove('is-selecting');
      },
    };
  };
})();
