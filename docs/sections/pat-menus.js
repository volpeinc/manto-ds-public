MANTO_SECTION({
  id: 'pat-menus',
  html: `
    <h1 class="ds-headline">Settings, menus and callouts</h1>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Settings list</span>
      <div class="ds-settings-group"><span class="ds-settings__title">Training</span>
        <div class="ds-settings">
          <div class="ds-settings__row"><span class="ds-settings__label" id="pm-rest">Rest timer</span><button type="button" class="ds-toggle" aria-labelledby="pm-rest" aria-checked="true"></button></div>
          <div class="ds-settings__row"><span class="ds-settings__label" id="pm-vib">Vibrate on finish</span><button type="button" class="ds-toggle" aria-labelledby="pm-vib"></button></div>
          <button type="button" class="ds-settings__row"><span class="ds-settings__label">Units</span><span class="ds-settings__value">Kilograms</span><span class="ds-settings__chevron" aria-hidden="true"></span></button>
        </div>
      </div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Action sheet</span>
      <div class="ds-cluster"><button type="button" class="ds-btn" data-open="pm-sheet">Session actions</button></div>
      <dialog class="ds-dialog ds-actionsheet" id="pm-sheet" aria-labelledby="pm-sheet-t">
        <div class="ds-dialog__head"><h2 class="ds-dialog__title" id="pm-sheet-t">Pull day A</h2></div>
        <div class="ds-dialog__body">
          <button type="button" class="ds-actionsheet__item" data-ds-close>Rename</button>
          <button type="button" class="ds-actionsheet__item" data-ds-close>Duplicate</button>
          <button type="button" class="ds-actionsheet__item ds-actionsheet__item--danger" data-ds-close>Delete</button>
        </div>
        <div class="ds-dialog__actions"><button type="button" class="ds-btn ds-btn--ghost" data-ds-close>Cancel</button></div>
      </dialog>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Callout</span>
      <section class="ds-callout ds-callout--warn"><h2 class="ds-callout__title">Your data stays on this device</h2>
        <div class="ds-callout__body">
          <p>Sessions, plans and notes are saved on this phone only. Turning on sync copies them to your account, and you can turn it off again at any time without losing what is already on the device.</p>
          <p>Removing the app removes everything that has not been exported first.</p>
        </div>
      </section>
    </section>
  `,
  init(root) {
    root.querySelectorAll('.ds-toggle').forEach((t) => MANTO.toggle(t));
    const sheet = root.querySelector('#pm-sheet');
    MANTO.dialog(sheet, { trigger: root.querySelector('[data-open="pm-sheet"]') });
  },
});
