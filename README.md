# WEST NGG website

Arabic (RTL) company site for WEST NGG / Nabil Ghabrial Group. Pages are generated into plain static HTML by a small Node script. The site has no runtime framework and no npm dependencies.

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
  company.mjs     Group, companies, story, mission/vision/values, expertise, process, West Cairo
  projects.mjs    One entry per project; templates skip fields that are missing
  investment.mjs  Investor guide, buying steps and all FAQs
src/pages/        One builder per page type (home, about, projects, project, investment, contact, 404)
src/components/   Shared pieces: layout (head/header/footer), UI blocks, page sections, icons
src/assets/       main.css, main.js, images (WebP photos + brand PNGs + manifest.json)
scripts/          build, serve, check, optimize_image.py
```

### Editing content

- **Text:** change the strings in `src/content/*.mjs`, then run `npm run build`.
- **A project field you don't have yet** (status, delivery date, payment plan, and so on): leave it out. Templates only render fields that exist.
- **A new project:** add an object to `projects` in `projects.mjs` with a unique `slug` and `path`. It then appears automatically in the menu, the projects page, the comparison table, the footer and the sitemap.
- **New FAQ:** add `{ q, a }` to a group in `investment.mjs`. Add `home: true` to also show it on the homepage.

### Adding a photo

```
python -m pip install pillow
python scripts/optimize_image.py path/to/photo.jpg karma-7 1200 640
```

This writes WebP copies to `src/assets/img/photos/` and registers `karma-7` in `manifest.json`. Use it in content by name (for example `image: 'karma-7'`). All photos are served from this site; nothing is hotlinked.

## Routes

Live URLs from westngg.com are kept as they are:

| Path | Page |
| --- | --- |
| `/` | Home |
| `/من-نحن/` | About |
| `/مشاريعنا/` | All projects (previously an older draft of the Meeting Point Mall page) |
| `/projects/` | Meeting Point Mall |
| `/غرب-الجامعة/`, `/الكرمة/`, `/grand-hights/`, `/جازل/` | Project pages |
| `/الأسئلة-والاستثمار/` | Investment guide and FAQ |
| `/تواصل-معنا/` | Contact |

The live homepage links to `/about/`, `/investment-faq/` and `/projects/meeting-point-mall/`, which return 404 there. The build writes small redirect pages for those three paths.

## Contact form

`src/server/contact.php` is the form's backend. The build copies it to `dist/contact.php` and fills in the recipient (`contact.email`) and the topic list (`contactForm.interests`) from `site.mjs`. It needs PHP 7.4+ and PHP `mail()`. No database and no extensions are required.

The protocol: `POST /contact.php` with `action=init` returns `nonce` and `token`. Then `action=send` sends `full_name`, `phone`, `email`, `interest`, `message`, `consent`, the `website` honeypot, `nonce` and `token`. Each valid enquiry is emailed to info@westngg.com, with the visitor's email as Reply-To.

- **Spam protection:** the endpoint answers same-origin requests only. Tokens are HMAC-signed and rejected if younger than 2 seconds or older than 2 hours. A filled honeypot is silently accepted and dropped. Each IP may send 5 messages per 10 minutes.
- **Private folder:** on first use the script creates `.westngg-contact/` one level above the site folder (outside `public_html` on Hostinger). It holds the signing key and the rate-limit counters. Deleting the folder is safe: the key is regenerated, and open forms simply fetch a new token.
- **Success message:** it appears **only** after the server returns `success: true`. In local preview there is no PHP, so the form correctly shows an error. Use `--mock-form` to test the form's states.
- **Project pre-fill:** project pages link to `/تواصل-معنا/?project=<slug>`, which pre-selects the topic and pre-fills the message with that project's name.

## Deploying

The site runs on Hostinger. WordPress was moved to old.westngg.com.

1. Run `npm run build` and `npm run check`.
2. Upload **the contents** of `dist/` into `public_html` of westngg.com. Include `.htaccess` and `contact.php`.

`.htaccess` serves `404.html` for missing pages and redirects `www.` to the bare domain. The Arabic folder names in `dist/` must be uploaded as UTF-8 (standard on Linux hosting such as Hostinger). If you zip on Windows, the archive must use `/` in its paths.
