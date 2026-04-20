# Option X Automotive — Website

Static site for Option X Automotive, a one-person repair shop in Snohomish
County, WA.

Four pages, plain HTML/CSS/JS — no build step, no framework. Double-click
`index.html` and it runs.

## Files

```
index.html                 Home
services.html              Services + "What we won't take on"
about.html                 About + principles + mission quote
contact.html               Mailto contact page
assets/
  css/main.css             All styles (custom properties)
  js/main.js               Mobile nav + scroll reveal
  img/
    logo.png               Brand mark (OX monogram + wordmark, nav + footer + favicon)
    hero.jpg               Engine bay — home hero
    automotive.jpg         Oil service
    diesel.jpg             Diesel engine work
    diagnostics.jpg        Cylinder head inspection
    small-equipment.jpg    Riding mower
    marine.jpg             Boat in a workshop
```

## Before launch — swap these

1. **Email address.** Currently `hello@optionxauto.com` is a placeholder.
   Find/replace across the four HTML files. Appears in:
   - The nav "Email Us" button (`contact.html` anchor)
   - Each page's footer
   - `contact.html` main CTA (includes a pre-filled `subject` + `body`)

2. **Photos (optional).** All six `.jpg` files under `assets/img/` are
   royalty-free stock from Pexels. Swap any of them for real shop photos
   using the same filenames and it all just works. Target dimensions:
   - `hero.jpg` — landscape, ~1600×1200 (the hero frame is 4:5)
   - all others — landscape, ~1400×933 (displayed 5:4)

3. **Logo.** `assets/img/logo.png` drives the nav, footer, and favicon.
   Drop a higher-res or updated version there and everything picks it up.
   The footer applies a `filter: brightness(0) invert(1)` so the logo
   displays as a white silhouette on the dark footer — if you want the
   full-color brand there too, remove that line in `main.css` under
   `.footer__brand img`.

## Hosting

Any static host works. Easiest paths:

- **Netlify (drag-and-drop):** `netlify.com/drop`, drag this folder in.
  Site is live with a `.netlify.app` URL in under a minute. Add a custom
  domain in the dashboard.
- **GitHub Pages:** push this folder to a repo, enable Pages from the
  repo settings (main branch, `/` root).
- **Cloudflare Pages:** connect the repo, build command empty, output
  directory `/`.
- **Shared host / cPanel:** upload the folder's contents via SFTP to the
  public HTML directory.

## Development

No tooling required. Edit HTML/CSS/JS in any editor and reload.

If you want auto-reload while editing, run a tiny local server:

```sh
python3 -m http.server 8080
# then open http://localhost:8080
```

## Design notes

- Typography: **Big Shoulders Display** (headlines), **Fraunces** (body),
  **Space Mono** (eyebrow labels and numerals). Loaded from Google Fonts.
- Palette is driven by CSS custom properties at the top of `main.css`.
  Change `--navy`, `--red`, `--bone` there and the whole site updates.
- Motion respects `prefers-reduced-motion`.
- No analytics, trackers, or cookies. Add them if you want; nothing to
  remove if you don't.

## Photo credits

All photos from [Pexels](https://www.pexels.com) or
[Unsplash](https://unsplash.com) and are free for commercial use without
attribution. If you'd like to credit the photographers, open the site
source for the photo ID and search Pexels/Unsplash to find the creator.
