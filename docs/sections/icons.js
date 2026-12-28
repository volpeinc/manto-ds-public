MANTO_SECTION({
  id: 'icons',
  html: `
    <h1 class="ds-headline">Icons and state layer</h1>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">Icon sizes bound to control height</span>
      <div class="ds-cluster">
        ${[
          ['16px', 'ds-icon--16', 'var(--size-control-sm)', 'Compact control (32px)'],
          ['24px', 'ds-icon--24', 'var(--size-control)', 'Standard control (44px)'],
          ['48px', 'ds-icon--48', 'var(--size-control-lg)', 'Large control (56px)'],
        ].map(([px, cls, h, label]) => `
          <div class="ds-card ds-cluster" style="min-height:${h}">
            <svg class="ds-icon ${cls}" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6" stroke="currentColor" stroke-width="1.5"/>
              <path d="M15 15l5.5 5.5" stroke="var(--ac)" stroke-width="1.8"/>
            </svg>
            <div class="ds-stack ds-stack--tight">
              <span class="ds-title">${px}</span>
              <span class="ds-small">${label}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </section>
    <section class="ds-stack ds-stack--related">
      <span class="ds-label">State layer (.ds-state) across surfaces</span>
      <div class="ds-stack ds-stack--tight">
        ${[
          ['Ground (bg)', 'var(--bg)', 'var(--tp)'],
          ['Surface 1 (s1)', 'var(--s1)', 'var(--tp)'],
          ['Surface 2 (s2)', 'var(--s2)', 'var(--tp)'],
          ['Accent (ac)', 'var(--ac)', 'var(--ac-text)'],
        ].map(([name, bg, fg]) => `
          <div class="ds-stack ds-stack--tight" style="background:${bg};color:${fg};padding:var(--space-related);border:var(--border-hairline) solid var(--line);border-radius:var(--r)">
            <span class="ds-label" style="color:inherit">${name}</span>
            <div class="ds-cluster">
              ${[
                ['Rest', ''],
                ['Hover', 'is-hovered'],
                ['Pressed', 'is-pressed'],
                ['Selected', 'is-selected'],
                ['Dragged', 'is-dragged'],
                ['Focus', 'is-focused'],
                ['Disabled', 'is-disabled'],
              ].map(([st, mod]) => `
                <button type="button" class="ds-state ${mod}" ${mod === 'is-disabled' ? 'disabled' : ''} style="min-height:var(--size-ctl);padding:0 var(--space-related);background:transparent;color:inherit;border:var(--border-hairline) solid currentColor;border-radius:var(--r-sm);font:inherit;cursor:pointer">${st}</button>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>
  `,
});
