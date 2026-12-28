// scroll-header: the title keeps its size and place; once the content scrolls, a bar slides in behind it.
// MANTO.scrollHeader(header, { scroller }):
//   header    the title, first child of the scroller (sticky).
//   scroller  window (default) or the scrolling element.
// Emits ds:scrolled { scrolled }. Motion is one CSS transition on the bar.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.scrollHeader = (header, { scroller = window } = {}) => {
    let scrolled = false;
    const render = () => {
      const now = (scroller === window ? window.scrollY : scroller.scrollTop) > 0;
      if (now === scrolled) return;
      scrolled = now;
      header.classList.toggle('is-scrolled', now);
      MANTO.emit(header, 'scrolled', { scrolled: now });
    };
    scroller.addEventListener('scroll', render, { passive: true });
    render();
    return {
      refresh: render,
      destroy() { scroller.removeEventListener('scroll', render); header.classList.remove('is-scrolled'); },
    };
  };
})();
