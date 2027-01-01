# Starter app (MANTO)

The smallest correct MANTO app: phone shell, bottom nav, two views, an About card with the "<name> by VOLPE" lockup and the tails glyph.

1. Copy this folder next to your app, fix the three `<link>`/`<script>` paths to MANTO (`css/index.css`, `brand/volpe.*`).
2. Set the three TODO values in `app.js`.
3. Pick the look with attributes on `<html>`: `data-theme`, `data-style`, optionally `data-type`, `data-motion`, `data-density`.
4. Build screens from `ds-` classes only. App CSS holds layout, never colours or sizes: use tokens.
5. Run `node ../scripts/app-check.mjs` inside your app folder to enforce tokens, geometry and VOLPE brand rules (no raw colours, no hand-built shells, no "Volpe Inc." copy, no em dashes, no scaled pixel marks).
6. Run MANTO's `npm run check` after any change to MANTO; in your app run its own tests.

Decisions that apply from day one: lockup (D-002, D-017), tails (D-006), tokens only (D-009), self-hosted fonts (D-010), "Inc." styling only (D-013), two skins and five axes (D-015), app frame and one version (D-028), VOLPE house coat and studio marks (D-038, D-039).
