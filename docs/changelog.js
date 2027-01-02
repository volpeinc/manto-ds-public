window.CHANGELOG = {
 "releases": [
  {
   "version": "0.21.0",
   "date": "2027-01-02",
   "items": [
    {
     "type": "new",
     "text": "Login screens: sign in, sign up and reset password share one contract (data-auth, the ds-signin shell, one primary action, an error region, a privacy link and links between the three). template/screens/signup.html and reset.html are new; app-check enforces the contract on every login form."
    },
    {
     "type": "new",
     "text": "Menus: settings list rows with a value, a switch or a chevron (ds-settings), an action sheet built on the dialog (ds-actionsheet), and a callout for long text (ds-callout). Onboarding is a screen recipe in template/screens/onboarding.html."
    },
    {
     "type": "fixed",
     "text": "Hidden login regions (error notice, fields, primary action) stay hidden inside a login form."
    }
   ]
  },
  {
   "version": "0.20.0",
   "date": "2027-01-02",
   "items": [
    {
     "type": "breaking",
     "text": "Nine palettes replace the six themes: den (default), carta, ambra, cloro, piombo, gesso, cenere, spray and nebbia. The old theme names still work as aliases; the Android target has only the new names."
    },
    {
     "type": "better",
     "text": "Hub, Kit, Foundations and Starter share one studio chrome, with standard Info and Login screens."
    },
    {
     "type": "better",
     "text": "VOLPE marks are updated and app-check enforces the brand rules."
    },
    {
     "type": "new",
     "text": "Toggle has two smaller sizes, ds-toggle--sm and ds-toggle--xs."
    }
   ]
  },
  {
   "version": "0.19.0",
   "date": "2026-12-31",
   "items": [
    {
     "type": "new",
     "text": "The Android target carries Geist, IBM Plex Sans, Fraunces, Nunito and Roboto Flex as TTF next to JetBrains Mono, so an app can offer a choice of type."
    }
   ]
  },
  {
   "version": "0.18.0",
   "date": "2026-12-29",
   "items": [
    {
     "type": "new",
     "text": "One index page lists every mockup: screens, parts, interactions and foundations. Kit and Foundations link back to it."
    }
   ]
  },
  {
   "version": "0.17.1",
   "date": "2026-12-29",
   "items": [
    {
     "type": "fixed",
     "text": "Android icons with an empty layer no longer crash the app that loads them."
    }
   ]
  },
  {
   "version": "0.17.0",
   "date": "2026-12-29",
   "items": [
    {
     "type": "new",
     "text": "Android target in targets/android: Kotlin tokens for every theme, vector icons from apps/ and JetBrains Mono as TTF. vendor.mjs can copy chosen folders only."
    }
   ]
  },
  {
   "version": "0.16.2",
   "date": "2026-12-29",
   "items": [
    {
     "type": "fixed",
     "text": "Unfilled ladder rungs have an edge, so they read on light themes."
    }
   ]
  },
  {
   "version": "0.16.1",
   "date": "2026-12-29",
   "items": [
    {
     "type": "fixed",
     "text": "Turning the wheel dial back before it lands takes back the earlier ds:input."
    }
   ]
  },
  {
   "version": "0.15.1",
   "date": "2026-12-29",
   "items": [
    {
     "type": "fixed",
     "text": "The wheel dial says where it is heading (ds:input), so a choice confirmed mid-spring is not lost."
    }
   ]
  },
  {
   "version": "0.15.0",
   "date": "2026-12-29",
   "items": [
    {
     "type": "new",
     "text": "Soft selection: set data-selection=\"soft\" and the current item is a soft fill with no outline."
    },
    {
     "type": "new",
     "text": "Value cells over a compact wheel, an even scale of chips, and training parts: what a set changed, a ladder, supersets and a warm-up tone."
    }
   ]
  },
  {
   "version": "0.14.1",
   "date": "2026-12-29",
   "items": [
    {
     "type": "fixed",
     "text": "The app check skips vendored folders, so an app carrying its copy of MANTO passes."
    }
   ]
  },
  {
   "version": "0.14.0",
   "date": "2026-12-29",
   "items": [
    {
     "type": "new",
     "text": "Reading parts: library, long work and reading screens, a back button and a phone dock in the shell, code blocks with Copy, a quick settings panel, grouped search and a slim jump rail."
    },
    {
     "type": "better",
     "text": "Light theme control edges are stronger, dense list rows are shorter and the selected one is outlined, wrapping tables can name their rows, and callouts fill the reading column."
    },
    {
     "type": "fixed",
     "text": "Places in the header show again on wide screens, and link buttons are no longer underlined."
    }
   ]
  },
  {
   "version": "0.13.0",
   "date": "2026-12-29",
   "items": [
    {
     "type": "breaking",
     "text": "Gravva parts left the core: icons and logo are in apps/gravva/, set tile, heat grid and glyph bars are in css/domains/training and load with css/domains/training.css."
    }
   ]
  },
  {
   "version": "0.12.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "Calendar with week strip and agenda, line chart, routine parts, settings list, action sheet, callout, and calendar and onboarding screens."
    },
    {
     "type": "new",
     "text": "A palette generator: one hue to a theme that passes the contrast audit."
    }
   ]
  },
  {
   "version": "0.11.1",
   "date": "2026-12-28",
   "items": [
    {
     "type": "fixed",
     "text": "Diagram labels no longer overflow their boxes at larger text sizes."
    }
   ]
  },
  {
   "version": "0.11.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "From Gravva: swipe rows can ignore zones, take a tap and use keys; reorder works with React lists, long press and across lists; long press can show a ring; header slots, a feature nav item, badge tones, card rows and more."
    },
    {
     "type": "better",
     "text": "Scrolling rows can keep the chosen option in view."
    }
   ]
  },
  {
   "version": "0.10.1",
   "date": "2026-12-28",
   "items": [
    {
     "type": "fixed",
     "text": "App screens no longer scroll by a few pixels: the header and footer stay put and only the content scrolls."
    }
   ]
  },
  {
   "version": "0.10.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "Term chips, a fourth text size (xlarge), and header actions that stay visible when the rest fold."
    },
    {
     "type": "fixed",
     "text": "Terms no longer jump the page inside an app, toasts show above dialogs, narrow tables keep their column names for screen readers, long chapter titles wrap, and setTitle works."
    }
   ]
  },
  {
   "version": "0.9.1",
   "date": "2026-12-28",
   "items": [
    {
     "type": "fixed",
     "text": "The jump rail ticks are visible."
    },
    {
     "type": "new",
     "text": "An interaction check clicks and types through the parts that only exist once used."
    }
   ]
  },
  {
   "version": "0.9.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "Long-form text, a wrapping table and list row, an inline term, a disclosure section, a file picker, diagrams and a chapter jump rail."
    },
    {
     "type": "new",
     "text": "A reading header: a screen title with its actions folded behind More."
    },
    {
     "type": "better",
     "text": "The studio mark styles load with the kit, and vendoring copies the font licences."
    }
   ]
  },
  {
   "version": "0.8.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "data-scale text size, data-v fill levels, MANTO.place for script-driven movement, and an app check that can ban inline style."
    },
    {
     "type": "new",
     "text": "Header options: a screen title instead of the lockup, and bottom tabs at every width."
    },
    {
     "type": "new",
     "text": "Button, chip, segment, list, card, bar, notice, dialog, nav, sign in, stepper and set tile variants for Gravva."
    },
    {
     "type": "fixed",
     "text": "Card shadows are light on the light theme, and table checkboxes no longer touch the border."
    }
   ]
  },
  {
   "version": "0.7.1",
   "date": "2026-12-28",
   "items": [
    {
     "type": "fixed",
     "text": "The tab pill and the busy button bar no longer keep fully round ends."
    }
   ]
  },
  {
   "version": "0.7.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "breaking",
     "text": "The rounded style is now called studio. data-style=\"material\" still shows it; rename it in apps, and rename any --m3-* variable to --studio-*."
    }
   ]
  },
  {
   "version": "0.6.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "better",
     "text": "The rounded style is subtly rounded everywhere: switches, chips, avatars and bars lose their pill shapes, and no box stays square."
    }
   ]
  },
  {
   "version": "0.5.1",
   "date": "2026-12-28",
   "items": [
    {
     "type": "fixed",
     "text": "A long context title no longer pushes the header controls off a phone screen."
    }
   ]
  },
  {
   "version": "0.5.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "better",
     "text": "One spacing scale with roles, one corner family and one surface model for both styles. No pill buttons."
    },
    {
     "type": "fixed",
     "text": "Every border is closed, boxes never touch, and no scrollbar is drawn."
    },
    {
     "type": "new",
     "text": "A geometry check measures every screen at both widths and fails the build on a breach."
    }
   ]
  },
  {
   "version": "0.4.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "Composition rules, layout primitives and eight screen recipes, each for phone and desktop."
    },
    {
     "type": "new",
     "text": "Kit bench: every part and screen at both widths side by side."
    },
    {
     "type": "new",
     "text": "Forms, feedback, overlays, page furniture, tables, list rows, charts, keyboard and selection, state layer."
    },
    {
     "type": "new",
     "text": "Agent contract, app check, versioning, vendoring, Qt and Tauri targets, tests and CI."
    },
    {
     "type": "breaking",
     "text": "On a phone the shell draws the bottom nav and the primary button. Remove any hand-built one."
    }
   ]
  },
  {
   "version": "0.3.0",
   "date": "2026-12-28",
   "items": [
    {
     "type": "new",
     "text": "One app frame for every VOLPE app: header row and status bar, built by MANTO.shell."
    },
    {
     "type": "new",
     "text": "Version tag opens this list, with a dot until you have read it."
    },
    {
     "type": "fixed",
     "text": "Contrast audit and colour swatches read the right colours."
    }
   ]
  },
  {
   "version": "0.2.0",
   "date": "2026-12-20",
   "items": [
    {
     "type": "new",
     "text": "Sixteen touch and motion recipes."
    },
    {
     "type": "better",
     "text": "Keyboard actions respond instantly, bounce only follows a drag."
    }
   ]
  }
 ]
};
