MANTO_SECTION({
  id: 'overlays',
  html: `
    <h1 class="ds-headline">Overlays</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Dialog and drawer: sheets on a phone</span>
      <div class="ds-cluster"><button type="button" class="ds-btn" data-open="dialog">Dialog</button><button type="button" class="ds-btn" data-open="named">Dialog with field</button><button type="button" class="ds-btn" data-open="drawer">Drawer</button></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Menu, tooltip, palette</span>
      <div class="ds-cluster">
        <button type="button" class="ds-btn" data-menu>More</button>
        <button type="button" class="ds-btn ds-btn--icon" aria-label="Duplicate" data-ds-tip="Duplicate">&#10697;</button>
        <button type="button" class="ds-btn ds-btn--icon" aria-label="Export" data-ds-tip="Export">&#8613;</button>
        <button type="button" class="ds-btn" data-palette>Search commands</button>
        <button type="button" class="ds-avatar" aria-label="Account" data-user>AB</button>
      </div>
      <p class="ds-small" role="status" data-out></p>
    </section>
    <div class="ds-menu" id="ov-menu"><div class="ds-menu__list" role="menu" aria-label="More">
      <button type="button" role="menuitem" tabindex="-1" class="ds-menu__item">Rename</button>
      <button type="button" role="menuitem" tabindex="-1" class="ds-menu__item">Duplicate</button>
      <button type="button" role="menuitem" tabindex="-1" class="ds-menu__item" disabled>Archive</button>
      <button type="button" role="menuitem" tabindex="-1" class="ds-menu__item ds-menu__item--danger">Delete</button>
    </div></div>
    <dialog class="ds-dialog" id="ov-dialog" aria-labelledby="ov-dt">
      <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="ov-dt">Export settings</h2><button type="button" class="ds-dialog__close" data-ds-close aria-label="Close">&times;</button></div>
      <div class="ds-dialog__body"><label class="ds-check"><input type="checkbox" class="ds-check__box" checked>Include marks</label><label class="ds-check"><input type="checkbox" class="ds-check__box">Mirror output</label></div>
      <div class="ds-dialog__actions"><button type="button" class="ds-btn ds-btn--ghost" data-ds-close>Cancel</button><button type="button" class="ds-btn ds-btn--primary" data-ds-close>Export</button></div>
    </dialog>
    <dialog class="ds-dialog" id="ov-named" aria-labelledby="ov-nt">
      <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="ov-nt">Profile</h2><button type="button" class="ds-dialog__close" data-ds-close aria-label="Close">&times;</button></div>
      <div class="ds-dialog__body"><label class="ds-formfield"><span class="ds-formfield__label">Name</span><input class="ds-input" value="Alex Brown" autocomplete="name" enterkeyhint="done"></label></div>
      <div class="ds-dialog__actions"><button type="button" class="ds-btn ds-btn--primary" data-ds-close>Save</button></div>
    </dialog>
    <dialog class="ds-dialog ds-drawer" id="ov-drawer" aria-labelledby="ov-wt">
      <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="ov-wt">Layer details</h2><button type="button" class="ds-dialog__close" data-ds-close aria-label="Close">&times;</button></div>
      <div class="ds-dialog__body"><p class="ds-body">Halftone, 45 degrees, 55 lines per inch.</p><div class="ds-switchrow"><span id="ov-vis">Visible</span><button type="button" class="ds-toggle" aria-checked="true" aria-labelledby="ov-vis"></button></div></div>
    </dialog>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Sign in</span>
      <form class="ds-signin ds-form" data-signin>
        <h2 class="ds-signin__title">Sign in</h2>
        <label class="ds-formfield"><span class="ds-formfield__label">Email</span><input class="ds-input" type="email" required autocomplete="username"></label>
        <label class="ds-formfield"><span class="ds-formfield__label">Password</span><input class="ds-input" type="password" required minlength="8" autocomplete="current-password"></label>
        <label class="ds-check"><input type="checkbox" class="ds-check__box" data-show>Show password</label>
        <button type="submit" class="ds-btn ds-btn--primary">Sign in</button>
      </form>
    </section>`,
  init(root) {
    const out = root.querySelector('[data-out]'), say = (text) => { out.textContent = text; };
    const dialogs = {};
    // A switch measures its track, so it is wired the first time its dialog is on screen.
    const wire = (d) => d.querySelectorAll('.ds-toggle:not([role])').forEach((t) => MANTO.toggle(t));
    for (const key of ['dialog', 'named', 'drawer']) dialogs[key] = MANTO.dialog(root.querySelector(`#ov-${key}`), { trigger: root.querySelector(`[data-open="${key}"]`), onOpen: wire });
    MANTO.menu(root.querySelector('[data-menu]'), { menu: root.querySelector('#ov-menu'), onSelect: (i) => say(i.textContent) });
    MANTO.tooltips(root);
    MANTO.palette({ trigger: root.querySelector('[data-palette]'), items: [
      { label: 'New project', keys: 'N', run: () => say('New project') },
      { label: 'Export plates', keys: 'E', run: () => say('Export plates') },
      { label: 'Toggle grid', keys: 'G', run: () => say('Toggle grid') },
      { label: 'Open preferences', run: () => dialogs.dialog.open(true) },
    ] });
    MANTO.userMenu(root.querySelector('[data-user]'), {
      name: 'Alex Brown',
      themes: [['tokyo-night', 'Tokyo Night'], ['gruvbox', 'Gruvbox'], ['flexoki-light', 'Flexoki Light']],
      onProfile: () => dialogs.named.open(),
      onPreferences: () => dialogs.drawer.open(),
      onSignOut: () => say('Signed out'),
    });
    const signin = root.querySelector('[data-signin]');
    MANTO.validate(signin, { onSubmit: () => say('Signed in') });
    signin.querySelector('[data-show]').addEventListener('change', (e) => { signin.querySelector('[autocomplete="current-password"]').type = e.target.checked ? 'text' : 'password'; });
  },
});
