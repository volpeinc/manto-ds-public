MANTO_SECTION({
  id: 'pat-cal',
  html: `
    <h1 class="ds-headline">Calendar</h1>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Month grid and day agenda</span>
      <div class="ds-split">
        <div data-cal-month></div>
        <div data-cal-agenda></div>
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Week strip</span>
      <div data-cal-week></div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Date picker</span>
      <div class="ds-datepicker">
        <div class="ds-formfield">
          <label class="ds-formfield__label" for="pat-cal-input">Session date</label>
          <input class="ds-input" id="pat-cal-input" type="text" readonly value="2026-12-28" data-cal-input>
        </div>
        <div data-cal-picker></div>
      </div>
    </section>
  `,
  init(root) {
    if (!window.MANTO?.calendar) return () => {};
    const events = {
      '2026-12-26': [{ time: '09:30', title: 'Pull day B', meta: '46 min, rings' }],
      '2026-12-28': [
        { time: '08:00', title: 'Push day A', meta: '4 sets ring dips, pike push-ups' },
        { time: '18:30', title: 'Mobility session', meta: '20 min shoulders and hips' },
      ],
      '2026-12-30': [{ time: '10:00', title: 'Screen exposure test', meta: '120T mesh wedge' }],
    };
    const m = MANTO.calendar(root.querySelector('[data-cal-month]'), {
      today: '2026-12-28',
      value: '2026-12-28',
      events,
      agenda: root.querySelector('[data-cal-agenda]'),
    });
    const w = MANTO.calendar(root.querySelector('[data-cal-week]'), {
      view: 'week',
      today: '2026-12-28',
      value: '2026-12-28',
      events,
    });
    const p = MANTO.calendar(root.querySelector('[data-cal-picker]'), {
      today: '2026-12-28',
      value: '2026-12-28',
      marks: ['2026-12-26', '2026-12-28', '2026-12-30'],
      input: root.querySelector('[data-cal-input]'),
    });
    return () => { m.destroy(); w.destroy(); p.destroy(); };
  },
});
