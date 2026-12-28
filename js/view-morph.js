// view-morph: the card's surface grows into its detail view. Transforms and opacity only, text is never scaled.
// Two nested clipping windows move against each other: the outer one owns the top edge, the inner one the bottom.
// Markup inside el: [data-ds-list] holding [data-ds-morph="key"] buttons, and hidden
// [data-ds-detail="key"] views (first child = the title the card shares), each with a [data-ds-close] button.
// opts: { onChange(key|null) }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.viewMorph = (el, { onChange } = {}) => {
    let key = null, live = null;
    el.classList.add('ds-morph');
    const list = el.querySelector('[data-ds-list]');
    const views = [...el.querySelectorAll('[data-ds-detail]')].map((view) => {
      const top = document.createElement('div'), bottom = document.createElement('div');
      top.className = 'ds-morph__top';
      bottom.className = 'ds-morph__bottom';
      view.before(top);
      top.appendChild(bottom);
      bottom.appendChild(view);
      top.hidden = true;
      view.hidden = false;
      return { key: view.dataset.dsDetail, view, top, bottom };
    });
    const card = (k) => el.querySelector(`[data-ds-morph="${CSS.escape(k)}"]`);

    // Leave the DOM in the resting state of whatever "key" says.
    const settle = () => {
      if (!live) return;
      const { item, anims, from } = live;
      live = null;
      anims.forEach((a) => a.cancel());
      from.style.opacity = '';
      const open = key === item.key;
      item.top.hidden = !open;
      list.style.visibility = open ? 'hidden' : '';
    };

    // Always from where things are now to where they should be, so both directions ease out
    // and a change of mind mid-flight continues from the visible position.
    const run = (item, opening) => {
      const from = card(item.key);
      const caught = live?.item === item;
      if (live && !caught) settle();
      list.style.visibility = '';
      item.top.hidden = false;
      from.style.opacity = '0'; // not visibility: it must still take focus on the way back
      const y = from.offsetTop + list.offsetTop - item.top.offsetTop, short = item.view.offsetHeight - from.offsetHeight;
      const body = [...item.view.children].slice(1);
      const others = [...list.querySelectorAll('[data-ds-morph]')].filter((n) => n !== from);
      const shift = (node, closed) => (caught ? new DOMMatrix(getComputedStyle(node).transform).m42 : opening ? closed : 0);
      const fade = (node, rest) => (caught ? Number(getComputedStyle(node).opacity) : rest);
      const windows = [[item.top, y], [item.bottom, -short], [item.view, short]].map(([node, closed]) => [node, shift(node, closed), opening ? 0 : closed]);
      const fades = [
        ...body.map((n) => [n, fade(n, opening ? 0 : 1), opening ? 1 : 0, opening ? 0.35 : 0, opening ? 1 : 0.4]),
        ...others.map((n) => [n, fade(n, opening ? 1 : 0), opening ? 0 : 1, opening ? 0 : 0.3, opening ? 0.4 : 1]),
      ];
      live?.anims.forEach((a) => a.cancel());
      const timing = {
        duration: MANTO.ms(el, opening ? '--dur-page' : '--dur-base') || 250,
        easing: getComputedStyle(el).getPropertyValue('--ease-drawer').trim() || 'ease-out',
        fill: 'both',
      };
      const anims = windows.map(([node, a, b]) => node.animate([{ transform: `translateY(${a}px)` }, { transform: `translateY(${b}px)` }], timing));
      fades.forEach(([node, a, b, start, end]) => anims.push(node.animate(
        [{ opacity: a, offset: 0 }, { opacity: a, offset: start }, { opacity: b, offset: end }, { opacity: b, offset: 1 }], timing)));
      const current = (live = { item, anims, from });
      anims[0].finished.then(() => { if (live === current) settle(); }, () => {});
    };

    const show = (next) => {
      if (next === key || (next !== null && !views.some((v) => v.key === next))) return;
      if (next !== null && key !== null) show(null);
      const prev = key, item = views.find((v) => v.key === (next ?? prev));
      key = next;
      const opening = next !== null;
      list.inert = opening;
      if (MANTO.reduced()) {
        settle();
        item.top.hidden = !opening;
        list.style.visibility = opening ? 'hidden' : '';
      } else run(item, opening);
      const focus = opening ? item.view.querySelector('[data-ds-close]') || item.view : card(prev);
      focus?.focus({ preventScroll: true });
      onChange && onChange(next);
      MANTO.emit(el, 'morph', { key: next });
    };

    const click = (e) => {
      const open = e.target.closest('[data-ds-morph]');
      if (open) return show(open.dataset.dsMorph);
      if (e.target.closest('[data-ds-close]')) show(null);
    };
    const keydown = (e) => { if (e.key === 'Escape' && key !== null) { e.preventDefault(); show(null); } };
    el.addEventListener('click', click);
    el.addEventListener('keydown', keydown);
    return {
      open: (k) => show(k),
      close: () => show(null),
      destroy: () => {
        settle();
        list.style.visibility = ''; list.inert = false;
        views.forEach(({ view, top }) => { view.hidden = true; top.replaceWith(view); });
        el.removeEventListener('click', click);
        el.removeEventListener('keydown', keydown);
        el.classList.remove('ds-morph');
      },
    };
  };
})();
