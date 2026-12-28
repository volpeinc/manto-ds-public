# Starter app (MANTO)

The smallest correct MANTO app: phone shell, bottom nav, two views, an About card with the "<name> by VOLPE" lockup and the tails glyph.

1. Copy this folder next to your app, fix the three `<link>`/`<script>` paths to MANTO (`css/index.css`, `brand/volpe.*`).
2. Set the three TODO values in `app.js`.
3. Pick the look with attributes on `<html>`: `data-theme`, `data-style`, optionally `data-type`, `data-motion`, `data-density`.
4. Build screens from `ds-` classes only. App CSS holds layout, never colours or sizes: use tokens.
5. Run MANTO's `npm run check` after any change to MANTO; in your app run its own tests.

Decisions that apply from day one: lockup (D-002), tails (D-006), two skins and five axes (D-015), tokens only (D-009), self-hosted fonts (D-010).
