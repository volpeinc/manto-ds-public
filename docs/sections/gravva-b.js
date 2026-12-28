MANTO_SECTION({
  id: 'gravva-b',
  html: `
    <h1 class="ds-headline">Overlays and chrome</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Notice with actions</span>
      <div class="ds-notice ds-notice--warn" role="status"><span class="ds-notice__text">Body reminder: log today's session.</span>
        <div class="ds-notice__actions"><button type="button" class="ds-btn ds-btn--primary">Log</button><button type="button" class="ds-btn ds-btn--ghost">Later</button></div></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Dialogs</span>
      <div class="ds-cluster"><button type="button" class="ds-btn" data-open="gb-top">Top dialog</button><button type="button" class="ds-btn" data-open="gb-plain">Bottom dialog</button></div>
      <dialog class="ds-dialog ds-dialog--top" id="gb-top" aria-labelledby="gb-top-t">
        <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="gb-top-t">Rename plan</h2><button type="button" class="ds-dialog__close ds-btn ds-btn--ghost" data-ds-close aria-label="Close">&times;</button></div>
        <div class="ds-dialog__body"><label class="ds-formfield"><span class="ds-formfield__label">Name</span><input class="ds-input" type="text" value="Pull day A"></label></div>
        <div class="ds-dialog__actions"><button type="button" class="ds-btn ds-btn--primary" data-ds-close>Save</button></div>
      </dialog>
      <dialog class="ds-dialog" id="gb-plain" aria-labelledby="gb-plain-t">
        <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="gb-plain-t">Discard changes?</h2><button type="button" class="ds-dialog__close ds-btn ds-btn--ghost" data-ds-close aria-label="Close">&times;</button></div>
        <div class="ds-dialog__body"><p class="ds-body">The plan has unsaved sets.</p></div>
        <div class="ds-dialog__actions"><button type="button" class="ds-btn ds-btn--ghost" data-ds-close>Keep editing</button><button type="button" class="ds-btn ds-btn--primary" data-ds-close>Discard</button></div>
      </dialog>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Badge tones: alert, neutral, muted, ok</span>
      <div class="ds-cluster"><span class="ds-badge">3</span><span class="ds-badge ds-badge--neutral">12</span><span class="ds-badge ds-badge--muted">0</span><span class="ds-badge ds-badge--ok">5</span></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Actions inside the dialog body</span>
      <button type="button" class="ds-btn" data-open="gb-body">Open</button>
      <dialog class="ds-dialog" id="gb-body" aria-labelledby="gb-body-t">
        <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="gb-body-t">Log weight</h2><button type="button" class="ds-dialog__close ds-btn ds-btn--ghost" data-ds-close aria-label="Close">&times;</button></div>
        <div class="ds-dialog__body"><form class="ds-stack" method="dialog"><label class="ds-formfield"><span class="ds-formfield__label">Kilograms</span><input class="ds-input" type="text" inputmode="decimal" value="72"></label><div class="ds-dialog__actions"><button class="ds-btn ds-btn--primary">Save</button></div></form></div>
      </dialog>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Tab bar with badges</span>
      <nav class="ds-nav ds-nav--flush" aria-label="Sections">
        <a class="ds-nav__item ds-nav__item--feature is-on" href="#gravva-b"><span class="ds-nav__icon">&#9632;</span><span class="ds-nav__label">Workout</span></a>
        <a class="ds-nav__item" href="#gravva-b"><span class="ds-nav__icon">&#9776;<span class="ds-nav__badge">3</span></span><span class="ds-nav__label">Plans</span></a>
        <a class="ds-nav__item" href="#gravva-b"><span class="ds-nav__icon">&#9700;<span class="ds-nav__badge ds-nav__badge--dot" aria-label="new"></span></span><span class="ds-nav__label">History</span></a>
      </nav>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Sign in</span>
      <form class="ds-signin ds-form" onsubmit="return false">
        <h2 class="ds-signin__title">Sign in</h2>
        <div class="ds-signin__oauth"><button type="button" class="ds-btn">Continue with Google</button><button type="button" class="ds-btn">Continue with Apple</button></div>
        <div class="ds-signin__divider">or</div>
        <label class="ds-formfield"><span class="ds-formfield__label">Email</span><input class="ds-input" type="email" autocomplete="email"></label>
        <button type="submit" class="ds-btn ds-btn--primary">Send link</button>
      </form>
    </section>
  `,
  init(root) {
    for (const key of ['gb-top', 'gb-plain', 'gb-body']) {
      MANTO.dialog(root.querySelector(`#${key}`), { trigger: root.querySelector(`[data-open="${key}"]`) });
    }
  },
});
