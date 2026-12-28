MANTO_SECTION({
  id: 'furniture',
  html: `
    <section class="ds-stack ds-stack--related"><span class="ds-label">Page header: title, facts, one primary action</span>
      <header class="ds-pagehead">
        <div class="ds-pagehead__top">
          <h1 class="ds-headline">Training log</h1>
          <div class="ds-pagehead__facts"><span>12 sessions</span><span>3 weeks</span><span>Last on 20 Dec</span></div>
        </div>
        <div class="ds-pagehead__actions">
          <button class="ds-btn ds-btn--ghost" type="button">Export</button>
          <button class="ds-btn ds-btn--primary" type="button">New session</button>
        </div>
      </header></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Figure strip: 2 columns on a phone, one row when wide</span>
      <div class="ds-figures">
        <div class="ds-figure"><span class="ds-num ds-num--md">12</span><span class="ds-figure__label">Sessions</span><span class="ds-figure__delta is-up">+3 on last week</span></div>
        <div class="ds-figure"><span class="ds-num ds-num--md">340</span><span class="ds-figure__label">Minutes</span><span class="ds-figure__delta is-up">+48</span></div>
        <div class="ds-figure"><span class="ds-num ds-num--md">58</span><span class="ds-figure__label">Sets</span><span class="ds-figure__delta is-down">-4</span></div>
        <div class="ds-figure"><span class="ds-num ds-num--md">4</span><span class="ds-figure__label">Day streak</span><span class="ds-figure__delta">Best 9</span></div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Tabs: primary pill, then a quieter second level</span>
      <div class="ds-stack ds-stack--tight">
        <div class="ds-tabs" role="tablist" aria-label="Sections" data-tabs-demo>
          <button class="ds-tab" role="tab" aria-selected="true" tabindex="0">Log</button>
          <button class="ds-tab" role="tab" aria-selected="false" tabindex="-1">Plan</button>
          <button class="ds-tab" role="tab" aria-selected="false" tabindex="-1">Stats</button>
        </div>
        <div class="ds-subtabs" role="group" aria-label="Period">
          <button class="ds-subtab" type="button" aria-current="true">Week</button>
          <button class="ds-subtab" type="button">Month</button>
          <button class="ds-subtab" type="button">Year</button>
        </div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Card head and foot</span>
      <div class="ds-card">
        <div class="ds-card__head"><span class="ds-title">This week</span><span class="ds-small">4 sessions</span></div>
        <p class="ds-body">Two strength days, one mobility day, one rest day.</p>
        <div class="ds-card__foot"><span class="ds-small">Updated 28 Dec</span><button class="ds-btn ds-btn--ghost" type="button">Details</button></div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Section head and filter bar attached to its list</span>
      <div class="ds-sechead"><span class="ds-label ds-sechead__title">Sessions</span><button class="ds-btn ds-btn--ghost" type="button">All</button></div>
      <div class="ds-filter">
        <div class="ds-filterbar">
          <input class="ds-field" type="search" aria-label="Search sessions" placeholder="Search" enterkeyhint="search">
          <button class="ds-chip is-on" type="button" aria-pressed="true">This week</button>
          <button class="ds-chip" type="button" aria-pressed="false">Mobility</button>
        </div>
        <div class="ds-list">
          <div class="ds-listrow"><span class="ds-listrow__main"><span class="ds-listrow__title">Strength A</span><span class="ds-listrow__meta">Mon, 45 min</span></span><span class="ds-listrow__trail">5 sets</span></div>
          <div class="ds-listrow"><span class="ds-listrow__main"><span class="ds-listrow__title">Mobility</span><span class="ds-listrow__meta">Wed, 20 min</span></span><span class="ds-listrow__trail">3 sets</span></div>
        </div>
      </div></section>

    <section class="ds-stack ds-stack--related"><span class="ds-label">Launcher tiles</span>
      <div class="ds-launcher">
        <button class="ds-tile" type="button"><svg class="ds-tile__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h10"/></svg>Log</button>
        <button class="ds-tile" type="button"><svg class="ds-tile__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="16" height="16"/></svg>Plan</button>
        <button class="ds-tile" type="button"><svg class="ds-tile__icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="12" cy="12" r="8"/></svg>Stats</button>
      </div></section>`,
  init(root) {
    const tabs = root.querySelector('[data-tabs-demo]');
    const pill = MANTO.tabIndicator(tabs, { index: 0 });
    root.querySelectorAll('.ds-subtab').forEach((b) => b.addEventListener('click', () => {
      root.querySelectorAll('.ds-subtab').forEach((o) => o.setAttribute('aria-current', String(o === b)));
    }));
    return () => pill.destroy();
  },
});
