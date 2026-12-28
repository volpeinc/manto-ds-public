MANTO_SECTION({
  id: 'data',
  html: `
    <section class="ds-stack ds-stack--related"><span class="ds-label">Table: sticky head, sort, selection. Under 600px each row is a card</span>
      <div class="ds-table-wrap">
        <table class="ds-table" data-table-demo>
          <thead><tr>
            <th scope="col"><input type="checkbox" class="ds-check__box" data-select-all aria-label="Select all sessions"></th>
            <th scope="col" data-sort="text"><button class="ds-table__sort" type="button">Session</button></th>
            <th scope="col" data-sort="text"><button class="ds-table__sort" type="button">Date</button></th>
            <th scope="col" class="ds-table__num" data-sort="number"><button class="ds-table__sort" type="button">Minutes</button></th>
            <th scope="col" class="ds-table__num" data-sort="number"><button class="ds-table__sort" type="button">Sets</button></th>
            <th scope="col" data-sort="text"><button class="ds-table__sort" type="button">Code</button></th>
            <th scope="col">Status</th>
            <th scope="col" class="ds-table__actions"><span class="ds-small">Actions</span></th>
          </tr></thead>
          <tbody>
            <tr class="ds-table__group"><th colspan="8" scope="rowgroup">December</th></tr>
            <tr data-row><td class="ds-table__select" data-label="Select"><input type="checkbox" class="ds-check__box" data-select aria-label="Select Strength A"></td><td data-label="Session">Strength A</td><td class="ds-table__date" data-label="Date">2026-12-20</td><td class="ds-table__num" data-label="Minutes" data-value="45"><span><span>45</span><span class="ds-table__unit">min</span></span></td><td class="ds-table__num" data-label="Sets">5</td><td class="ds-table__code" data-label="Code">SA-01</td><td class="ds-table__status" data-label="Status"><span class="ds-chip ds-chip--ok"><span class="ds-pip ds-pip--ok"></span>Done</span></td><td class="ds-table__actions" data-label="Actions"><button class="ds-btn ds-btn--ghost" type="button">Open</button></td></tr>
            <tr data-row><td class="ds-table__select" data-label="Select"><input type="checkbox" class="ds-check__box" data-select aria-label="Select Mobility"></td><td data-label="Session">Mobility</td><td class="ds-table__date" data-label="Date">2026-12-22</td><td class="ds-table__num" data-label="Minutes" data-value="20"><span><span>20</span><span class="ds-table__unit">min</span></span></td><td class="ds-table__num" data-label="Sets">3</td><td class="ds-table__code" data-label="Code">MB-02</td><td class="ds-table__status" data-label="Status"><span class="ds-chip ds-chip--warn"><span class="ds-pip ds-pip--warn"></span>Partial</span></td><td class="ds-table__actions" data-label="Actions"><button class="ds-btn ds-btn--ghost" type="button">Open</button></td></tr>
            <tr data-row><td class="ds-table__select" data-label="Select"><input type="checkbox" class="ds-check__box" data-select aria-label="Select Strength B"></td><td data-label="Session">Strength B</td><td class="ds-table__date" data-label="Date">2026-12-24</td><td class="ds-table__num" data-label="Minutes" data-value="50"><span><span>50</span><span class="ds-table__unit">min</span></span></td><td class="ds-table__num" data-label="Sets">6</td><td class="ds-table__code" data-label="Code">SB-03</td><td class="ds-table__status" data-label="Status"><span class="ds-chip ds-chip--err"><span class="ds-pip ds-pip--err"></span>Missed</span></td><td class="ds-table__actions" data-label="Actions"><button class="ds-btn ds-btn--ghost" type="button">Open</button></td></tr>
          </tbody>
          <tfoot><tr class="ds-table__total"><td colspan="3" data-label="Total">Total</td><td class="ds-table__num" data-label="Minutes"><span><span>115</span><span class="ds-table__unit">min</span></span></td><td class="ds-table__num" data-label="Sets">14</td><td colspan="3"></td></tr></tfoot>
        </table>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Densities, empty and loading rows</span>
      <div class="ds-table-wrap">
        <table class="ds-table ds-table--dense" aria-busy="true">
          <thead><tr><th scope="col">Item</th><th scope="col" class="ds-table__num">Count</th></tr></thead>
          <tbody>
            <tr><td colspan="2"><span class="ds-table__skeleton" aria-hidden="true"></span></td></tr>
            <tr><td colspan="2"><span class="ds-table__skeleton" aria-hidden="true"></span></td></tr>
          </tbody>
        </table>
      </div>
      <div class="ds-table-wrap">
        <table class="ds-table">
          <thead><tr><th scope="col">Item</th><th scope="col" class="ds-table__num">Count</th></tr></thead>
          <tbody><tr class="ds-table__empty"><td colspan="2">No sessions yet</td></tr></tbody>
        </table>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">List row anatomy: lead, title, meta, trail, actions</span>
      <div class="ds-list">
        <div class="ds-listrow"><span class="ds-listrow__lead"><span class="ds-pip ds-pip--ok" aria-hidden="true"></span></span><span class="ds-listrow__main"><span class="ds-listrow__title">Strength A</span><span class="ds-listrow__meta">Mon 20 Dec, 45 min</span></span><span class="ds-listrow__trail">5 sets</span><span class="ds-listrow__actions"><button class="ds-btn ds-btn--ghost" type="button">Edit</button></span></div>
        <div class="ds-listrow ds-listrow--dense"><span class="ds-listrow__main"><span class="ds-listrow__title">Mobility, dense</span></span><span class="ds-listrow__trail">3 sets</span></div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Chips: status, filter, removable input, action, count</span>
      <div class="ds-chips">
        <span class="ds-chip ds-chip--ok"><span class="ds-pip ds-pip--ok"></span>Done</span>
        <button class="ds-chip is-on" type="button" aria-pressed="true">This week</button>
        <span class="ds-chip">Strength<button class="ds-chip__remove" type="button" aria-label="Remove Strength"><span aria-hidden="true">×</span></button></span>
        <button class="ds-chip ds-chip--action" type="button">Add session</button>
        <span class="ds-chip ds-chip--count">Sessions<span class="ds-badge">12</span></span>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Bar list: fixed series order</span>
      <div class="ds-bars">
        <div class="ds-bars__row"><span class="ds-bars__label">Strength</span><span class="ds-bars__track"><span class="ds-bars__fill" style="--ds-value: 62%"></span></span><span class="ds-bars__value">62%</span></div>
        <div class="ds-bars__row"><span class="ds-bars__label">Mobility</span><span class="ds-bars__track"><span class="ds-bars__fill" style="--ds-value: 24%"></span></span><span class="ds-bars__value">24%</span></div>
        <div class="ds-bars__row"><span class="ds-bars__label">Rest</span><span class="ds-bars__track"><span class="ds-bars__fill" style="--ds-value: 14%"></span></span><span class="ds-bars__value">14%</span></div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Sparkline: first series colour</span>
      <svg class="ds-spark" viewBox="0 0 120 40" preserveAspectRatio="none" role="img" aria-label="Minutes per week, rising">
        <polyline class="ds-spark__line" points="0,32 20,28 40,30 60,18 80,20 100,8 120,6"/>
      </svg></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Sparkline: level from data-v</span>
      <span class="ds-spark" aria-label="Sessions, rising"><i data-v="0"></i><i data-v="30"></i><i data-v="55"></i><i data-v="40"></i><i data-v="80"></i><i data-v="100"></i></span></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Gauge: cells are the children</span>
      <div class="ds-gauge"><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i class="on"></i><i></i><i></i><i></i></div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Bar list: single series</span>
      <div class="ds-bars ds-bars--single">
        <div class="ds-bars__row"><span class="ds-bars__label">Week 1</span><span class="ds-bars__track"><span class="ds-bars__fill" style="--ds-value: 40%"></span></span><span class="ds-bars__value">40%</span></div>
        <div class="ds-bars__row"><span class="ds-bars__label">Week 2</span><span class="ds-bars__track"><span class="ds-bars__fill" style="--ds-value: 75%"></span></span><span class="ds-bars__value">75%</span></div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Card row and wrapping meta</span>
      <div class="ds-card ds-card--row"><span class="ds-title">Pull day A</span><span class="ds-small">4 sets, 32 min</span></div>
      <div class="ds-listrow"><span class="ds-listrow__main"><span class="ds-listrow__title">Weighted pull-up</span><span class="ds-listrow__meta ds-listrow__meta--wrap">Last time 3 x 7 at 12.5 kg, PR at 14 kg, logged on the Tuesday session after the rest week</span></span></div></section>`,
  init(root) {
    const el = root.querySelector('[data-table-demo]');
    const table = MANTO.table(el);
    return () => table.destroy();
  },
});
