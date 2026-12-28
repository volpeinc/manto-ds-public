# MANTO: versions and how apps take them

## One source
`docs/changelog.js` holds the version and the notes. `package.json` follows it (`npm run check` fails otherwise). `CHANGELOG.md` is generated: `npm run changelog`.

## What the number means
| Bump | When |
|---|---|
| patch | a fix that changes nothing an app sees on purpose |
| minor | something new: component, variant, token, theme |
| major (minor while 0.x) | anything that can change how an existing screen looks or behaves |

A visual change is never a patch. A rename needs one minor release with an alias and a migration note.

## Releasing
1. Add the entry on top of `docs/changelog.js`, set the same version in `package.json`.
2. `npm run changelog && npm run check && npm test`
3. Commit, tag `vX.Y.Z`, push with the owner's OK.

## Consuming
An app pins a tag and copies the kit, it never edits the copy:

    node <manto>/scripts/vendor.mjs vX.Y.Z vendor/manto

This writes `css`, `js`, `tokens`, `fonts`, `brand` and a `VERSION` file from that tag. Upgrading is running it with a newer tag, reading the notes, looking at every screen at phone and desktop width, then `node <manto>/scripts/app-check.mjs`.

Consumers are listed in `consumers.json`.
