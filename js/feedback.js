// feedback: toast queue (undo, sticky errors), blocking confirm, leave guard.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
  const VISIBLE = 3;

  // MANTO.toasts() => { push({ text, tone: 'ok'|'err', undo }), destroy() }. Errors stay until dismissed.
  MANTO.toasts = (host = document.body) => {
    const stack = el('div', 'ds-toasts');
    stack.setAttribute('popover', 'manual');
    stack.setAttribute('role', 'region');
    stack.setAttribute('aria-label', 'Notifications');
    stack.setAttribute('aria-live', 'polite');
    host.appendChild(stack);
    const waiting = [], live = new Set();
    let paused = false;

    // A modal dialog covers the page and makes it inert. While one is open the stack lives inside it, so toasts
    // show above and Undo can be clicked; it goes home when the dialog closes. Otherwise nothing is re-shown.
    let home = null;
    const raise = () => {
      home = home || stack.parentElement || document.body;
      const modal = [...document.querySelectorAll('dialog:modal')].pop();
      const target = modal || home;
      if (stack.parentElement !== target) {
        if (stack.matches(':popover-open')) stack.hidePopover();
        target.appendChild(stack);
        if (modal) modal.addEventListener('close', raise, { once: true });
      }
      if (!stack.matches(':popover-open')) stack.showPopover();
    };

    const run = (item) => {
      if (paused || item.sticky) return;
      item.started = performance.now();
      item.timer = setTimeout(() => item.leave(), item.left);
    };
    const hold = (on) => {
      if (on === paused) return;
      paused = on;
      live.forEach((item) => {
        if (item.sticky) return;
        if (on) { clearTimeout(item.timer); item.left = Math.max(1000, item.left - (performance.now() - item.started)); }
        else run(item);
      });
    };
    const show = ({ text, tone, undo }) => {
      const node = el('div', 'ds-toast ds-toast--static');
      if (tone) node.dataset.tone = tone;
      if (tone === 'err') node.setAttribute('role', 'alert');
      node.appendChild(el('span', 'ds-toast__text', text));
      const item = { node, sticky: tone === 'err', timer: 0, left: 0, started: 0 };
      item.leave = () => {
        if (!live.delete(item)) return;
        clearTimeout(item.timer);
        const hadFocus = node.contains(document.activeElement);
        node.classList.add('is-leaving');
        node.inert = true;
        setTimeout(() => {
          node.remove();
          if (waiting.length) show(waiting.shift());
          else if (!stack.children.length && stack.matches(':popover-open')) stack.hidePopover();
        }, MANTO.ms(stack, '--dur-exit') || 180);
        if (hadFocus) stack.querySelector('.ds-toast:not(.is-leaving) button')?.focus();
        if (!node.matches(':hover')) hold(false);
      };
      const button = (label, act) => { const b = el('button', 'ds-toast__act', label); b.type = 'button'; b.addEventListener('click', () => { act && act(); hold(false); item.leave(); }); node.appendChild(b); };
      if (undo) button('Undo', undo);
      if (item.sticky) button('Dismiss');
      raise();
      stack.appendChild(node);
      live.add(item);
      item.left = (MANTO.ms(stack, '--dur-linger') || 2400) * (undo ? 3 : 2);
      run(item);
    };
    const over = () => hold(true), out = () => hold(false);
    const focusout = (e) => { if (!stack.contains(e.relatedTarget)) hold(false); };
    const visibility = () => hold(document.hidden);
    stack.addEventListener('pointerenter', over, true);
    stack.addEventListener('pointerleave', out);
    stack.addEventListener('focusin', over);
    stack.addEventListener('focusout', focusout);
    document.addEventListener('visibilitychange', visibility);
    return {
      push: (toast) => (live.size >= VISIBLE ? waiting.push(toast) : show(toast)),
      destroy: () => { waiting.length = 0; live.forEach((i) => clearTimeout(i.timer)); live.clear(); document.removeEventListener('visibilitychange', visibility); stack.remove(); },
    };
  };

  // Blocking question. Resolves true only for the action button; Escape and Cancel resolve false.
  MANTO.confirm = ({ title, body, action = 'Confirm', cancel = 'Cancel', danger = false }) => new Promise((resolve) => {
    const opener = document.activeElement;
    const dialog = el('dialog', 'ds-dialog');
    dialog.setAttribute('role', 'alertdialog');
    const head = el('div', 'ds-dialog__head'), heading = el('h2', 'ds-dialog__title', title);
    heading.id = `ds-confirm-${Date.now().toString(36)}`;
    dialog.setAttribute('aria-labelledby', heading.id);
    head.appendChild(heading);
    const content = el('div', 'ds-dialog__body');
    if (body) { const p = el('p', 'ds-body', body); p.id = `${heading.id}-body`; dialog.setAttribute('aria-describedby', p.id); content.appendChild(p); }
    const actions = el('div', 'ds-dialog__actions');
    const no = el('button', 'ds-btn ds-btn--ghost', cancel), yes = el('button', `ds-btn ${danger ? 'ds-btn--danger' : 'ds-btn--primary'}`, action);
    no.type = yes.type = 'button';
    no.autofocus = true; // the safe answer is the default
    actions.append(no, yes);
    dialog.append(head, content, actions);
    document.body.appendChild(dialog);
    let answer = false;
    no.addEventListener('click', () => dialog.close());
    yes.addEventListener('click', () => { answer = true; dialog.close(); });
    dialog.addEventListener('close', () => {
      resolve(answer);
      opener?.focus?.({ preventScroll: true });
      setTimeout(() => dialog.remove(), MANTO.ms(dialog.parentElement || document.body, '--dur-exit') || 180);
    });
    dialog.showModal();
  });

  // Ask before unsaved work is lost: on unload, on links, and on demand through leave().
  MANTO.leaveGuard = ({ isDirty, title = 'Discard changes?', action = 'Discard' } = {}) => {
    const leave = async () => !isDirty() || MANTO.confirm({ title, action, cancel: 'Keep editing', danger: true });
    let allowed = false;
    const unload = (e) => { if (!allowed && isDirty()) { e.preventDefault(); e.returnValue = ''; } };
    const click = async (e) => {
      const link = e.target.closest?.('a[href]');
      if (!link || e.defaultPrevented || e.button > 0 || e.ctrlKey || e.metaKey || e.shiftKey || link.target === '_blank' || link.getAttribute('href').startsWith('#') || !isDirty()) return;
      e.preventDefault();
      if (await leave()) { allowed = true; location.assign(link.href); }
    };
    addEventListener('beforeunload', unload);
    document.addEventListener('click', click);
    return { leave, destroy: () => { removeEventListener('beforeunload', unload); document.removeEventListener('click', click); } };
  };
})();
