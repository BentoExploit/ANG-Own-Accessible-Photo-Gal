# Accessible Interactive Photo Gallery (ANG_Own Accessible_Photo Gal)

A single-file, dependency-free accessible photo gallery built for the final
course project.

## Files

| File | Purpose |
|---|---|
| `index.html` | The whole site: 6 `<figure>` elements with alt text, CSS, and all JavaScript event handlers |
| `images/` | Six SVG photos used by the gallery |
| `README.md` | This file |

## Features (assignment checklist)

- **Six images** — each in a `<figure>` with descriptive **alternative text** and a `<figcaption>`.
- **Mouse events (kept from earlier homework)** — `onmouseover="addGlow(event)"` and `onmouseleave="removeGlow(event)"` on every figure; the `glow` class scales the figure and adds a blue glow.
- **Keyboard events (new)** — `onfocus="addFocus(event)"` and `onblur="removeFocus(event)"` on every figure, following the same inline-handler pattern; the `focused` class adds a high-contrast orange outline.
- **`onload` listener** — `<body onload="addTabFocus()">` runs once when the page finishes loading.
- **`addTabFocus()` function** — logs to the console ("onload event fired…"), grabs all `<figure>` elements with `getElementsByTagName("figure")`, and uses a **for loop** to `setAttribute("tabindex", "0")` on each one so keyboard users can Tab to every photo.
- **`console.log` messages** in every handler so you can watch each event fire in the browser DevTools console.

## How to run locally

Keep `index.html` and the `images/` folder together, then either:

- double-click `index.html`, or
- from this folder run `python3 -m http.server 8000` and open http://localhost:8000

## How to test

- **Mouse:** hover a photo → it glows and scales up; move away → it resets.
- **Keyboard:** press `Tab` repeatedly → each figure gets an orange focus outline in order; `Shift + Tab` goes backward; the outline clears on blur.
- **Console:** open DevTools (F12) → Console — you should see the `onload` message immediately, then a log line for every hover/focus event.

## Validation steps (submit screenshots of clean results)

1. **W3C Markup Validation Service** — https://validator.w3.org/ (upload file or paste markup). Expect: "Document checking completed. No errors or warnings."
2. **WAVE** — https://wave.webaim.org/ or the browser extension. Expect: 0 errors, 0 contrast errors.
3. **aXe DevTools** — browser extension → scan the page. Expect: 0 violations.

## Hosting

Publish with **GitHub Pages** (Settings → Pages → deploy from branch, root),
or drag the folder into **Netlify Drop** (https://app.netlify.com/drop). Both
are free and host static HTML instantly.

## Peer review notes — common mistakes to look for

- Missing `alt` attribute on one or more images (WAVE/aXe flag this as an error).
- Alt text that is empty, vague ("image", "photo"), or duplicates the caption verbatim instead of describing the picture.
- Skipping heading levels (e.g., `<h1>` followed by `<h3>`) — flagged by validators and WAVE.
- Missing `<title>` in the `<head>` — flagged by W3C validator.
- Using `tabindex` values greater than 0 (breaks natural tab order); `tabindex="0"` is the correct accessible value.
- Forgetting the `onload` handler, or adding `tabindex` before the page loads (i.e., not inside a load event / at the end of body).
- Focus handlers attached but `tabindex` never added — keyboard focus then never reaches the figures.
