# The rulebook

Numbers such as D-016 refer to the studio's decision log, summarised on the [review page](https://volpeinc.github.io/manto-ds-public/docs/index.html#decisions).

## 1. Five axes

Independent HTML attributes on the root element. A screen is written once from `ds-` classes and re-expressed by changing attributes.

| Attribute | Chooses | Values | Default |
|---|---|---|---|
| `data-theme` | palette (27 role tokens) | den, carta, ambra, cloro, piombo, gesso, cenere, spray, nebbia (old names are aliases) | den |
| `data-style` | skin: corners, depth, surfaces | terminal, studio | studio (anything unknown) |
| `data-type` | font preset (display, ui, read, num) | mono, flex, soft, editorial | the skin's preset |
| `data-motion` | motion personality | crisp, expressive, soft, calm | the skin's personality |
| `data-density` | space scale | compact (.85), regular, comfortable (1.15) | regular |

Skins carry defaults: terminal = mono + crisp, studio = flex + expressive. An explicit `data-type` or `data-motion` wins. `data-theme`, `data-type`, `data-motion` and `data-density` may re-scope on any element (previews nest); `data-style` is a root attribute only.

## 2. Layers

`@layer ds.tokens, ds.base, ds.components, ds.patterns, ds.skins, ds.motion;` declared in `css/index.css`. Order is a rule: a skin can always override a component, motion always has the last word, and app CSS (unlayered) always wins, so app CSS may only position kit parts.

```
tokens/tokens.json   source of truth (W3C draft format). Edit this, never tokens.css
tokens/tokens.css    GENERATED
fonts/               GENERATED self-hosted woff2 + fonts.css (scripts/fetch-fonts.mjs)
css/base.css icons.css          foundation
css/components/*.css            one file per component, skin-agnostic, tokens only
css/patterns/*.css              composed structures (text, calendar, chart, changelog, routine, menu): planned
css/skins/{terminal,studio}.css   the ONLY place skins differ
css/motion.css                  press, entrances, reduced motion
components.json      registry: class, variants, states, a11y, skins, governing rule
scripts/             build-tokens, build-icons, fetch-fonts, lint, check-manifest, contrast
```

## 3. Principles

Each rule has a name so a review can cite it ("breaks Flat Log").

### Colour
- **One Action Colour.** Only `--pop` is saturated on a working screen. A competing element is demoted to chrome (`--ac`) or ink. One hero per screen.
- **Token-Only.** Components never hold a hex, `rgb()` or `hsl()`. Tints use `color-mix(in oklab, var(--x) N%, var(--y))`. Black and white appear only inside `color-mix`. Enforced by lint.
- **Muted-Ink Floor.** `--tm` is decoration and disabled only. Everything readable is `--ts` or stronger and reaches 4.5:1 on its surface in every theme and skin. Enforced by `npm run audit`.
- **Separate Roles.** Action (`--pop`), chrome (`--ac`, never a button fill), edit (`--edit`), reward (`--star`), status (`--ok`, `--err`).
- **Colour Is Never Alone.** Status pairs a pip or glyph with a word; a delta carries an arrow and a sign; done differs from pending by shape.

### Type
- **Numbers Are Heavy.** Reps, loads, timers and counts sit at the top of their local hierarchy, display weight, tabular.
- **Eleven Pixel Floor.** Nothing meant to be read is under 11px. Input text is `--text-field` (16px, stops iOS zoom).
- **Four Roles.** Every font choice is a role (`--font-display`, `--font-ui`, `--font-read`, `--font-num`) filled from the catalog in `tokens.json` (`type.family`). A family must exist in the catalog (free licence, self-hosted) before a preset may use it. Presets are the only way fonts change.
- Scale: label 11, small 12, body 13, title 15, headline 19, display 26, hero 32; read 16 and lead 18 for long text. Prose measure is `--layout-measure` (65ch), leading `--leading-read`.

### Layout and interaction
- **One Frame (D-028).** Every app is wrapped by `MANTO.shell`: a header row (lockup, context, places, actions with the primary last) and a one-line status bar (tails, name, what it is, version, data status, updated date, studio mark). Heights are fixed, lines truncate and never wrap, apps pass data and never redraw the chrome. The context slot never disappears, it shows a standby text. Below 600px the shell draws the bottom nav and puts the primary action under the thumb. Composition is in `COMPOSITION.md`.
- **One Version (D-028).** An app's changelog is the only source of its version and release notes. No hand-written version anywhere; the version tag opens the notes and carries a dot until read.
- **Thumb Zone.** Primary actions live in the lower half. One primary per screen.
- **Carousel Control.** Every carousel (guides, onboarding, tours) uses `ds-carousel-nav`: the page indicator on top, below it Back on the left and Next on the right. On the last page Next turns into Close (an X, same slot and size). Back stays in its slot, invisible, on page one. Cards keep one fixed size across pages. No other pager.
- **No Keyboard In Sheets.** Sheets and modals hold no number or text inputs; use wheels, steppers, long-press. Names and notes use the top-anchored modal, fields in the top half, Enter saves.
- **Scroll, Never Shrink.** A segmented bar with more than four options scrolls horizontally.
- **Forty Four.** Every hit target is 44px or more (`--size-hit`), whatever the density.
- **Long-Press Edits.** Tap commits, long-press edits; guard the click that follows a long-press.
- **Hover Is Optional.** `:hover` only inside `@media (hover: hover) and (pointer: fine)`. Enforced by lint.
- **Layout Classes.** compact < 600, medium 600 to 839, expanded >= 840 (`--layout-*`). Design at 360 first.

