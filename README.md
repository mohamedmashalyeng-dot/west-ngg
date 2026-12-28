# WEST NGG website

Arabic (RTL) company site for WEST NGG / Nabil Ghobrial Group. Pages are generated into plain static HTML by a small Node script. The site has no runtime framework and no npm dependencies.

## Commands

| Command | What it does |
| --- | --- |
| `npm run build` | Writes the site to `dist/` (pages, assets, `sitemap.xml`, `robots.txt`). |
| `npm run check` | Checks `dist/` for broken internal links and anchors, missing `alt`, duplicate ids, broken ARIA references, one `<h1>` per page, and titles/descriptions. |
| `npm run dev` | Builds, then serves `dist/` at http://localhost:4173. |
| `node scripts/serve.mjs --mock-form=success` | Same server, with a **fake** contact endpoint for testing the form's states locally (`success`, `error` or `slow`). Never used in production. |

Requires Node 18 or newer.

## Where things live

```
src/content/      All text and facts (edit these to change copy)
  site.mjs        Contact details, navigation, routes, form settings and messages
  company.mjs     Stats, founder, story, companies, principles, vision/mission/values
  projects.mjs    Meeting Point Mall, غرب الجامعة (slug `westen`), previous works, areas, projects menu
  investment.mjs  FAQ topics (one page each) and project examples
  privacy.mjs     Privacy policy sections
src/pages/        One builder per page type (home, about, projects, project, investment, contact, privacy, 404)
src/components/   Shared pieces: layout (head/header/footer), UI blocks, page sections, icons
src/assets/       main.css, main.js, images (WebP photos + brand PNGs + manifest.json), video/ (home hero loop)
scripts/          build, serve, check, optimize_image.py
```

### Editing content

- **Text:** change the strings in `src/content/*.mjs`, then run `npm run build`.
- **A project field you don't have yet** (status, delivery date, payment plan, and so on): leave it out. Templates only render fields that exist.
- **A previous project:** add an object to `previous` in `projects.mjs`; it appears on the previous-works page and projects page.
- **New FAQ:** add `{ q, a }` to a topic in `investment.mjs` (`a` can be a string or a list of paragraphs).

### Adding a photo

```
python -m pip install pillow
python scripts/optimize_image.py path/to/photo.jpg karma-7 1200 640
```

This writes WebP copies to `src/assets/img/photos/` and registers `karma-7` in `manifest.json`. Use it in content by name (for example `image: 'karma-7'`). All photos are served from this site; nothing is hotlinked.

## Routes

| Path | Page |
| --- | --- |
| `/` | Home |
| `/من-نحن/` | قصتنا (our story) |
| `/مشاريعنا/` | All projects |
| `/projects/` | Meeting Point Mall landing page |
| `/غرب-الجامعة/` | غرب الجامعة – أكتوبر بارك (residential). The building name WESTEN is not shown anywhere on the site. |
| `/أعمالنا-السابقة/` | Previous works: Grand Heights, Al Karma, Jazel |
| `/الأسئلة-والاستثمار/` | FAQ & investment: six topics |
| `/الأسئلة-والاستثمار/<topic>/` | One page per FAQ topic (accordion) |
| `/تواصل-معنا/` | Contact |
| `/privacy-policy/` | سياسة الخصوصية (privacy policy), linked from the footer and the contact form |

The old project pages `/الكرمة/`, `/grand-hights/` and `/جازل/` redirect to their card on `/أعمالنا-السابقة/` (the card opens automatically). `/about/`, `/investment-faq/` and `/projects/meeting-point-mall/` also redirect.

Map embeds use Google Maps search queries set in `projects.mjs` (`mapQuery`, `mapCenter`, and per-place `q`). Replace them with exact pins when available.

## Contact form

`src/server/contact.php` is the form's backend. The build copies it to `dist/contact.php` and fills in the recipient (`contact.email`) and the topic list (`contactForm.interests`) from `site.mjs`. It needs PHP 7.4+ and PHP `mail()`. No database and no extensions are required.

The protocol: `POST /contact.php` with `action=init` returns `nonce` and `token`. Then `action=send` sends `full_name`, `phone`, `email`, `interest`, `message`, `consent`, the `website` honeypot, `nonce` and `token`. Each valid enquiry is emailed to info@westngg.com, with the visitor's email as Reply-To.

- **Spam protection:** the endpoint answers same-origin requests only. Tokens are HMAC-signed and rejected if younger than 2 seconds or older than 2 hours. A filled honeypot is silently accepted and dropped. Each IP may send 5 messages per 10 minutes.
- **Private folder:** on first use the script creates `.westngg-contact/` one level above the site folder (outside `public_html` on Hostinger). It holds the signing key and the rate-limit counters. Deleting the folder is safe: the key is regenerated, and open forms simply fetch a new token.
- **Success message:** it appears **only** after the server returns `success: true`. In local preview there is no PHP, so the form correctly shows an error. Use `--mock-form` to test the form's states.
- **Project pre-fill:** project pages link to `/تواصل-معنا/?project=<slug>`, which pre-selects the topic and pre-fills the message with that project's name.

## Deploying

### Preview on GitHub Pages

`.github/workflows/pages.yml` builds the site on every push to `main` and publishes it to `https://mohamedmashalyeng-dot.github.io/west-ngg/`. One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

The preview build runs with `BASE=/west-ngg`, which prefixes every internal link, marks all pages `noindex` and blocks crawlers in `robots.txt`. GitHub Pages cannot run PHP, so the preview build leaves the contact form without an endpoint and it shows the phone/WhatsApp fallback instead. To test a preview build locally: `BASE=/west-ngg node scripts/build.mjs`.

### Production (westngg.com)

The site runs on Hostinger. WordPress was moved to old.westngg.com.

**Automatic:** `.github/workflows/deploy.yml` deploys every push to `main` (or a manual run from the Actions tab). It builds and checks the site, backs up the live files to `~/backups/github-deploys/` on the server (keeps the last 10), then rsyncs `dist/` into `public_html`. The sync never touches `old/` (old.westngg.com), `new/` (new.westngg.com) or `.private/`. It needs these repository secrets: `SSH_HOST`, `SSH_PORT`, `SSH_USER`, `SSH_PRIVATE_KEY` (a deploy-only key whose public half is in the server's `~/.ssh/authorized_keys`) and `SSH_KNOWN_HOSTS` (output of `ssh-keyscan -p <port> <host>`).

**Manual:** build `dist/` without `BASE`:

1. Run `npm run build` and `npm run check`.
2. Upload **the contents** of `dist/` into `public_html` of westngg.com. Include `.htaccess` and `contact.php`.

`.htaccess` serves `404.html` for missing pages and redirects `www.` to the bare domain. The Arabic folder names in `dist/` must be uploaded as UTF-8 (standard on Linux hosting such as Hostinger). If you zip on Windows, the archive must use `/` in its paths.
