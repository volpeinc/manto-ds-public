// MANTO recipe: scroll-header. A large title collapses into a compact bar as content scrolls.
// MANTO.scrollHeader(bar, { large, scroller, range }):
//   bar       the compact bar plate, position: sticky at the top of the scroller, fixed height.
//   large     the large title in the content flow, just below the bar's natural place.
//   scroller  window (default) or the scrolling element.
//   range     scroll distance over which the collapse runs (default: the large title's height).
// Mechanical motion, transform only, never half-transparent. The large title scales down as it
// travels under the solid bar plate, which slides down and locks at the top edge.
// Reduced motion snaps cleanly at the midpoint.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  const SHRINK = 0.22; // the large title compresses to 78% scale as it tucks under the bar

  MANTO.scrollHeader = (bar, opts = {}) => {
    const large = typeof opts.large === 'string' ? document.querySelector(opts.large)
      : opts.large || bar.parentElement.querySelector('.ds-scroll-header__large');
    if (!large) throw new Error('MANTO.scrollHeader: no large title found');

    const scroller = opts.scroller || window;
    const read = () => (scroller === window ? window.scrollY : scroller.scrollTop);

    let range = opts.range ?? large.offsetHeight, barH = bar.offsetHeight, collapsed = false, raf = 0;

    const render = () => {
      raf = 0;
      const y = Math.max(0, read());
      const raw = range > 0 ? Math.min(1, y / range) : 1;
      const p = MANTO.reduced() ? (raw >= 0.5 ? 1 : 0) : raw;

      // Solid mechanical motion: large title compresses as it recedes; bar plate slides down and locks.
      large.style.transform = `translate3d(0, 0, 0) scale(${1 - SHRINK * p})`;
      large.style.pointerEvents = p >= 1 ? 'none' : '';
      large.setAttribute('aria-hidden', p >= 1 ? 'true' : 'false');

      const park = barH + 2; // clear border/hairline above the scrollport edge at p = 0
      bar.style.transform = `translate3d(0, ${-(1 - p) * park}px, 0)`;
      bar.style.pointerEvents = p >= 1 ? '' : 'none';
      bar.setAttribute('aria-hidden', p < 1 ? 'true' : 'false');

      const now = p >= 1;
      if (now !== collapsed) {
        collapsed = now;
        bar.classList.toggle('is-collapsed', now);
        MANTO.emit(bar, 'collapse', { collapsed: now });
      }
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(render); };

    const measure = () => {
      if (opts.range == null) range = large.offsetHeight;
      barH = bar.offsetHeight;
      render();
    };

    const target = scroller;
    target.addEventListener('scroll', schedule, { passive: true });
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    if (ro) { ro.observe(large); ro.observe(bar); }
    measure();

    return {
      refresh: measure,
      destroy() {
        target.removeEventListener('scroll', schedule);
        ro && ro.disconnect();
        cancelAnimationFrame(raf);
        large.style.transform = '';
        large.style.pointerEvents = '';
        large.removeAttribute('aria-hidden');
        bar.style.transform = '';
        bar.style.pointerEvents = '';
        bar.removeAttribute('aria-hidden');
        bar.classList.remove('is-collapsed');
      },
    };
  };
})();
