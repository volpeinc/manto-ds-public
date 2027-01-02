MANTO_DOCS({
  id: 'toggle',
  title: 'Toggle',
  rule: 'The thumb tracks the finger 1:1, stretches along its travel and while pressed, and springs back round as it lands.',
  hint: 'Tap the switch, or drag the thumb past halfway or flick it. Tab to it and press Space or Enter.',
  html: `
    <div class="ds-row-flex">
      <label class="ds-body" id="toggle-label">Notifications</label>
      <button class="ds-toggle" aria-labelledby="toggle-label" data-toggle-demo>
        <span class="ds-toggle__thumb"></span>
      </button>
    </div>
    <div class="ds-row-flex">
      <span class="ds-body">Small and extra small</span>
      <button class="ds-toggle ds-toggle--sm" aria-label="Small toggle" data-toggle-size><span class="ds-toggle__thumb"></span></button>
      <button class="ds-toggle ds-toggle--xs" aria-label="Extra small toggle" data-toggle-size><span class="ds-toggle__thumb"></span></button>
    </div>
    <p class="ds-small" data-toggle-status aria-live="polite">Off</p>
  `,
  init(root) {
    const el = root.querySelector('[data-toggle-demo]');
    const status = root.querySelector('[data-toggle-status]');
    const demo = MANTO.toggle(el, { checked: false });
    el.addEventListener('ds:change', (e) => {
      status.textContent = e.detail.checked ? 'On' : 'Off';
    });
    const sized = [...root.querySelectorAll('[data-toggle-size]')].map((b) => MANTO.toggle(b, { checked: true }));
    return () => [demo, ...sized].forEach((t) => t.destroy());
  },
});
