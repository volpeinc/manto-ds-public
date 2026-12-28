// liquid-fill: a boolean button that fills with colour like a glass. State lives in aria-pressed.
// The surface is a flat line: the fill rises as one solid level, with no waves.
// opts: { onChange(pressed) }.
(() => {
  const MANTO = (window.MANTO = window.MANTO || {});
  MANTO.liquidFill = (el, { onChange } = {}) => {
    el.classList.add('ds-liquid', 'ds-fillbtn');
    if (!el.hasAttribute('aria-pressed')) el.setAttribute('aria-pressed', 'false');
    const label = document.createElement('span');
    label.className = 'ds-fillbtn__label';
    label.append(...el.childNodes);
    const glass = document.createElement('span');
    glass.className = 'ds-fillbtn__level';
    glass.setAttribute('aria-hidden', 'true');
    el.append(glass, label);
    const click = () => {
      const pressed = el.getAttribute('aria-pressed') !== 'true';
      el.setAttribute('aria-pressed', String(pressed));
      MANTO.haptic(pressed ? 'success' : 'tap');
      onChange && onChange(pressed);
      MANTO.emit(el, 'change', { pressed });
    };
    el.addEventListener('click', click);
    return {
      destroy: () => {
        el.removeEventListener('click', click);
        glass.remove();
        el.append(...label.childNodes);
        label.remove();
        el.classList.remove('ds-liquid', 'ds-fillbtn');
      },
    };
  };
})();
