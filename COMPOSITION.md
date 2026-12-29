# MANTO: composition

Where things go and how far apart they sit. Tokens and looks are in `DESIGN.md`.

## 1. One markup, two devices

A screen is written once and must work at 360px with a thumb and at 1440px with a mouse.

- **Width decides layout.** Use container queries (`@container`) with the classes of section 2. Steps: compact under 600, medium 600 to 839, expanded from 840; main and aside split from 700 of content width. Media width queries only for things in the top layer (dialog, menu, drawer), which have no container.
- **Pointer decides size.** `--size-ctl` is 44px for touch and 32px for a fine pointer. A hit area is never under 44px on touch.
- **Hover is extra.** Nothing is reachable only by hover, and hover styles are gated to `(hover: hover) and (pointer: fine)`.
- **Every gesture has a key and a button.** Every shortcut has a visible control.

Each part states what it becomes on a phone. The default translations:

| Need | Phone (compact) | Desktop (expanded) |
|---|---|---|
| Places | bottom nav | header places |
| Actions | primary in the thumb zone, the rest behind "More" | header, primary last |
| Dialog | bottom sheet | centred dialog |
| Side detail | sheet | right drawer or aside |
| Menu | action sheet | popover at the trigger |
| Table | one card per row, label beside value | table with sticky head |
| Hint on hover | visible text or tap to reveal | tooltip |
| Command search | full-screen search | palette, `/` or Ctrl+K |
| Two columns | stacked, main first | split |
| Edit a list | long press or swipe | row actions and selection keys |

## 2. Primitives

| Class | Does |
|---|---|
| `.ds-page` (`--reading`, `--wide`) | the scrolling column of regions |
| `.ds-stack` (`--tight`, `--related`, `--region`, `--section`) | vertical flow |
| `.ds-cluster` (`--end`, `--between`) | horizontal group that wraps |
| `.ds-attached` | a toolbar and the list or table it controls |
| `.ds-split` (`--aside-left`) | main and aside |
| `.ds-autogrid` | equal cards |
| `.ds-workspace` | dock, stage, inspector |

## 3. Spacing by relationship

| Token | px | Between |
|---|---|---|
| `--space-inline` | 4 | icon and label, value and unit |
| `--space-control` | 8 | buttons, chips, tabs |
| `--space-related` | 12 | label and field, toolbar and table |
| `--space-group` | 16 | groups in a card, fields in a form |
| `--space-region` | 24 | page regions |
| `--space-section` | 40 | sections of a long page |

Padding inside a container is never smaller than the gap between its children.

## 4. Region order

Skip what a screen does not need, never reorder.

1. System banner (under the header, outside the page)
2. Page header: title, facts, actions
3. Page notice
4. Figure strip
5. Tabs
6. Content (filter bar attached to its list or table)
7. Secondary content (aside, or below on a phone)

### Shell options that shape the header

`MANTO.shell(host, opts)` draws regions 1 and 2's frame; `js/app-shell.js` lists every option.

| Option | Effect |
|---|---|
| `title: text` or `{ text, onClick }` | names the screen instead of the lockup, two lines at most; with `onClick` it is a button that fills the free width, shows a chevron and announces a dialog. `setTitle(text)` renames it |
| `fold: true` | reading header: secondary actions stay behind "More" below 1000px |
| `actions[].primary` | last in the header; on a phone it moves to the thumb zone |
| `actions[].pinned` | a button at every width, phone included, never in "More"; a pinned primary gets no thumb button |

`back` pins a button left of the title. `dock` draws a screen's own actions in the thumb zone below 600px, in place of the places bar; mark the same actions `wideOnly` in `actions`. `compactFoot: 'hide'` drops the status bar below 600px when a bottom bar is there; the app then offers `openChangelog()` elsewhere.

### Reading (D-036)
Recipes: `template/screens/library.html`, `overview.html`, `reading.html`.

- Library: count, then a shelf of whole-card links. A progress bar appears only above zero.
- Long work: title, primary action naming what it opens, figures, "before you start", parts as dense lists. Secondary matter is disclosures, below on a phone, aside on a desktop.
- Reading: one chapter per view; explicit jumps push history; a section has its own address. Back, then the chapter title as the button that opens contents. Phone: dock. Desktop: contents left, one column, "on this page" from 1200px, slim rail.
- Search and contents are separate: search is a palette with a focused field, the contents sheet has no text input.

## 5. Containers

- Group with distance first. A card is for an object that can be opened, moved or refreshed by itself.
- One container per region. No card in a card, no table inside a card.
- One primary action per view.

## 6. Screen recipes

`template/screens/` holds one working file each: home, log, list and detail, settings, form, workspace, sign in, empty. Copy the nearest one.
