MANTO_DOCS({
  id: 'button-progress',
  title: 'Button progress',
  rule: 'The wait happens where the press happened: the button is the bar.',
  hint: 'Tap, click or press Enter. It turns back by itself.',
  html: `<button type="button" data-target>Sync sessions</button>`,
  init(root) {
    return MANTO.buttonProgress(root.querySelector('[data-target]'), {
      doneLabel: 'Synced',
      run: (report) => new Promise((done) => {
        const steps = [0.15, 0.4, 0.55, 0.85, 1];
        const next = () => { if (!steps.length) return done(); report(steps.shift()); setTimeout(next, 420); };
        next();
      }),
    });
  },
});
