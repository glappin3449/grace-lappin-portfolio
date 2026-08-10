# Grace E. Lappin — Portfolio

Production build of the one-page portfolio homepage. Static HTML/CSS/JS,
no build step, no dependencies, no framework.

## File structure

```
.
├── index.html              Semantic HTML5, all page content
├── css/
│   └── style.css            Full stylesheet (design tokens, components, motion)
├── js/
│   └── main.js               Progressive-enhancement JS (3 small modules)
└── assets/
    └── images/                Optimized photo + logo assets
```

## Previewing locally

No build step is required — but opening `index.html` directly via
`file://` will work for a quick look, though it's better to serve it over
`http://` locally (some browsers restrict things like `loading="lazy"`
behavior over `file://`). Any of these work:

```bash
# Python (built in on macOS/Linux)
python3 -m http.server 5500

# Node, if you have it
npx serve .
```

Then open `http://localhost:5500`.

In VS Code, the **Live Server** extension is the fastest option — right-click
`index.html` → "Open with Live Server."

## Deploying

This is a fully static site — drag-and-drop or connect the repo to any of:

- **Netlify** — drag the project folder onto app.netlify.com/drop, or connect
  the GitHub repo for continuous deploy.
- **Vercel** — `vercel deploy` from this directory, or connect the repo.
- **GitHub Pages** — push to a repo, enable Pages on the `main` branch root.

No environment variables, no build command, no install step needed.

## Things to finish before going live

Everything below is intentionally left as a clearly-labeled placeholder so
it's easy to find and replace.

1. **Résumé download** — `index.html`, Contact section. Find:
   `data-placeholder="resume-pdf"` and replace `href="#"` with the real PDF
   path (e.g. `assets/documents/grace-lappin-resume.pdf`, after adding the
   file to `assets/`).

2. **Project presentation links** — `index.html`, Selected Projects section.
   Each "View Presentation ↗" button has a unique, greppable placeholder:
   - `PLACEHOLDER_LINK_KILLER_BROWNIE`
   - `PLACEHOLDER_LINK_ABBOTT_PEDIALYTE`
   - `PLACEHOLDER_LINK_NOOMA`
   - `PLACEHOLDER_LINK_OXFORD_GROUP`

   Replace each with the corresponding public Google Drive link.

3. **Company/project logos** — `assets/images/`. Filenames are self-
   descriptive (`logo-the-web-guys.png`, `logo-killer-brownie.png`, etc.).
   Swap any file for a higher-resolution version without touching
   `index.html`, as long as the filename stays the same — or update the
   `src` attribute if you rename it.

## Accessibility notes

- Respects `prefers-reduced-motion` (disables the ribbon animation and
  hover/scroll transforms for anyone with that OS setting on).
- Fully usable with JavaScript disabled — scroll-reveal content and the
  "View More Work" panel both have `<noscript>` fallbacks that make
  everything visible by default.
- One known, intentional exception: the colophon text at the very bottom
  of the page is set at low contrast (~2.8:1) by design request. Everything
  else on the page meets WCAG AA (4.5:1+).

## Browser support

Modern evergreen browsers (Chrome, Safari, Firefox, Edge). Uses
`IntersectionObserver`, CSS Grid, and CSS custom properties — no polyfills
included, as these have been universally supported for years.
