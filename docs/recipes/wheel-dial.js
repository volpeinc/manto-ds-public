MANTO_DOCS({
  id: 'wheel-dial',
  title: 'Wheel dial',
  rule: 'A wheel is an object: it turns, carries momentum and clicks into its detents.',
  hint: 'Drag or fling. Mouse wheel turns one notch. Focus and use the arrows, Page keys, Home, End.',
  html: `<div data-weight></div><div data-reps></div>`,
  init(root) {
    const weight = MANTO.wheelDial(root.querySelector('[data-weight]'), { label: 'Added weight in kg', items: Array.from({ length: 81 }, (_, i) => (i / 2).toFixed(1)), index: 25 });
    const reps = MANTO.wheelDial(root.querySelector('[data-reps]'), { label: 'Reps', axis: 'x', items: Array.from({ length: 30 }, (_, i) => String(i + 1)), index: 7 });
    return { destroy: () => { weight.destroy(); reps.destroy(); } };
  },
});
