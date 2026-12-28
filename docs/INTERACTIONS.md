# Interactions

Touch and motion recipes. Each is one CSS file and one classic script, no dependencies. Load `js/core.js` first, then the recipe; each attaches `MANTO.<name>(element, options)` and returns `{ destroy() }`. Try them on the [review page](https://volpeinc.github.io/manto-ds-public/docs/index.html#interactions).

```html
<link rel="stylesheet" href="css/index.css">
<script src="js/core.js"></script>
<script src="js/swipe.js"></script>
<script>MANTO.swipe(document.querySelector('.ds-swipe'));</script>
```

## Drag-to-dismiss sheet

**Leave The Way You Came: a sheet enters from the bottom, so it is thrown back down.**

Open, then drag it down. A quick flick closes it, a slow short drag springs back. Catch it mid-flight. Escape closes too.

```text
Drag to dismiss a .ds-sheet. Commits on distance (40%) or a downward flick.
```

Files: [`js/sheet-drag.js`](../js/sheet-drag.js), [`css/recipes/sheet-drag.css`](../css/recipes/sheet-drag.css), [demo](../docs/recipes/sheet-drag.js).

## Swipe rows

**Fixed Sides: Edit is always left, Delete is always right. Short shows, full does.**

Drag a row right for Edit or left for Delete. A short swipe waits for a tap, a swipe across performs it. Tab reaches the buttons.

```text
Swipe rows with fixed sides (D-019): Edit on the left (swipe right), Delete on the right (swipe left).
Short swipe: the button shows and waits for a tap. Full swipe: the action runs.
Markup: .ds-swipe > .ds-swipe__side--start > button, .ds-swipe__side--end > button, .ds-swipe__content.
A full swipe clicks the side's button, so an app handles both paths with one click listener.
```

Files: [`js/swipe.js`](../js/swipe.js), [`css/recipes/swipe.css`](../css/recipes/swipe.css), [demo](../docs/recipes/swipe.js).

## Toggle

**The thumb tracks the finger 1:1, stretches along its travel and while pressed, and springs back round as it lands.**

Tap the switch, or drag the thumb past halfway or flick it. Tab to it and press Space or Enter.

```text
MANTO recipe: toggle. A switch button (role="switch"). Tap or Space/Enter flips it.
Drag the thumb: tracks 1:1, then a spring settles to whichever end the distance or
release velocity points to. The knob stretches along its travel (from its speed), stretches
while pressed, and springs back to round as it lands. Emits ds:change with { checked }.
```

Files: [`js/toggle.js`](../js/toggle.js), [`css/recipes/toggle.css`](../css/recipes/toggle.css), [demo](../docs/recipes/toggle.js).

## Tab indicator

**One active pill glides between tabs: its front edge leads and its back edge catches up, in either direction.**

Tap a tab, or focus the tablist and use Left and Right (Home and End jump to the ends). Drag is not used here: tabs are chosen, not flung.

```text
MANTO recipe: tab-indicator. A tablist with one active pill that glides between tabs.
The pill spans the whole tablist; two clip-path insets reveal the active window. The front
edge (the one facing the direction of travel) moves on a short spring, and the back edge
catches up on a longer one. Both directions. Arrow keys (wrapping), Home and End move and
select. Emits ds:change with { index }.
Markup: el is the tablist (position: relative, tabs fill its height), tabs are [role="tab"].
```

Files: [`js/tab-indicator.js`](../js/tab-indicator.js), [`css/recipes/tab-indicator.css`](../css/recipes/tab-indicator.css), [demo](../docs/recipes/tab-indicator.js).

## Long press

**Show the wait: the button fills while held, and letting go early costs nothing.**

Touch: press and hold the card. Mouse: hold or right click. Keyboard: Menu key or Shift+F10.

```text
long-press: the button fills from the bottom while held, then the actions open.
opts: { menu, duration, onOpen(el), onClose() }. menu is an optional [role=menu] element.
```

Files: [`js/long-press.js`](../js/long-press.js), [`css/recipes/long-press.css`](../css/recipes/long-press.css), [demo](../docs/recipes/long-press.js).

## Hold to confirm

**Destructive intent is held, not tapped: slow going in, fast coming back.**

Hold the button with finger, mouse, Space or Enter. Let go early to abort.

```text
hold-confirm: the button fills with a strong ease-out while held and slides back on early release.
opts: { duration, onConfirm(el) }. Screen reader "click" falls back to press twice.
```

Files: [`js/hold-confirm.js`](../js/hold-confirm.js), [`css/recipes/hold-confirm.css`](../css/recipes/hold-confirm.css), [demo](../docs/recipes/hold-confirm.js).

## Pull to refresh

**Resistance says where the edge is: the further past it, the less it gives.**

At the top of the list, drag down with finger or mouse. Keyboard: the Refresh button.

```text
pull-refresh: rubber-banded indicator on a scroll container.
opts: { onRefresh() => Promise }. Returns { refresh, destroy }; wire refresh() to a button for keyboard users.
```

Files: [`js/pull-refresh.js`](../js/pull-refresh.js), [`css/recipes/pull-refresh.css`](../css/recipes/pull-refresh.css), [demo](../docs/recipes/pull-refresh.js).

## Reorder

**The held row follows the finger 1:1, everyone else makes room.**

Drag a handle with finger or mouse. Keyboard: focus a handle, Alt+Up or Alt+Down. Escape aborts a drag.

```text
reorder: drag list rows, siblings move with FLIP, Alt+arrows from the keyboard.
el is the list, its element children are rows. A .ds-reorder__handle limits where a drag starts.
opts: { onReorder(from, to, row) }.
```

Files: [`js/reorder.js`](../js/reorder.js), [`css/recipes/reorder.css`](../css/recipes/reorder.css), [demo](../docs/recipes/reorder.js).

## Popover

**The panel grows out of its trigger, and Escape or a tap outside closes it with a faster exit.**

Tap the trigger to open. Tap outside, press Escape, or tap the trigger again to close. Escape returns focus to the trigger.

```text
MANTO recipe: popover. A dialog that scales and fades out of its trigger.
MANTO.popover(trigger, { panel }) where panel defaults to the .ds-popover in the trigger's parent.
One spring drives scale and opacity together, so open and close are interruptible.
Escape closes and returns focus to the trigger; a pointer down outside closes without moving focus.
Emits ds:open and ds:close on the trigger.
```

Files: [`js/popover.js`](../js/popover.js), [`css/recipes/popover.css`](../css/recipes/popover.css), [demo](../docs/recipes/popover.js).

## Scroll header

**The large title compresses under a solid bar plate that slides down and locks; transform only, never half-transparent.**

Scroll the list inside the frame. The bar plate slides down and locks cleanly. Reduced motion snaps at halfway.

```text
MANTO recipe: scroll-header. A large title collapses into a compact bar as content scrolls.
MANTO.scrollHeader(bar, { large, scroller, range }):
  bar       the compact bar plate, position: sticky at the top of the scroller, fixed height.
  large     the large title in the content flow, just below the bar's natural place.
  scroller  window (default) or the scrolling element.
  range     scroll distance over which the collapse runs (default: the large title's height).
Mechanical motion, transform only, never half-transparent. The large title scales down as it
travels under the solid bar plate, which slides down and locks at the top edge.
Reduced motion snaps cleanly at the midpoint.
```

Files: [`js/scroll-header.js`](../js/scroll-header.js), [`css/recipes/scroll-header.css`](../css/recipes/scroll-header.css), [demo](../docs/recipes/scroll-header.js).

## View morph

**The thing you touched is the thing that opens.**

Tap or click a card (Enter works too). Close with the button or Escape.

```text
view-morph: the card's surface grows into its detail view. Transforms and opacity only, text is never scaled.
Two nested clipping windows move against each other: the outer one owns the top edge, the inner one the bottom.
Markup inside el: [data-ds-list] holding [data-ds-morph="key"] buttons, and hidden
[data-ds-detail="key"] views (first child = the title the card shares), each with a [data-ds-close] button.
opts: { onChange(key|null) }.
```

Files: [`js/view-morph.js`](../js/view-morph.js), [`css/recipes/view-morph.css`](../css/recipes/view-morph.css), [demo](../docs/recipes/view-morph.js).

## Button progress

**The wait happens where the press happened: the button is the bar.**

Tap, click or press Enter. It turns back by itself.

```text
button-progress: the button narrows into its own progress bar and turns back when done.
opts: { run(report) => Promise, doneLabel }. report takes 0..1.
```

Files: [`js/button-progress.js`](../js/button-progress.js), [`css/recipes/button-progress.css`](../css/recipes/button-progress.css), [demo](../docs/recipes/button-progress.js).

## Origin menu

**A menu has a parent: it comes out of the button and goes back in.**

Tap the button and pick. Keyboard: Enter or arrows open, arrows move, Escape returns.

```text
origin-menu: the menu grows out of its button and shrinks back into it, like the popover.
el is the trigger. opts: { menu, onSelect(item) }. Wrap both in .ds-omenu (position: relative).
The menu sits below the button and never covers it. Scale 0.9 to 1 and opacity, from the
button's centre, on --dur-enter / --dur-exit, with CSS transitions (interruptible).
```

Files: [`js/origin-menu.js`](../js/origin-menu.js), [`css/recipes/origin-menu.css`](../css/recipes/origin-menu.css), [demo](../docs/recipes/origin-menu.js).

## Search expand

**The icon is the field folded up, so it unfolds from where it sits.**

Tap the glass. Escape or the cross folds it back.

```text
search-expand: the search icon button grows into the field and back.
el is a [role=search] form with a .ds-search__field input and a .ds-search__btn button. opts: { onSearch(query) }.
```

Files: [`js/search-expand.js`](../js/search-expand.js), [`css/recipes/search-expand.css`](../css/recipes/search-expand.css), [demo](../docs/recipes/search-expand.js).

## Liquid fill

**On is full, off is empty: the state is a level you can see.**

Tap to fill, tap again to drain. Space and Enter work.

```text
liquid-fill: a boolean button that fills with colour like a glass. State lives in aria-pressed.
The surface is a flat line: the fill rises as one solid level, with no waves.
opts: { onChange(pressed) }.
```

Files: [`js/liquid-fill.js`](../js/liquid-fill.js), [`css/recipes/liquid-fill.css`](../css/recipes/liquid-fill.css), [demo](../docs/recipes/liquid-fill.js).

## Wheel dial

**A wheel is an object: it turns, carries momentum and clicks into its detents.**

Drag or fling. Mouse wheel turns one notch. Focus and use the arrows, Page keys, Home, End.

```text
wheel-dial: a picker on a cylinder. Drag 1:1, fling, detents, mouse wheel, arrows.
opts: { items: string[], index, axis: 'y'|'x', label, onChange(index, item) }. Returns { set(i), destroy() }.
```

Files: [`js/wheel-dial.js`](../js/wheel-dial.js), [`css/recipes/wheel-dial.css`](../css/recipes/wheel-dial.css), [demo](../docs/recipes/wheel-dial.js).
