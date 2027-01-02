# MANTO: the contract for anyone building with it

Read this before touching an app that uses MANTO, or the kit itself. When code and this file disagree, the code is right and this file has a bug.

## Where the answers are
| Question | Source |
|---|---|
| What must I do and never do? | this file |
| Where do things go, how far apart, what happens on a phone? | `COMPOSITION.md` |
| What does it look like and why? | `DESIGN.md` |
| Which class exists? | `components.json`, seen live in `docs/kit.html` |
| What does a whole screen look like? | `template/screens/` |
| What changed, how do I upgrade? | `CHANGELOG.md`, `VERSIONING.md` |

## Must
1. Wrap the app in `MANTO.shell`. Never draw a header or status bar by hand.
2. Start a screen from a recipe and keep the region order.
3. Use kit classes and tokens. App CSS only positions kit parts.
4. Build phone and desktop together: check 360px with touch and 1440px with keyboard before calling it done.
5. One primary action per view.
6. Every gesture has a key and a button. Keyboard actions do not animate.
7. The version and release notes come from the app's changelog only.
8. Login is one contract: start from `template/screens/signin.html`, `signup.html` or `reset.html`; `app-check` fails any login form that breaks it (`auth-*` rules).

## Never
- Raw colours, pixel font sizes, literal radii or shadows.
- Text that explains the screen (DESIGN.md, Voice).
- `window.alert` or `window.confirm`; use the dialog.
- A card inside a card, a side stripe, sideways scroll.
- Hover as the only way to reach something.
- Hand-setting "by VOLPE" in plain text, writing "Volpe Inc." in UI copy, scaling `.volpe--sm`/`.volpe--md`, recolouring `.v-ear` away from `--ac`, or using em dashes in UI prose (enforced by `app-check.mjs`).
- Editing a vendored copy of the kit, or a generated file (`tokens/tokens.css`, `fonts/`, `brand/`, `apps/*/icons/` except `concepts.json`, `targets/android/`).

## Done means
- [ ] Recipe and region order followed.
- [ ] Phone (360px) and desktop (1440px) both checked, light and dark.
- [ ] Keyboard only: everything reachable, focus visible, Escape closes, focus returns.
- [ ] Empty, loading and error states exist.
- [ ] `node <manto>/scripts/app-check.mjs` passes in the app.
- [ ] In the kit: `npm run check && npm test` passes, a demo in `docs/sections/`, an entry in `components.json`, a changelog line.

Before calling any screen done, run `npm run check`: it renders the pages and measures borders, spacing and scrollbars (DESIGN.md, Geometry).
