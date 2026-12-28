// place: the one sanctioned way for script to position or size something at runtime (DESIGN.md, No inline style).
// It writes individual transform properties through the CSSOM, never a style attribute in markup.
//   MANTO.place(el, { x, y, scale, rotate })   px, px, ratio, degrees. Omit a key to leave it, pass null to clear it.
//   MANTO.level(el, 0..100)                    a fill level, same as data-v but continuous.
(() => {
  const M = (window.MANTO = window.MANTO || {});
  const px = (n) => `${Math.round(n * 100) / 100}px`;
  M.place = (el, { x, y, scale, rotate } = {}) => {
    if (x !== undefined || y !== undefined) el.style.translate = x === null && y === null ? '' : `${px(x || 0)} ${px(y || 0)}`;
    if (scale !== undefined) el.style.scale = scale === null ? '' : String(scale);
    if (rotate !== undefined) el.style.rotate = rotate === null ? '' : `${rotate}deg`;
  };
  M.level = (el, n) => {
    const v = Math.max(0, Math.min(100, Number(n) || 0));
    el.style.setProperty('--v', v);
    el.style.setProperty('--ds-value', `${v}%`);
  };
})();
