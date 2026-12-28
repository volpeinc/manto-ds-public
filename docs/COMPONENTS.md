# Components

Every component is a `ds-` class, skin-agnostic, built from tokens. Live states: [review page](https://volpeinc.github.io/manto-ds-public/docs/index.html#components).

| Component | Class | Variants | States | Accessibility | Rule |
|---|---|---|---|---|---|
| button | `.ds-btn` | primary, ghost, danger, block, icon, warn, bare, label clamp (ds-btn__label) | default, pressed, disabled, focus | native button, 44px min, aria-disabled mirrors disabled | One Action Colour: one primary per screen |
| chip | `.ds-chip` | pip, badge, ds-chips--scroll | default, on, pressed, disabled | aria-pressed on toggle chips, hit area expanded to 44px | Forty Four |
| segmented | `.ds-seg` | scroll, sub | default, on, pressed, disabled | role=tablist/tab or radiogroup, arrow keys move | Scroll, Never Shrink beyond four options |
| card | `.ds-card` | raised, today, dashed, resume, press | default, pressed, focus | landmark only when it is a region | Flat Log |
| metric | `.ds-metric` | hero, empty | default, pressed, empty | button when tappable, value and unit in one text run | Numbers Are Heavy |
| sheet | `.ds-sheet` | modal, scrim, field | closed, open | role=dialog, aria-modal, Escape closes, focus returns to trigger | No Keyboard In Sheets |
| nav | `.ds-nav` | flush | default, on, pressed | nav landmark, aria-current=page on the active item | Five destinations max, colour change only on switch |
| list-row | `.ds-rowitem` | swipe | default, pressed, swiped, disabled | swipe action has a non-gesture equivalent | Long-Press Edits |
| progress | `.ds-bar` | pop, ok, thick, wavy, gauge, balance, ring, warn, wash | default, empty | role=progressbar with value, or text twin | Colour Is Never Alone |
| heat-grid | `.ds-heat` |  | level 0-4, today, future | role=img with a summary label | Five discrete steps, never continuous opacity |
| glyph-bars | `.ds-gbar` | spark, glyph, status | default, hero, gap | role=img with value in the label | Data-Only Decoration |
| toast | `.ds-toast` | static | entering, visible, leaving | role=status, action reachable for the full dwell | Exit Faster |
| stepper | `.ds-stepper` | wrap | default, pressed, editing, disabled | two native buttons around an editable value button (tap to inline input, Escape cancels, Arrow keys step), 44px touch min | Plus/minus stepper with tap-to-edit inline input and optional wheel row below; works identically on phone and desktop. |
| set-tile | `.ds-set` | ro, partial, add, badge, pr | pending, pressed, partial, done, pop, readonly, disabled | aria-pressed (true/false/mixed), done differs by shape and colour, read-only non-interactive, pop skipped on keyboard | 56px logging tile with done pop, partial, read-only, add tile, corner weight and PR badges in MANTO corners (no circles). |
| byline | `.ds-byline` | stack, lg, fire | default | the mark is role=img with label VOLPE; the name is real text | D-002: always '<element> by VOLPE' |
| app-header | `.ds-appbar` |  | default, current, hover, focus, empty context | header landmark, nav with aria-label, aria-current, slash opens search | One Frame: built by MANTO.shell from data |
| app-footer | `.ds-appfoot` |  | default, unread, hover, focus | footer landmark, version button with dialog popup, live status | One Frame: one line, version from the changelog |
| changelog | `.ds-changelog` |  | open, closed | native modal dialog, Escape and backdrop close, labelled | Release notes live behind the version tag |
| carousel-nav | `.ds-carousel-nav` |  | default, pressed, first-page, last-page | dots are buttons with aria-label per page, Back and Next are 44px native buttons, the last-page Next is labelled Close | Carousel Control |
| table | `.ds-table-wrap` | ds-table--dense, group row, total row, empty row, loading row, ds-table | default, selected, sorted-asc, sorted-desc, busy | real table with th scope, sort is a native button with aria-sort, selection is native checkboxes with aria-selected on the row | A sticky-headed table with numbers right under their header and units after the value; under 600px each row becomes a card with its label beside each value. |
| listrow | `.ds-listrow` | ds-listrow--dense, ds-listrow--danger, ds-listrow--header | default, focus | one row with its actions as native buttons; the lead glyph is decorative | One row anatomy for lists: lead, title over meta, trail and actions; on a phone the meta drops in the dense variant and the actions stay in the thumb zone. |
| chip-tones | `.ds-chip` | status, filter, removable, action, count, ds-chip--ok, ds-chip--warn, ds-chip--err, ds-chip--action, ds-chip--count, ds-chip__remove | default, on, focus, disabled | status is text with a pip, a filter is aria-pressed, the remove control is its own 44px button labelled with the value | Chips carry a job with a tone: status and filter, a removable input, an action or a count; on a phone the remove control keeps its 44px target. |
| bars | `.ds-bars` | bar list | default | each bar row reads as label then value; colour is never the only cue | A bar list with label, bar and value per row, series coloured in a fixed order; on a phone the labels truncate before the bars shrink. |
| spark | `.ds-spark` | first series colour | default | role img with a label that states the trend in words | A one-line sparkline in the first series colour, drawn with a non-scaling stroke, the same on a phone and on desktop. |
| fielderror | `.ds-fielderror` |  | hidden, shown | linked to its control by aria-describedby, glyph plus words | One line under its field on a phone and a desktop. |
| notice | `.ds-notice` | ok, warn, err | default | role=status, role=alert for errors, glyph plus words | Action wraps under the text on a phone, sits at the end on a desktop. |
| toasts | `.ds-toasts` | ok, err, undo | waiting, shown, leaving | polite live region, errors are alerts and stay, timers pause on hover and focus | Full width at the bottom on a phone, a column bottom right from 600px; three at most. |
| banner | `.ds-banner` | err | default | role=status or alert | Wraps to two lines on a phone, one centred line on a desktop. |
| envband | `.ds-envband` |  | default | plain visible text | One truncated line on a phone and a desktop. |
| skeleton | `.ds-skeleton` | line, block | loading | role=status with a loading label | Still shapes at the size of the content on any width, no shimmer. |
| empty | `.ds-empty` | err | default | heading, sentence and one action | Centred block with its action in thumb reach on a phone. |
| form | `.ds-form` | row, actions | default | native form, submit on Enter, first invalid field focused | Fields stack on a phone with the primary on top of the actions; from 600px rows pair up and actions align right. |
| formfield | `.ds-formfield` | hint, error | default, invalid | wrapping label or fieldset with legend, error linked by aria-describedby | Label above the control on a phone and on a desktop, checked on blur and then on every input. |
| input | `.ds-input` | select, textarea | default, focus, invalid, disabled | native input, select, textarea with a label | Full width and 16px text so a phone never zooms; 44px tall for touch, 32px for a fine pointer. |
| affix | `.ds-affix` | unit | default, focus, invalid | unit is visible text inside the field label | The unit stays inside the box on a phone, with a decimal keyboard. |
| searchfield | `.ds-searchfield` | clear | empty, filled | type=search, labelled clear button, Escape clears | Full width on a phone with a search key; the clear button keeps a 44px hit area. |
| daterange | `.ds-daterange` |  | default | fieldset with legend, From and To labels, order enforced by min and max | The two native date pickers stack on a phone and sit side by side from 600px. |
| check | `.ds-check` | checkbox, radio | unchecked, checked, indeterminate, disabled | native checkbox or radio inside its label, radios in a fieldset | The whole row is the target, 44px on a phone. |
| switchrow | `.ds-switchrow` | switch | off, on, disabled | role=switch (.ds-toggle) named by the row text | Text left, switch right, 44px row on a phone and a desktop. |
| slider | `.ds-slider` | value | default, disabled | native range, aria-valuetext carries the unit | Value beside the track; a phone drags horizontally without scrolling the page sideways. |
| pagehead | `.ds-pagehead` | ds-pagehead__top, ds-pagehead__facts, ds-pagehead__actions | default | h1 for the title, actions are native buttons in one group, primary is the only ds-btn--primary | Title, facts and one primary action: on a phone the primary takes the thumb zone full width at the top of the actions, on desktop it sits last in one row. |
| sechead | `.ds-sechead` | ds-sechead__title | default | heading text in the title, one optional action button with a visible label | A section's label and at most one action on one line; on a phone the action stays at the right edge, never wrapping under the label. |
| card-head-foot | `.ds-card__head` | foot with action, ds-card__foot | default | plain text and native buttons; the foot is a region of the card, not a link | The card's head names the object and the foot holds its quiet actions behind a hairline; on a phone the foot wraps its actions to the next line rather than squeezing them. |
| figures | `.ds-figures` | 3 figures, 4 figures, 5 figures | default, up, down | each figure is one text unit: value then label; delta colour is paired with its sign | Three to five figures on one hairline band: two columns on a phone, one row of equal figures when the container is wide. |
| subtabs | `.ds-subtabs` | second level under ds-tabs | default, current, focus | native buttons with aria-current on the current one; a group labelled by its purpose | A quieter second level under the primary tabs, as text with a hairline underline, never a second pill; on a phone it scrolls sideways inside its own box only. |
| filterbar | `.ds-filterbar` | ds-filter wrapper | default, focus | search is a native search field with a label, chips are toggle buttons with aria-pressed | A filter bar sits flush on top of its list with no gap; on a phone the search takes the full first line and the chips wrap beneath it. |
| launcher | `.ds-launcher` | ds-tile | default, hover, focus | each tile is a native button with its label as text; the icon is decorative | A grid of large icon tiles: three across on a phone, as many as fit on desktop. |
| state-layer | `.ds-state` |  | default, hover, pressed, selected, dragged, focus, disabled | focus-visible ring uses --border-focus, disabled suppresses overlay and pointer events, hover gated to fine pointers | One translucent currentColor state overlay (8% hover, 12% pressed/selected, 16% dragged) on any surface; on a phone hover is gated off and pressed/selected feedback stays crisp. |
| kbd | `.ds-kbd` |  | default | native kbd element, no motion, decorative hints paired with visible controls | Keycap for visible shortcuts with zero animation; on a phone every shortcut stays reachable from a button. |
| shortcuts | `.ds-shortcuts` |  | closed, open | native dialog with aria-labelledby, opens on ?, Escape closes and returns focus, no animation | Centred shortcut dialog on desktop triggered by ? or a button; on a phone it becomes a bottom sheet. |
| multi-select | `.ds-select-list` | selectbar, bulkbar | default, selected, focus, selecting | role=listbox aria-multiselectable=true, role=option aria-selected, Shift+click range, Ctrl+A, Escape, Delete, live count | Multi-select list with inline bulk bar on wide containers; on a phone long press enters selection mode and the bulk bar docks at the bottom. |
| dialog | `.ds-dialog` | drawer | closed, open | native dialog with showModal, labelled, Escape closes, focus returns | Bottom sheet on a phone (top sheet if it holds a text field), centred dialog or right drawer from 600px. |
| menu | `.ds-menu` | danger, radio | closed, open, disabled | popover with role=menu, arrows, Home, End, Escape | Action sheet on a phone, popover at the trigger from 600px. |
| tooltip | `.ds-tooltip` |  | hidden, shown | role=tooltip via aria-describedby, control keeps its own name | Never shown on touch; a phone relies on visible labels. |
| palette | `.ds-palette` |  | closed, open, empty | combobox with listbox, / or Ctrl+K, arrows and Enter | Full screen search on a phone, palette near the top from 600px. |
| avatar | `.ds-avatar` |  | default, focus | labelled button opening the account menu | The account menu is an action sheet on a phone and a popover on a desktop. |
| signin | `.ds-signin` |  | default, invalid | native form with autocomplete username and current-password | Full width on a phone, a narrow centred card on a desktop. |
| layout | `.ds-page` | reading, wide | compact, expanded | no semantics of its own, use landmarks | Width decides layout, pointer decides control size; one column on a phone |
| progress-labelled | `.ds-progress` | indeterminate | determinate, indeterminate | progress element or role progressbar with a label | Say what is progressing; full width on a phone |
| enter-list | `.ds-enter-list` |  | default | none | Flat Log |
| notice-actions | `.ds-notice__actions` |  | hover (fine pointer), focus-visible | Buttons keep their own names; the notice keeps role status or alert. | Trailing slot, up to two buttons, wraps on a phone. |
| dialog-top | `.ds-dialog--top` | top-anchored | open, closed | Native dialog; focus and Escape as before. | Anchors to the top edge so the keyboard does not cover it. A dialog with a text field keeps this anchor through :has(). |
| nav-badge | `.ds-nav__badge` | count, dot (ds-nav__badge--dot) | default | Give the count to the item name (aria-label on the item), the badge itself is visual. | Sits on the top-right of the nav icon. Count uses the accent; the dot has no text. |
| signin-divider | `.ds-signin__divider` |  | default | Text label between two hairlines, read as a separator. | Hairlines are 1px fills, not borders, so the closed-box rule holds. |
| signin-oauth | `.ds-signin__oauth` |  | default | Each provider is a real button with its name. | Stacked full-width buttons at touch size. |
| values | `.` |  | default | none | Flat Log |
