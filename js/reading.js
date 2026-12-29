// reading: copy, code blocks, the quick panel and the landed block (D-036).
//   MANTO.copy(text) -> Promise<boolean>
//   MANTO.codeCopy(root, { onCopy }) wires every .ds-code__copy inside root
//   MANTO.quickPanel(trigger, { panel }) -> { open(), close(), destroy() }
//   MANTO.land(el) marks the block a search or a link landed on, then lets it fade
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});

  MANTO.copy = async (text) => {
    try {
      if (window.isSecureContext && navigator.clipboard) { await navigator.clipboard.writeText(text); return true; }
    } catch (e) { /* plain http and file:// fall through */ }
    const area = document.createElement('textarea');
    area.value = text;
    area.readOnly = true;
    area.className = 'ds-sr-only';
    const home = document.querySelector('dialog[open]') || document.body; // a modal makes the rest inert
    home.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  };

  MANTO.codeCopy = (root = document, { onCopy } = {}) => {
    root.querySelectorAll('.ds-code').forEach((block) => {
      const pre = block.querySelector('pre'), button = block.querySelector('.ds-code__copy');
      if (!pre || !button || button.dataset.wired) return;
      button.dataset.wired = '1';
      pre.tabIndex = 0; // the keyboard can scroll long lines
      const label = button.textContent;
      let timer = 0;
      button.addEventListener('click', async () => {
        const ok = await MANTO.copy(pre.textContent);
        clearTimeout(timer);
        button.textContent = ok ? 'Copied' : 'Select and copy';
        timer = setTimeout(() => { button.textContent = label; }, 1800);
        if (ok && onCopy) onCopy(block);
      });
    });
  };

  MANTO.quickPanel = (trigger, { panel }) => {
    panel.setAttribute('popover', 'auto');
    panel.setAttribute('role', 'dialog');
    panel.tabIndex = -1;
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.popoverTargetElement = panel;
    const place = () => {
      panel.style.left = panel.style.top = '';
      if (!matchMedia('(min-width: 600px)').matches) return;
      const t = trigger.getBoundingClientRect(), gap = 8;
      panel.style.left = `${Math.max(gap, Math.min(t.right - panel.offsetWidth, innerWidth - panel.offsetWidth - gap))}px`;
      panel.style.top = `${t.bottom + gap}px`;
    };
    const toggle = (e) => {
      const open = e.newState === 'open';
      trigger.setAttribute('aria-expanded', String(open));
      if (open) { place(); panel.focus({ preventScroll: true }); }
      else if (panel.contains(document.activeElement) || document.activeElement === document.body) trigger.focus({ preventScroll: true });
    };
    const click = (e) => { if (e.target.closest('[data-ds-close]')) panel.hidePopover(); };
    const resize = () => { if (panel.matches(':popover-open')) place(); };
    panel.addEventListener('toggle', toggle);
    panel.addEventListener('click', click);
    addEventListener('resize', resize);
    return {
      open: () => panel.showPopover(),
      close: () => panel.matches(':popover-open') && panel.hidePopover(),
      destroy: () => {
        if (panel.matches(':popover-open')) panel.hidePopover();
        trigger.popoverTargetElement = null;
        panel.removeEventListener('toggle', toggle);
        panel.removeEventListener('click', click);
        removeEventListener('resize', resize);
      },
    };
  };

  MANTO.land = (el) => {
    el.scrollIntoView({ block: 'start' });
    el.classList.add('ds-landed');
    setTimeout(() => el.classList.remove('ds-landed'), 1600);
  };
})();
