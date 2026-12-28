MANTO_SECTION({
  id: 'pat-chart',
  html: `
    <h1 class="ds-headline">Line chart and routine</h1>
    <section class="ds-stack ds-stack--related"><div data-chart></div><div class="ds-cluster"><button type="button" class="ds-btn" data-empty aria-pressed="false">Empty</button></div></section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Steps</span>
      <div class="ds-steps-box"><ol class="ds-steps">${['Coat', 'Dry', 'Expose', 'Wash out', 'Print'].map((t, i) => `<li class="ds-steps__item"${i === 2 ? ' aria-current="step"' : ''}><span class="ds-steps__label">${t}</span></li>`).join('')}</ol></div>
      <div class="ds-cluster"><button type="button" class="ds-btn ds-btn--ghost" data-step="-1">Back</button><button type="button" class="ds-btn" data-step="1">Next</button></div>
    </section>
    <fieldset class="ds-checklist" data-checklist>
      <div class="ds-checklist__head"><span class="ds-label">Before the run</span><span class="ds-checklist__count" data-count role="status"></span></div>
      <ul class="ds-checklist__items">${['Degrease the screen', 'Mix the ink', 'Tape the edges', 'Check registration'].map((t, i) => `<li><label class="ds-checklist__item"><input type="checkbox" class="ds-check__box"${i ? '' : ' checked'}><span class="ds-checklist__text">${t}</span></label></li>`).join('')}</ul>
    </fieldset>
    <div class="ds-timer" data-countdown>
      <span class="ds-label">Exposure</span>
      <span class="ds-timer__time" role="timer"></span>
      <div class="ds-bar" role="progressbar" aria-label="Time left" aria-valuemin="0" aria-valuemax="100"><i></i></div>
      <div class="ds-timer__actions"><button type="button" class="ds-btn" data-timer="toggle">Start</button><button type="button" class="ds-btn ds-btn--ghost" data-timer="reset">Reset</button></div>
      <span class="ds-sr" role="status" data-timer-status></span>
    </div>
    <section class="ds-streak" data-streak>
      <div class="ds-streak__count"><span class="ds-streak__num"></span><span class="ds-small">days in a row</span></div>
      <ol class="ds-streak__days" aria-label="Last 14 days"></ol>
    </section>`,
  init(root) {
    const q = (s) => root.querySelector(s);
    const labels = ['1 Dec', '5 Dec', '9 Dec', '13 Dec', '17 Dec', '21 Dec', '25 Dec'];
    const data = { title: 'Training minutes', unit: 'min', labels, series: [
      { name: 'Strength', values: [30, 35, 32, 41, 45, 44, 52] },
      { name: 'Mobility', values: [12, 15, null, 18, 16, 22, 20] },
      { name: 'Conditioning', values: [20, 18, 24, 22, 28, 30, 27] },
    ] };
    const chart = MANTO.lineChart(q('[data-chart]'), data);
    q('[data-empty]').addEventListener('click', (e) => {
      const empty = e.currentTarget.getAttribute('aria-pressed') !== 'true';
      e.currentTarget.setAttribute('aria-pressed', String(empty));
      chart.update(empty ? { title: data.title } : data);
    });
    const steps = MANTO.steps(q('.ds-steps'));
    root.querySelectorAll('[data-step]').forEach((b) => b.addEventListener('click', () => steps.go(steps.index + Number(b.dataset.step))));
    MANTO.checklist(q('[data-checklist]'));
    MANTO.countdown(q('[data-countdown]'), { seconds: 90 });
    MANTO.streak(q('[data-streak]'), { days: Array.from({ length: 14 }, (_, i) => ({ label: `${12 + i} December`, done: ![3, 7, 13].includes(i) })) });
  },
});