### Surfaces and shape
- **Flat Log.** Terminal and Studio: if it does not float (sheet, toast, rest bar) it has no shadow or blur. Depth is the tone ladder `--s1` to `--s3`.
- **Shared Silhouette.** Size, padding and hit area are identical in all skins. A component that needs another layout per skin is badly designed. Skin differences live in `css/skins/` only (lint).
- **No Mixed Corners.** Corners come from `--r`, `--r-sm`, `--r-lg`, `--r-xl`, `--r-full`; never a literal.
- **Data-Only Decoration.** A graphic that carries no value or action does not ship.
- **Sizes Are Tokens.** Widths, heights, paddings and gaps use `--size-*`, `--space-*`, `--border-*`. Literal px in sizing properties is ratcheted to the baseline in `lint-baseline.json` (now 0); it can only go down.

### Motion
- **Frequency Decides.** Actions done 100+ times a day get a colour change or the press, nothing else.
- **Personality, Not Preference.** `--ease-ui` (the default curve), `--motion-k` (time scale) and `--press-scale` come from `data-motion`. Components use `--ease-ui` and `--dur-*`, never a literal curve or time (lint).
- **Curves.** `--ease-out` (expo-out), `--ease-in-out` (on-screen movement), `--ease-drawer` (sheets), springs `--ease-spring-snappy|soft|bouncy` (CSS `linear()` sampled from `motion.spring` params), `--ease-bold` and `bouncy` only for celebrations. `ease-in` is banned.
- **Exit Faster.** Sheet 250 in, 180 out; toast 220 in, 180 out; step 200 in, 140 out.
- **Transitions Over Keyframes** for anything that can fire twice in a second. `@starting-style` for entrances.
- **Transform And Opacity.** Layout-bound properties are warned by lint and need `ds-lint-allow` with a reason.
- **Reduced Motion.** Keep fades and colour, drop movement.
- **Never:** count-up numbers on stats, chart line-draw on every visit, skeleton shimmer, bounce on data screens.

### Voice
Direct, dry, honest. Empty states say what is missing and what produces it.
- **No helper text.** A screen shows data, labels, units, status, warnings and empty states. No intro lines under titles, no card subtitles that explain, no tooltips that explain a control. Explanations live in docs and release notes.
- **Subtitles carry facts:** a code, a count, a date range.
- **Sentence case** everywhere; product names and VOLPE keep their capitals.
- **No dashes as punctuation.** Commas, colons or separate lines.
- **Numbers:** tabular, unit after the value with a thin gap (`80 kg`), dates as `28 Dec 2026`, times 24 hour.
- **Buttons are verbs** naming the result (`Delete session`, not `OK`).
- **One language per app**; English unless the app says otherwise.

### Status colour roles
Each status (`--ok`, `--edit` as warning, `--err`, `--pop` as info) is used in four jobs only: fill (with `--bg` text on it), text or icon on a neutral surface, container tint (`color-mix(in oklab, var(--x) 14%, transparent)`), outline. Never a side stripe. Colour is never the only signal.

### State layers
One rule for any surface: a translucent overlay of the text colour. Hover 8%, pressed 12%, selected 14% of `--pop`, dragged 16% with `--shadow-float`. Focus is a 2px `--ac` outline with offset, never a tint alone. Disabled is `--opacity-disabled` and no pointer events.

### Shape
`--r-sm` things you press or type into, `--r` things that hold content, `--r-full` only counts, dots, switch tracks. The skin sets the values; the meaning does not change.

### Interactions (D-014)
- **Finger Is The UI.** While a pointer is down, movement is 1:1. On release a spring (seeded with the velocity) or a transition finishes, never a keyframe, and it can be caught mid-flight.
- **Distance Or Flick.** Either commits.
- **Leave The Way You Came.** A thing is dismissed along the axis it entered on.
- **No Gesture Only.** Every gesture has a key or button equivalent and matching ARIA.

