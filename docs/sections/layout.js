MANTO_SECTION({
  id: 'layout',
  html: `
    <h1 class="ds-headline">Layout and composition</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Main and aside: side by side when wide, stacked on a phone</span>
      <div class="ds-split"><div class="ds-card"><h2 class="ds-title">Main</h2><p class="ds-body">The reason for the screen.</p></div><div class="ds-card"><h2 class="ds-title">Aside</h2><p class="ds-body">Supporting facts.</p></div></div></section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Equal cards</span>
      <div class="ds-autogrid">${['One', 'Two', 'Three', 'Four'].map((n) => `<div class="ds-card"><h3 class="ds-title">${n}</h3></div>`).join('')}</div></section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Gaps by relationship</span>
      <div class="ds-stack ds-stack--tight">${[['inline', 4, 'icon and label'], ['control', 8, 'buttons, chips'], ['related', 12, 'label and field'], ['group', 16, 'groups in a card'], ['region', 24, 'page regions'], ['section', 40, 'long page sections']].map(([n, px, use]) => `<div class="ds-cluster"><span class="ds-chip">${n}</span><span class="ds-num">${px}</span><span class="ds-small">${use}</span></div>`).join('')}</div></section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Workspace: dock, stage, inspector</span>
      <div class="ds-workspace"><div class="ds-workspace__grid"><div class="ds-workspace__dock ds-small">Dock</div><div class="ds-workspace__stage ds-body">Stage</div><div class="ds-workspace__inspector ds-small">Inspector</div></div></div></section>`,
});
