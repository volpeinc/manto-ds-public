# Changelog

Generated from docs/changelog.js.

## 0.21.0, 2027-01-02

- New: Login screens: sign in, sign up and reset password share one contract (data-auth, the ds-signin shell, one primary action, an error region, a privacy link and links between the three). template/screens/signup.html and reset.html are new; app-check enforces the contract on every login form.
- New: Menus: settings list rows with a value, a switch or a chevron (ds-settings), an action sheet built on the dialog (ds-actionsheet), and a callout for long text (ds-callout). Onboarding is a screen recipe in template/screens/onboarding.html.
- Fixed: Hidden login regions (error notice, fields, primary action) stay hidden inside a login form.

## 0.20.0, 2027-01-02

- Breaking: Nine palettes replace the six themes: den (default), carta, ambra, cloro, piombo, gesso, cenere, spray and nebbia. The old theme names still work as aliases; the Android target has only the new names.
- Better: Hub, Kit, Foundations and Starter share one studio chrome, with standard Info and Login screens.
- Better: VOLPE marks are updated and app-check enforces the brand rules.
- New: Toggle has two smaller sizes, ds-toggle--sm and ds-toggle--xs.

## 0.19.0, 2026-12-31

- New: The Android target carries Geist, IBM Plex Sans, Fraunces, Nunito and Roboto Flex as TTF next to JetBrains Mono, so an app can offer a choice of type.

## 0.18.0, 2026-12-29

- New: One index page lists every mockup: screens, parts, interactions and foundations. Kit and Foundations link back to it.

## 0.17.1, 2026-12-29

- Fixed: Android icons with an empty layer no longer crash the app that loads them.

## 0.17.0, 2026-12-29

- New: Android target in targets/android: Kotlin tokens for every theme, vector icons from apps/ and JetBrains Mono as TTF. vendor.mjs can copy chosen folders only.

## 0.16.2, 2026-12-29

- Fixed: Unfilled ladder rungs have an edge, so they read on light themes.

## 0.16.1, 2026-12-29

- Fixed: Turning the wheel dial back before it lands takes back the earlier ds:input.

## 0.15.1, 2026-12-29

- Fixed: The wheel dial says where it is heading (ds:input), so a choice confirmed mid-spring is not lost.

## 0.15.0, 2026-12-29

- New: Soft selection: set data-selection="soft" and the current item is a soft fill with no outline.
- New: Value cells over a compact wheel, an even scale of chips, and training parts: what a set changed, a ladder, supersets and a warm-up tone.

## 0.14.1, 2026-12-29

- Fixed: The app check skips vendored folders, so an app carrying its copy of MANTO passes.

## 0.14.0, 2026-12-29

- New: Reading parts: library, long work and reading screens, a back button and a phone dock in the shell, code blocks with Copy, a quick settings panel, grouped search and a slim jump rail.
- Better: Light theme control edges are stronger, dense list rows are shorter and the selected one is outlined, wrapping tables can name their rows, and callouts fill the reading column.
- Fixed: Places in the header show again on wide screens, and link buttons are no longer underlined.

## 0.13.0, 2026-12-29

- Breaking: Gravva parts left the core: icons and logo are in apps/gravva/, set tile, heat grid and glyph bars are in css/domains/training and load with css/domains/training.css.

## 0.12.0, 2026-12-28

- New: Calendar with week strip and agenda, line chart, routine parts, settings list, action sheet, callout, and calendar and onboarding screens.
- New: A palette generator: one hue to a theme that passes the contrast audit.

## 0.11.1, 2026-12-28

- Fixed: Diagram labels no longer overflow their boxes at larger text sizes.

## 0.11.0, 2026-12-28

- New: From Gravva: swipe rows can ignore zones, take a tap and use keys; reorder works with React lists, long press and across lists; long press can show a ring; header slots, a feature nav item, badge tones, card rows and more.
- Better: Scrolling rows can keep the chosen option in view.

## 0.10.1, 2026-12-28

- Fixed: App screens no longer scroll by a few pixels: the header and footer stay put and only the content scrolls.

## 0.10.0, 2026-12-28

- New: Term chips, a fourth text size (xlarge), and header actions that stay visible when the rest fold.
- Fixed: Terms no longer jump the page inside an app, toasts show above dialogs, narrow tables keep their column names for screen readers, long chapter titles wrap, and setTitle works.

## 0.9.1, 2026-12-28

- Fixed: The jump rail ticks are visible.
- New: An interaction check clicks and types through the parts that only exist once used.

## 0.9.0, 2026-12-28

- New: Long-form text, a wrapping table and list row, an inline term, a disclosure section, a file picker, diagrams and a chapter jump rail.
- New: A reading header: a screen title with its actions folded behind More.
- Better: The studio mark styles load with the kit, and vendoring copies the font licences.

## 0.8.0, 2026-12-28

- New: data-scale text size, data-v fill levels, MANTO.place for script-driven movement, and an app check that can ban inline style.
- New: Header options: a screen title instead of the lockup, and bottom tabs at every width.
- New: Button, chip, segment, list, card, bar, notice, dialog, nav, sign in, stepper and set tile variants for Gravva.
- Fixed: Card shadows are light on the light theme, and table checkboxes no longer touch the border.

## 0.7.1, 2026-12-28

- Fixed: The tab pill and the busy button bar no longer keep fully round ends.

## 0.7.0, 2026-12-28

- Breaking: The rounded style is now called studio. data-style="material" still shows it; rename it in apps, and rename any --m3-* variable to --studio-*.

## 0.6.0, 2026-12-28

- Better: The rounded style is subtly rounded everywhere: switches, chips, avatars and bars lose their pill shapes, and no box stays square.

## 0.5.1, 2026-12-28

- Fixed: A long context title no longer pushes the header controls off a phone screen.

## 0.5.0, 2026-12-28

- Better: One spacing scale with roles, one corner family and one surface model for both styles. No pill buttons.
- Fixed: Every border is closed, boxes never touch, and no scrollbar is drawn.
- New: A geometry check measures every screen at both widths and fails the build on a breach.

## 0.4.0, 2026-12-28

- New: Composition rules, layout primitives and eight screen recipes, each for phone and desktop.
- New: Kit bench: every part and screen at both widths side by side.
- New: Forms, feedback, overlays, page furniture, tables, list rows, charts, keyboard and selection, state layer.
- New: Agent contract, app check, versioning, vendoring, Qt and Tauri targets, tests and CI.
- Breaking: On a phone the shell draws the bottom nav and the primary button. Remove any hand-built one.

## 0.3.0, 2026-12-28

- New: One app frame for every VOLPE app: header row and status bar, built by MANTO.shell.
- New: Version tag opens this list, with a dot until you have read it.
- Fixed: Contrast audit and colour swatches read the right colours.

## 0.2.0, 2026-12-20

- New: Sixteen touch and motion recipes.
- Better: Keyboard actions respond instantly, bounce only follows a drag.
