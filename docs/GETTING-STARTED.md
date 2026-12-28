# Getting started

1. Copy `css/`, `tokens/`, `fonts/` (and `js/` for interactions) next to each other in your app.
2. Link the stylesheet and choose a look on the root element.

```html
<!doctype html>
<html lang="en" data-theme="tokyo-night" data-style="material">
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <link rel="stylesheet" href="css/index.css">
</head>
<body>
  <button class="ds-btn ds-btn--primary">Let's go</button>
</body>
</html>
```

## The five axes

| Attribute | Values |
|---|---|
| `data-theme` | tokyo-night (default), gruvbox, osaka-jade, tsukuyomi, jet-grind-radio, flexoki-light |
| `data-style` | terminal, material (default) |
| `data-type` | mono, flex, soft, editorial |
| `data-motion` | crisp, expressive, soft, calm |
| `data-density` | compact, regular (default), comfortable |

## Tokens

`tokens/tokens.json` is the source, `tokens/tokens.css` the output. Colours: `--bg --s1 --s2 --s3 --pop --ac --tp --ts --tm --ok --err --edit --star --line`. Scales: `--space-* --size-* --text-* --dur-* --ease-* --z-*`. Use tokens, never literals.

## Starter app

`template/` is a small phone shell with navigation, a drag sheet, swipe rows and a toggle. [Open it](https://volpeinc.github.io/manto-ds-public/template/index.html).
