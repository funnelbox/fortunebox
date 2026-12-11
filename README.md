# FortuneBox website: deploy guide

Static site, no build step.

## Folder map
- `index.html`: Home (landing page with about, services, SIP calculator, how it works, partners, testimonial, contact, FAQs)
- `tools/index.html`: the separate Tools page (hero + 7 tool cards)
- `tools/apps/<name>/`: the seven tool pages. The consultation popup appears ONLY here, 5 seconds after a tool opens
- `services/<name>/`: six service detail pages (opened from each service card's Learn more)
- `privacy-policy/`, `terms/`, `disclaimer/`: footer pages, currently DRAFTS to replace with approved text
- `assets/`: css, js (`site.js`, `consultation-popup.js`) and images
- `404.html`, `robots.txt`, `sitemap.xml`, `favicon.ico`, `.htaccess` (Apache only)
- Railway files: `Dockerfile`, `Caddyfile`, `railway.json`, `.dockerignore`

## Test locally
Links use root paths, so use a small server: `cd fortunebox && python -m http.server 8000` then open http://localhost:8000

## Deploy on Railway
1. Put the folder contents at the root of a GitHub repository.
2. Railway: New Project, Deploy from GitHub repo, pick the repo. It detects the Dockerfile and builds.
3. Service, Settings, Networking: Generate Domain, and test the free `*.up.railway.app` address.
4. Same screen: Custom Domain, add `fortunebox.in` (and `www.fortunebox.in`), then add the DNS records Railway shows at your registrar.
   Many registrars cannot put a CNAME on the bare domain; use DNS with CNAME flattening or ALIAS (Cloudflare does).
5. Wait for DNS and the automatic HTTPS certificate, then open https://fortunebox.in.
Without GitHub: install the Railway CLI, then `railway login`, `railway init`, `railway up` inside this folder.

## Before going live
1. Domain is assumed to be https://fortunebox.in (canonical tags, sitemap, Caddyfile). Change it if different.
2. Remove or clearly label simulated data: hero live chart, market ticker, Tools chart.
3. Compliance review: claims, testimonials, registration numbers (ARN/RIA) in the Disclaimer page.
4. Social icon links in the footer are placeholders (`#`).
5. Nifty vs Gold is a "coming soon" page until its file is added.
6. Popup lead form: set the lead webhook inside `assets/js/consultation-popup.js` so leads are saved.
7. Replace screenshot-quality photos in `assets/img/` with originals (same file names).
8. Add analytics and submit `sitemap.xml` in Google Search Console.
