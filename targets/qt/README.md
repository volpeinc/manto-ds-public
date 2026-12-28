# MANTO for Qt widget apps

Load one generated sheet: `app.setStyleSheet(Path("manto-tokyo-night.qss").read_text())`. Regenerate with `npm run targets`.

The rules that do not come from the sheet, keep by hand (COMPOSITION.md): header row with the app name "<name> by VOLPE", one primary (default) button per view, status bar with name and version from the app's changelog on the left and data status on the right, spacing 4, 8, 12, 16, 24 by relationship. There is no phone layout: give the window a minimum width and let docks collapse.
