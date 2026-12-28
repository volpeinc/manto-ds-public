// The only source of MANTO's version and release notes. package.json must match (npm run check).
window.CHANGELOG = {
  releases: [
    { version: '0.3.0', date: '2026-12-28', items: [
      { type: 'new', text: 'One app frame for every VOLPE app: header row and status bar, built by MANTO.shell.' },
      { type: 'new', text: 'Version tag opens this list, with a dot until you have read it.' },
      { type: 'fixed', text: 'Contrast audit and colour swatches read the right colours.' },
    ] },
    { version: '0.2.0', date: '2026-12-20', items: [
      { type: 'new', text: 'Sixteen touch and motion recipes.' },
      { type: 'better', text: 'Keyboard actions respond instantly, bounce only follows a drag.' },
    ] },
  ],
};
