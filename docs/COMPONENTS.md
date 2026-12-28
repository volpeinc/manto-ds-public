# Components

Every component is a `ds-` class, skin-agnostic, built from tokens. Live states: [review page](https://volpeinc.github.io/manto-ds-public/docs/index.html#components).

| Component | Class | Variants | States | Accessibility | Rule |
|---|---|---|---|---|---|
| button | `.ds-btn` | primary, ghost, danger, block, icon | default, pressed, disabled, focus | native button, 44px min, aria-disabled mirrors disabled | One Action Colour: one primary per screen |
| chip | `.ds-chip` | pip, badge | default, on, pressed, disabled | aria-pressed on toggle chips, hit area expanded to 44px | Forty Four |
| segmented | `.ds-seg` | scroll | default, on, pressed, disabled | role=tablist/tab or radiogroup, arrow keys move | Scroll, Never Shrink beyond four options |
| card | `.ds-card` | raised, today, dashed | default | landmark only when it is a region | Flat Log |
| metric | `.ds-metric` | hero, empty | default, pressed, empty | button when tappable, value and unit in one text run | Numbers Are Heavy |
| sheet | `.ds-sheet` | modal, scrim, field | closed, open | role=dialog, aria-modal, Escape closes, focus returns to trigger | No Keyboard In Sheets |
| nav | `.ds-nav` | flush | default, on, pressed | nav landmark, aria-current=page on the active item | Five destinations max, colour change only on switch |
| list-row | `.ds-rowitem` | swipe | default, pressed, swiped, disabled | swipe action has a non-gesture equivalent | Long-Press Edits |
| progress | `.ds-bar` | pop, ok, thick, wavy, gauge, balance, ring | default, empty | role=progressbar with value, or text twin | Colour Is Never Alone |
| heat-grid | `.ds-heat` |  | level 0-4, today, future | role=img with a summary label | Five discrete steps, never continuous opacity |
| glyph-bars | `.ds-gbar` | spark, glyph, status | default, hero, gap | role=img with value in the label | Data-Only Decoration |
| toast | `.ds-toast` | static | entering, visible, leaving | role=status, action reachable for the full dwell | Exit Faster |
| stepper | `.ds-stepper` |  | default, pressed, disabled | two native buttons around the value, 44px min | No Keyboard In Sheets |
| set-tile | `.ds-set` |  | pending, pressed, done, disabled | aria-pressed, done differs by shape | Shared Silhouette |
| byline | `.ds-byline` | stack, lg, fire | default | the mark is role=img with label VOLPE; the name is real text | D-002: always '<element> by VOLPE' |
| app-header | `.ds-appbar` |  | default, current, hover, focus, empty context | header landmark, nav with aria-label, aria-current, slash opens search | One Frame: built by MANTO.shell from data |
| app-footer | `.ds-appfoot` |  | default, unread, hover, focus | footer landmark, version button with dialog popup, live status | One Frame: one line, version from the changelog |
| changelog | `.ds-changelog` |  | open, closed | native modal dialog, Escape and backdrop close, labelled | Release notes live behind the version tag |
