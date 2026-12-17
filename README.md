# Accessible Interactive Photo Gallery (ANG_Own Accessible_Photo Gal)

Final course project — built on top of the earlier **Interactive Photo Gallery**
homework (`upDate()` / `unDo()` display-area pattern), now upgraded for
accessibility and keyboard support.

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure: `#image` display area + six `<img class="preview">` thumbnails with alt text and event handlers |
| `gallery.js` | `upDate()` / `unDo()` (from the earlier homework) + new `addTabFocus()` for the onload event |
| `style.css` | Styling from the original gallery, adapted for six thumbnails |
| `images/` | Six SVG scene photos (sunrise, ocean, forest, city, desert, aurora) |
| `README.md` | This file |

## Assignment checklist

- **Six images**, each with descriptive **alternative text** (hover or Tab to one — its alt text is what appears in the display area).
- **Mouse events kept** — `onmouseover="upDate(this)"` and `onmouseleave="unDo()"` on every image.
- **Keyboard events added** — `onfocus="upDate(this)"` and `onblur="unDo()"` on every image, same pattern.
- **`onload` listener** — `<body onload="addTabFocus()">`.
- **`addTabFocus()`** — `console.log` message proving the event fired, then a **for loop** over every image adding `tabindex="0"` (tabindex is *not* hardcoded in the HTML — JavaScript adds it on page load, as required).
- **`console.log` in every function** so you can watch each event trigger in DevTools.

## Run locally

Keep all files together in this folder, then double-click `index.html`, or run
`python3 -m http.server 8000` and open http://localhost:8000

## Test

- **Mouse:** hover a thumbnail → its alt text + image appear in the display area; move away → it resets.
- **Keyboard:** press `Tab` → each image gets the orange focus outline in order; the display area updates exactly like a hover; `Shift + Tab` reverses.
- **Console:** open DevTools (F12) → you should see the `onload` message immediately, then logs for every hover/focus.

## Validate (screenshot clean results for submission)

1. **W3C Markup Validation Service** — https://validator.w3.org/
2. **WAVE** — https://wave.webaim.org/
3. **aXe DevTools** — browser extension scan

## Host

Merge the PR, then **Settings → Pages → Deploy from branch → main → root**.
Live at `https://hercang.github.io/ANG-Own-Accessible-Photo-Gal/`

## Peer review — expected issues to look for

- Missing or vague `alt` attributes ("image", "photo", or empty).
- `tabindex` hardcoded in the HTML instead of added by the onload function.
- Skipped heading levels (`<h1>` followed by `<h3>`).
- Missing `<title>` in `<head>`.
- `tabindex` values greater than 0, which break the natural tab order.
- Mouse handlers without matching keyboard handlers (`onfocus`/`onblur`).
- Event handlers present but no `console.log` to prove they fire.