Recipes: `js/<name>.js`, `css/recipes/<name>.css`, `docs/recipes/<name>.js`, registered in `components.json` (contract in `docs/RECIPES.md`, checked by `check-manifest`). Haptics map: tap, select, hold, success, warn (`js/core.js`).

**Layers (D-021).** `--z-nav` < `--z-scrim` < `--z-sheet` < `--z-toast` < `--z-takeover` < `--z-top`. A takeover covers the whole screen, toasts included.

## Craft

Shown live in the review page, section Craft.

- **Tabular figures.** Anything that changes while it is read uses `tabular-nums` (`.ds-num`, `.ds-tnum`).
- **Optical centring.** Concentric elements share one centre; play and chevron glyphs lean towards their point (`.ds-optical-play`, `.ds-optical-prev`, `.ds-optical-next`); figures inside rings are trimmed to cap height.
- **Nested radius.** Inner radius = outer radius - padding, as a `calc` on tokens (`.ds-nest`).
- **Alpha borders.** `--line` is ink at low alpha, never a fixed grey.
- **Layered shadows.** `--shadow-card` and `--shadow-float` are three small layers, not one big blur.
- **Wrapping.** `text-wrap: balance` on headings, `pretty` on prose.
- **Faded edges.** Scrollers fade with `.ds-fade-x` or `.ds-fade-y` instead of cutting content.

**D-026.** Reduced motion drops travel but never state or finger-tracking transforms; hold times (`--dur-hold-*`) ignore `--motion-k`; no motion personality eases in; controls are not text-selectable.

## Domain packs and app assets (D-035)

The core holds only generic parts. Domain parts live in css/domains/<domain>/ and load through css/domains/<domain>.css, never through css/index.css. An app's own icons and logo live in apps/<app>/.

## Geometry

A month grid, a settings list and a day agenda are joined parts, like a list: their cells and rows sit closer than 8px on purpose.

Stacked cards take their spacing from a container (`ds-card-group`, `ds-stack`), never from the card. Custom properties starting `--ds-` belong to MANTO. An app must not ship unlayered element or `*` resets: they beat every layered MANTO rule.

An app screen never scrolls as a whole: header and footer stay, `main` scrolls (rule `page-scroll`). (measured, D-030)

Checked on the rendered page by `scripts/geometry-check.mjs` (every recipe, kit section and the review page, both skins, 1280 and 360px). `npm run check` fails on any finding.

1. **Borders are closed.** All four sides or none. Lists are one closed box whose rows are split by a 1px gap; tables band their rows with fills. No underlines, side bars or top rules.
2. **Spacing has roles.** `inline` 4 (mark and its label), `control` 8 (between controls), `related` 12 (parts of one thing), `group` 16 (inside a box), `region` 24 (between boxes), `section` 40. Nothing else.
3. **Boxes never touch.** At least 8px between two boxes, and at least 8px from a box's side to its text.
4. **A container spaces its children.** Cards, stacks and forms use `gap`; children carry no outer margin.
5. **One corner family.** Terminal is square everywhere. The rounded style softens everything a little and nothing fully: 4px on marks (checkboxes, bars), 6px on controls, switches included, 8px on boxes, 10 to 12px on overlays. No pills. Only radios and status dots are circles. Bands that run edge to edge have no corners.
6. **One surface model in both skins.** Page `--bg`; panel `--s1` with `--line` and a soft lift; control `--s2` with the stronger `--line-control`; input recessed on `--bg`; current item filled and fully outlined. Skins change corners, type and line strength, nothing else. Opt-in exception (D-037): `data-selection="soft"` on `<html>` shows the current item as a soft fill with accent ink and no outline.
7. **Nothing is pushed off screen.** In a header the context title truncates; the controls stay.
8. **No scrollbars are drawn.** Content still scrolls; no box inside a page gets its own vertical scroll.

Nothing scrolls sideways, with one exception: a `.ds-code` block keeps its lines and scrolls inside itself (D-036). On Flexoki Light the control edge is 30% ink.

A deliberate exception carries `data-geo-allow="reason"`.

## No inline style (D-033)

Markup carries no `style` attribute. A fill level is `data-v="0..100"`. A value only script knows (a drag offset, a keyboard inset, confetti) goes through `MANTO.place(el, {x, y, scale, rotate})` or `MANTO.level(el, n)` in `js/place.js`. Apps enforce it with `app-check --no-inline`; JSX files are included.

## Text size (D-033)

`data-scale="small|default|large|xlarge"` on the root multiplies the type ramp. Apps never override `--text-*`.

## Reading screens (D-034)

A reading page has no primary action, so the phone shows no thumb button. An inline term is a text link: it may be smaller than 44px, stays selectable and is never the only way to its meaning's action. A reading header (`title`, `fold: true`) replaces the lockup on reading pages only; list and settings pages keep it.
