# Icon notices and licences

## Adapted Material Design Icons

The `UI` group icons in `icons/concepts.json` (and their generated outputs in `icons/svg/`, `icons/gravva-icons.svg`, `icons/index.json`, and `icons/manifest.js`) are adapted from Google Material Design Icons.

- **Source:** https://github.com/google/material-design-icons (Outlined 24px SVGs)
- **Licence:** Apache License, Version 2.0 (https://www.apache.org/licenses/LICENSE-2.0)
- **Copyright:** Copyright Google LLC

### Adaptations made
- Redrawn as stroked vector paths on MANTO's 24x24 grid (`stroke-width` 1.5 to 1.8) instead of filled Material outlines.
- Mapped colours exclusively to `currentColor` and `var(--ac)` with zero hex literals.
- Optically centred directional glyphs (such as `play` and chevrons) to match MANTO's house icon grammar.

### Adapted icons (`group: "UI"`)
`search`, `menu`, `close`, `arrow-back`, `arrow-forward`, `chevron-left`, `chevron-right`, `chevron-up`, `chevron-down`, `more-horiz`, `more-vert`, `add`, `remove`, `edit`, `delete`, `check`, `filter`, `sort`, `clock`, `bell`, `user`, `play`, `pause`, `info`, `warning`, `error`, `download`, `upload`, `copy`, `refresh`, `eye`, `eye-off`, `star`, `external-link`, `mail`.

Existing icons `settings` (`App`), `share` (`Social`), `calendar` (`App`), and `notification` (`App`) were already part of MANTO's original set and kept as-is.
