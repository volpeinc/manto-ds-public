MANTO_DOCS({
  id: 'origin-menu',
  title: 'Origin menu',
  rule: 'A menu has a parent: it comes out of the button and goes back in.',
  hint: 'Tap the button and pick. Keyboard: Enter or arrows open, arrows move, Escape returns.',
  html: `
    <div class="ds-omenu">
      <button type="button" class="ds-btn" data-target>Plan A</button>
      <div class="ds-omenu__list" role="menu" aria-label="Plan">
        ${['Plan A', 'Plan B', 'Deload week', 'Free session'].map((n) => `<button type="button" role="menuitem" tabindex="-1" class="ds-omenu__item">${n}</button>`).join('')}
      </div>
    </div>`,
  init(root) {
    const button = root.querySelector('[data-target]');
    return MANTO.originMenu(button, {
      menu: root.querySelector('[role="menu"]'),
      onSelect: (item) => { button.textContent = item.textContent; },
    });
  },
});
