// Shared by the recipes: theme from the URL, then the one frame. A real app has its own app.js.
window.SCREEN = function ({ current = 'home', context = '', actions = [], search = true } = {}) {
  const q = new URLSearchParams(location.search), root = document.documentElement;
  if (q.get('theme')) root.dataset.theme = q.get('theme');
  if (q.get('style')) root.dataset.style = q.get('style');
  const places = [['home', 'Home'], ['log', 'Log'], ['list-detail', 'Library'], ['settings', 'Settings']]
    .map(([id, label]) => ({ id, label, href: `${id}.html${location.search}` }));
  const go = (file) => { location.href = `${file}.html${location.search}`; };
  const palette = search && MANTO.palette({ items: places.map((p) => ({ label: p.label, run: () => go(p.id) })) });
  return MANTO.shell(document.getElementById('app'), {
    name: 'DEMO', tails: 3, about: 'Screen recipe', changelog: { releases: [{ version: '0.1.0', date: '2026-12-28', items: [{ type: 'new', text: 'First version of the recipe.' }] }] },
    places, current, status: 'Saved on this device', actions,
    context: { label: 'Plan', value: context, empty: 'No plan open' },
    search: palette ? { label: 'Search', onOpen: () => palette.open() } : undefined,
  });
};
