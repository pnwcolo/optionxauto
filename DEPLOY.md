# Deploy Guide — Option X Auto

This project is ready to deploy to **Netlify** via GitHub. Follow these steps in order.

---

## 1. Put the project on GitHub

From a terminal in the project folder:

```bash
cd "/Users/tb_macbookair/Documents/optionxauto"

# Initialize git
git init
git branch -M main

# Stage and commit
git add .
git commit -m "Initial commit — Option X Auto site ready for Netlify"
```

Create the GitHub repository. Either via the web (github.com → New repository) or with the `gh` CLI:

```bash
# Web: create repo named "optionxauto", do NOT initialize with README
# Then:
git remote add origin https://github.com/<your-username>/optionxauto.git
git push -u origin main

# OR with gh CLI:
gh repo create optionxauto --public --source=. --remote=origin --push
```

---

## 2. Connect Netlify

1. Go to [app.netlify.com](https://app.netlify.com) → sign in (GitHub login is easiest).
2. Click **Add new site → Import an existing project → GitHub** → authorize if prompted → pick the `optionxauto` repo.
3. On the build settings screen:
   - **Branch to deploy:** `main`
   - **Build command:** *(leave empty)*
   - **Publish directory:** `.` *(already set in `netlify.toml`)*
4. Click **Deploy site**. First deploy takes ~30 seconds.

Netlify will assign a random URL like `https://calm-toast-abcd12.netlify.app`. You can rename it: **Site configuration → Site details → Change site name** → pick something like `optionxauto`. That gives you `https://optionxauto.netlify.app`.

---

## 3. Verify

Once the first deploy is green, test these in a browser:

- [ ] Home, Services, About, Contact all load and navigate correctly
- [ ] About page: `about_us.jpg` renders, muted logo stamp + divider band appear
- [ ] Footer Facebook link opens in a new tab
- [ ] "Email the shop" button opens a mailto draft
- [ ] Service images have no "01 · Category" overlay
- [ ] `https://<your-site>.netlify.app/robots.txt` loads
- [ ] `https://<your-site>.netlify.app/sitemap.xml` loads
- [ ] Visit a bogus path like `/nonsense` — the branded 404 page appears
- [ ] Run the URL through [Google Rich Results Test](https://search.google.com/test/rich-results) — the AutoRepair JSON-LD should validate with no errors

---

## 4. Custom domain (when ready)

1. In Netlify: **Domain management → Add custom domain** → enter `optionxauto.com` (or whatever you register).
2. Netlify will show DNS records to add at your registrar. Two options:
   - **Easiest:** use Netlify DNS (Netlify becomes your nameserver). Point your registrar at the Netlify nameservers. Everything else is automatic.
   - **Keep existing DNS:** add the `CNAME` / `A`-record values Netlify shows.
3. HTTPS auto-provisions via Let's Encrypt within a few minutes. Do not skip this.

---

## 5. After the custom domain is live — tell me

Once you know the final domain, I'll swap the placeholder `https://optionxauto.com/` in these spots so metadata and schemas match the real URL:

- `index.html` — `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` / `image` / `logo`
- `robots.txt` — sitemap URL
- `sitemap.xml` — the `<loc>` entry

Then commit + push → Netlify redeploys automatically.

---

## 6. Post-launch checks

- **Facebook preview:** paste the live URL into [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/). Should show the correct title, description, and og:image. If not, click "Scrape Again."
- **Twitter / LinkedIn:** they read the same Open Graph tags — no separate setup.
- **Google Search Console:** add the site, submit the sitemap. I can provide the verification meta tag when you're ready.
- **Lighthouse audit:** Chrome DevTools → Lighthouse tab → Generate report. Expect SEO 95+; Performance will be in the 60–80 range because of the in-browser Babel transpilation (this is the known Phase-2 improvement below).

---

## Future optimization (not blocking)

The site currently works but has two production-quality issues that a Phase 2 migration would solve:

1. **React and Babel are development builds loaded from a CDN** and JSX is transpiled in the browser. This adds 1–2 seconds to first paint and ships ~300 KB of code visitors never need to see.
2. **Images are embedded as base64 in a `window.__IMG` block** inside `index.html`, bloating the HTML to ~1.2 MB. Extracting them as real JPGs in `assets/img/` would halve the page size and let Netlify's CDN serve them efficiently.

The fix for both is the same: migrate to Vite + React with pre-rendering (see `PROJECT-REVIEW.md` section 5 for the full plan). Do it when SEO results plateau or when content needs change often enough that a proper dev loop pays for itself.

---

## Files in this repo (reference)

- `index.html` — the live site
- `404.html` — custom 404 page
- `robots.txt`, `sitemap.xml` — crawler guidance
- `netlify.toml` — Netlify build + headers config
- `.gitignore` — ignored files
- `assets/img/` — external image assets
- `assets/css/site.css`, `assets/js/app.jsx` — source mirrors of the CSS and JSX inlined in `index.html`; kept in sync for maintenance
- `uploads/`, `scraps/` — archive material from earlier iterations; safe to ignore, will still be deployed (they're not linked from anywhere)
- `PROJECT-REVIEW.md` — the client-facing project review and roadmap
- `DEPLOY.md` — this file
