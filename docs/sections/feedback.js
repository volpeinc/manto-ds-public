MANTO_SECTION({
  id: 'feedback',
  html: `
    <h1 class="ds-headline">Feedback</h1>
    <div class="ds-envband">Development environment</div>
    <div class="ds-banner" role="status"><span>A new version is ready</span><button type="button" class="ds-btn ds-btn--ghost">Reload</button></div>
    <div class="ds-banner ds-banner--err" role="alert">Offline, changes are kept on this device</div>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Inline notice</span>
      <div class="ds-notice" role="status"><span class="ds-notice__text">Info: export uses the current colour profile.</span></div>
      <div class="ds-notice ds-notice--ok" role="status"><span class="ds-notice__text">Done: all plates exported.</span></div>
      <div class="ds-notice ds-notice--warn" role="status"><span class="ds-notice__text">Warning: two layers overlap.</span><button type="button" class="ds-btn ds-btn--ghost">Show</button></div>
      <div class="ds-notice ds-notice--err" role="alert"><span class="ds-notice__text">Error: the file could not be read.</span><button type="button" class="ds-btn ds-btn--ghost">Retry</button></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Field error</span>
      <label class="ds-formfield"><span class="ds-formfield__label">Frequency</span><input class="ds-input" value="abc" aria-invalid="true" aria-describedby="fb-err"><span class="ds-fielderror" id="fb-err">Enter a number in Hz</span></label>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Toasts</span>
      <div class="ds-cluster"><button type="button" class="ds-btn" data-toast="plain">Toast</button><button type="button" class="ds-btn" data-toast="ok">Success</button><button type="button" class="ds-btn" data-toast="undo">With undo</button><button type="button" class="ds-btn" data-toast="err">Sticky error</button></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Confirm and leave guard</span>
      <div class="ds-cluster"><button type="button" class="ds-btn ds-btn--danger" data-confirm>Delete preset</button><button type="button" class="ds-btn" data-leave>Leave editor</button></div>
      <label class="ds-check"><input type="checkbox" class="ds-check__box" data-dirty>Unsaved changes</label>
      <p class="ds-small" role="status" data-answer></p>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Progress</span>
      <div class="ds-progress"><div class="ds-progress__head"><span id="fb-p">Rendering</span><span>62%</span></div><div class="ds-bar" role="progressbar" aria-labelledby="fb-p" aria-valuenow="62" aria-valuemin="0" aria-valuemax="100"><i style="--v:62"></i></div></div>
      <div class="ds-progress ds-progress--indeterminate"><div class="ds-progress__head"><span id="fb-i">Connecting</span></div><div class="ds-bar" role="progressbar" aria-labelledby="fb-i"><i></i></div></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Skeleton</span>
      <div class="ds-skeleton" role="status" aria-label="Loading"><div class="ds-skeleton__block"></div><div class="ds-skeleton__line"></div><div class="ds-skeleton__line"></div></div>
    </section>
    <section class="ds-stack ds-stack--related"><span class="ds-label">Empty state</span>
      <div class="ds-empty"><h2 class="ds-empty__title">No sessions yet</h2><p class="ds-small">Record one to see it here.</p><button type="button" class="ds-btn">Record</button></div>
    </section>`,
  init(root) {
    const toasts = MANTO.toasts(), answer = root.querySelector('[data-answer]');
    const say = (text) => { answer.textContent = text; };
    const kinds = {
      plain: { text: 'Preset saved' },
      ok: { text: 'Export finished', tone: 'ok' },
      undo: { text: 'Track removed', undo: () => say('Track restored') },
      err: { text: 'Upload failed', tone: 'err' },
    };
    root.querySelectorAll('[data-toast]').forEach((b) => b.addEventListener('click', () => toasts.push(kinds[b.dataset.toast])));
    root.querySelector('[data-confirm]').addEventListener('click', async () => say((await MANTO.confirm({ title: 'Delete this preset?', body: 'It cannot be restored.', action: 'Delete', danger: true })) ? 'Deleted' : 'Kept'));
    const guard = MANTO.leaveGuard({ isDirty: () => root.querySelector('[data-dirty]').checked });
    root.querySelector('[data-leave]').addEventListener('click', async () => say((await guard.leave()) ? 'Left the editor' : 'Still editing'));
  },
});
