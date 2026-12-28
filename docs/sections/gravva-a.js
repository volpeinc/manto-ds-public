MANTO_SECTION({
  id: 'gravva-a',
  html: `
    <h1 class="ds-headline">Gravva parts</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Buttons: clamped label, warn, bare icon</span>
      <div class="ds-cluster">
        <button type="button" class="ds-btn"><span class="ds-btn__label">Start</span></button>
        <button type="button" class="ds-btn"><span class="ds-btn__label">Start the full upper body session with rings and weighted dips</span></button>
        <button type="button" class="ds-btn ds-btn--warn">Resume</button>
        <button type="button" class="ds-btn ds-btn--warn" disabled>Resume</button>
        <button type="button" class="ds-btn ds-btn--icon ds-btn--bare" aria-label="Edit">&#9998;</button>
        <button type="button" class="ds-btn ds-btn--icon ds-btn--bare" aria-label="Edit" disabled>&#9998;</button>
      </div>
      <button type="button" class="ds-btn ds-btn--primary ds-btn--warn"><span class="ds-btn__label">Resume session</span></button>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Scrolling chips and sub-tabs</span>
      <div class="ds-chips ds-chips--scroll" role="group" aria-label="Period" data-pick data-keep>${['Week', 'Month', 'Quarter', 'Six months', 'Year', 'Since the start', 'Custom range'].map((t, i) => `<button type="button" class="ds-chip${i === 5 ? ' is-on' : ''}" aria-pressed="${i === 5}">${t}</button>`).join('')}</div>
      <div class="ds-seg ds-seg--sub ds-seg--scroll" role="group" aria-label="View" data-pick><button type="button" class="ds-seg__opt is-on" aria-pressed="true">Volume</button><button type="button" class="ds-seg__opt" aria-pressed="false">Reps</button><button type="button" class="ds-seg__opt" aria-pressed="false">Time</button><button type="button" class="ds-seg__opt" aria-pressed="false">Personal records</button><button type="button" class="ds-seg__opt" aria-pressed="false">Body weight</button></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">List: header with icon, danger row, staggered entrance</span>
      <div class="ds-list ds-enter-list" data-list>
        <div class="ds-listrow ds-listrow--header"><span class="ds-listrow__lead" aria-hidden="true">&#9638;</span><span class="ds-listrow__main"><h2 class="ds-listrow__title">Pull</h2></span></div>
        ${['Pull up', 'Ring row', 'Chin up', 'Front lever', 'Face pull', 'Dead hang'].map((n) => `<button type="button" class="ds-listrow"><span class="ds-listrow__lead" aria-hidden="true">&#8226;</span><span class="ds-listrow__main"><span class="ds-listrow__title">${n}</span></span></button>`).join('')}
        <button type="button" class="ds-listrow ds-listrow--danger"><span class="ds-listrow__lead" aria-hidden="true">&times;</span><span class="ds-listrow__main"><span class="ds-listrow__title">Remove group</span></span></button>
      </div>
      <button type="button" class="ds-btn" data-replay>Replay</button>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Cards: press and resume</span>
      <div class="ds-autogrid">
        <button type="button" class="ds-card ds-card--press"><span class="ds-title">Rings A</span><span class="ds-small">6 exercises</span></button>
        <button type="button" class="ds-card ds-card--press ds-card--resume"><span class="ds-title">Rings B</span><span class="ds-small">Unfinished, 3 of 6</span></button>
      </div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Bars: warn and wash</span>
      <div class="ds-bar ds-bar--warn" role="progressbar" aria-label="Rest" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100"><i style="--v:80"></i></div>
      <div class="ds-bar ds-bar--wash"><i style="--v:45" role="progressbar" aria-label="Rest elapsed" aria-valuenow="45" aria-valuemin="0" aria-valuemax="100"></i><span>Rest</span><span class="ds-num">1:12</span></div>
      <div class="ds-bar ds-bar--wash ds-bar--warn"><i style="--v:90" role="progressbar" aria-label="Rest elapsed" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100"></i><span>Nearly done</span><span class="ds-num">0:10</span></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Empty: error</span>
      <div class="ds-empty ds-empty--err" role="alert"><h2 class="ds-empty__title">Crew did not load</h2><p class="ds-small">The server did not answer.</p><button type="button" class="ds-btn">Retry</button></div>
    </section>`,
  init(root) {
    root.querySelectorAll('[data-pick]').forEach((group) => group.addEventListener('click', (e) => {
      const picked = e.target.closest('button');
      if (!picked) return;
      group.querySelectorAll('button').forEach((b) => { b.classList.toggle('is-on', b === picked); b.setAttribute('aria-pressed', String(b === picked)); });
    }));
    MANTO.keepSelected(root.querySelector('[data-keep]'));
    const list = root.querySelector('[data-list]');
    root.querySelector('[data-replay]').addEventListener('click', (e) => {
      list.classList.remove('ds-enter-list');
      list.classList.toggle('is-instant', e.detail === 0);
      void list.offsetWidth; // restart the animation
      list.classList.add('ds-enter-list');
    });
  },
});
