// scroll-header: the title is ordinary content and scrolls away; then a slim bar drops in with its name.
// MANTO.scrollHeader(bar, { large, scroller }):
//   bar       the slim bar, first child of the scroller (sticky).
//   large     the title in the content flow.
//   scroller  window (default) or the scrolling element.
// Emits ds:collapse { collapsed }. Motion is one CSS transition on the bar.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.scrollHeader = (bar, { large, scroller = window } = {}) => {
    if (!large) throw new Error('MANTO.scrollHeader: no large title found');
    let collapsed = false;
    const render = () => {
      const y = scroller === window ? window.scrollY : scroller.scrollTop;
      const now = y >= large.offsetTop + large.offsetHeight - bar.offsetHeight;
      bar.setAttribute('aria-hidden', String(!now));
      if (now === collapsed) return;
      collapsed = now;
      bar.classList.toggle('is-collapsed', now);
      MANTO.emit(bar, 'collapse', { collapsed: now });
    };
    scroller.addEventListener('scroll', render, { passive: true });
    render();
    return {
      refresh: render,
      destroy() { scroller.removeEventListener('scroll', render); bar.classList.remove('is-collapsed'); bar.removeAttribute('aria-hidden'); },
    };
  };
})();
