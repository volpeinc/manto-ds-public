(() => {
  const field = (label, control, extra = '') => `<label class="ds-formfield"><span class="ds-formfield__label">${label}</span>${control}${extra}</label>`;
  MANTO_SECTION({
    id: 'forms',
    html: `
    <h1 class="ds-headline">Forms</h1>
    <form class="ds-form" data-demo="form">
      <div class="ds-form__row">
        ${field('Project name', '<input class="ds-input" name="name" required maxlength="40" autocomplete="off" data-error="Name the project">')}
        ${field('Contact email', '<input class="ds-input" type="email" name="email" required autocomplete="email">')}
      </div>
      <div class="ds-form__row">
        ${field('Paper', '<select class="ds-input ds-input--select" name="paper"><option>Cotton rag</option><option>Recycled card</option><option>Newsprint</option></select>')}
        ${field('Width', '<span class="ds-affix"><input class="ds-input" type="number" inputmode="decimal" name="width" min="10" max="1000" value="297" required><span class="ds-affix__unit">mm</span></span>')}
      </div>
      <div class="ds-form__row">
        ${field('Due date', '<input class="ds-input" type="date" name="due">')}
        <fieldset class="ds-formfield" data-demo="range"><legend class="ds-formfield__label">Run window</legend><div class="ds-daterange"><input class="ds-input" type="date" name="from" aria-label="From"><input class="ds-input" type="date" name="to" aria-label="To"></div></fieldset>
      </div>
      ${field('Search stock', '<span class="ds-searchfield" data-demo="search"><input class="ds-input" type="search" name="q" enterkeyhint="search"><button type="button" class="ds-searchfield__clear" aria-label="Clear search">&times;</button></span>')}
      ${field('Notes', '<textarea class="ds-input" name="notes" rows="3"></textarea>')}
      ${field('Reference', '<input class="ds-input" name="ref" pattern="[A-Z]{2}-[0-9]{3}" data-error="Use the form AB-123">', '<span class="ds-formfield__hint">AB-123</span>')}
      ${field('Locked', '<input class="ds-input" value="Read from the file" disabled>')}
      <div class="ds-form__row">
        <fieldset class="ds-formfield"><legend class="ds-formfield__label">Layers</legend>
          <label class="ds-check"><input type="checkbox" class="ds-check__box" data-demo="all">All layers</label>
          <label class="ds-check"><input type="checkbox" class="ds-check__box" name="layer" checked data-demo="one">Base</label>
          <label class="ds-check"><input type="checkbox" class="ds-check__box" name="layer" data-demo="one">Highlight</label>
          <label class="ds-check"><input type="checkbox" class="ds-check__box" disabled>Varnish</label>
        </fieldset>
        <fieldset class="ds-formfield"><legend class="ds-formfield__label">Sides</legend>
          <label class="ds-check"><input type="radio" class="ds-check__box" name="sides" value="1" checked>One side</label>
          <label class="ds-check"><input type="radio" class="ds-check__box" name="sides" value="2">Both sides</label>
          <label class="ds-check"><input type="radio" class="ds-check__box" disabled>Wrap</label>
        </fieldset>
      </div>
      <div class="ds-switchrow"><span id="forms-marks">Registration marks</span><button type="button" class="ds-toggle" aria-checked="true" aria-labelledby="forms-marks"></button></div>
      <div class="ds-formfield"><span class="ds-formfield__label" id="forms-gain">Gain</span><div class="ds-slider"><input type="range" min="-24" max="12" value="-6" aria-labelledby="forms-gain"><output class="ds-slider__value"></output></div></div>
      <div class="ds-form__actions"><button type="reset" class="ds-btn ds-btn--ghost">Reset</button><button type="submit" class="ds-btn ds-btn--primary">Save</button></div>
      <p class="ds-small" role="status" data-demo="saved"></p>
    </form>`,
    init(root) {
      const q = (s) => root.querySelector(`[data-demo="${s}"]`);
      const form = q('form');
      MANTO.validate(form, { onSubmit: () => { q('saved').textContent = 'Saved'; } });
      MANTO.dateRange(q('range'));
      MANTO.searchField(q('search'));
      MANTO.slider(root.querySelector('.ds-slider'), { format: (v) => `${v} dB` });
      root.querySelectorAll('.ds-toggle').forEach((t) => MANTO.toggle(t));
      const all = q('all'), ones = [...root.querySelectorAll('[data-demo="one"]')];
      const sync = () => { const n = ones.filter((c) => c.checked).length; all.checked = n === ones.length; all.indeterminate = n > 0 && n < ones.length; };
      all.addEventListener('change', () => { ones.forEach((c) => { c.checked = all.checked; }); });
      ones.forEach((c) => c.addEventListener('change', sync));
      sync();
    },
  });
})();
