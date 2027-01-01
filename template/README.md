# Starter app (MANTO)

The smallest correct MANTO app: responsive shell (bottom nav and thumb primary action on mobile, top bar and multi-column `.ds-autogrid` on desktop), two app-owned views (`Today`, `About`), the unified VOLPE visual grammar (`.ds-plate`, `.ds-card`, `.ds-kicker`, `.ds-sechead-bar`), and the built-in `Look` (Terminal/Studio + Coat/Theme) switcher via `MANTO.studioChrome()`.

1. Copy this folder next to your app, fix the `<link>`/`<script>` paths to MANTO (`css/index.css`, `brand/volpe.*`, `js/*.js`).
2. Set the three TODO values in `app.js` (`name`, `about`, `tails`). Keep the version in `changelog.js` only.
3. The default Look is `data-volpe-coat="dark" data-style="terminal" data-theme="tokyo-night"` on `<html>`. `MANTO.studioChrome()` persists and restores the chosen Skin and Coat/Theme, syncs `<meta name="theme-color">`, and exposes `chrome.action` for the pinned `Look` button in `MANTO.shell`.
4. Build screens from `ds-` classes only. App CSS holds layout, never colours or sizes: use tokens.
5. Run `node ../scripts/app-check.mjs --no-inline` inside your app folder to enforce tokens, geometry and VOLPE brand rules (no raw colours, no inline styles, no hand-built shells, no em dashes, no scaled pixel marks).
6. Run MANTO's `npm run lint` and `npm run check` after any change to MANTO; in your app run its own tests.

Decisions that apply from day one: lockup (D-002, D-017), tails (D-006), tokens only (D-009), self-hosted fonts (D-010), stamp styling only (D-013), two skins and five axes (D-015), app frame and one version (D-028), VOLPE house coat and studio marks (D-038, D-039), unified visual grammar and Look controller (D-041).
