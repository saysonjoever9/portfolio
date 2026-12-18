# Joever L. Sayson — Portfolio

Static one-page portfolio for Joever L. Sayson. No build step, no framework, and no dependencies to install.

## Preview locally

From this folder:

```bash
python -m http.server 8765
```

Then open `http://127.0.0.1:8765/`.

## Folder structure

```text
portfolio/
├── index.html                  Page markup, SEO tags, JSON-LD, contact form
├── google938d59b46199e795.html Google Search Console verification file (keep it)
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   └── style.css           All layout, theme and responsive styles
    ├── js/
    │   ├── data.js             All editable content (services, cases, QA, certs, etc.)
    │   └── script.js           Renders data into the page + menu, filters, form, cert viewer
    ├── docs/
    │   └── Joever_Sayson_Resume.pdf
    ├── images/
    │   ├── profile/            Prof.png (transparent cutout), Prof.webp (alpha, used on page)
    │   ├── work/               Project screenshots (researchmate.webp, fieldwork.webp, omni-inbox.webp)
    │   ├── certificates/
    │   │   ├── thumb/          WebP thumbnails 1–12 for the certificate list
    │   │   ├── full/           WebP full-size images 1–12 for the viewer and feature blocks
    │   │   └── originals/      Original JPG photos 1–12, kept as source files
    │   ├── logos/              Experience-row logos
    │   ├── hardware/           Arduino / ESP32 / Raspberry Pi reference images (not used on page yet)
    │   └── brand/              Alternate logo marks (not used on page yet)
    └── site.webmanifest        Unused PWA manifest, kept for reference
```

## Where to edit what

| To change… | Edit this file |
|---|---|
| Services, projects, Q&A evaluations, expertise, boards, jobs, certificates, publication feature, process, engagement, estimate steps | `assets/js/data.js` |
| Page order, section text and headings (hero, About, recognition headings), meta/SEO tags, JSON-LD | `index.html` |
| Colors, spacing, typography, responsive rules, print styles | `assets/css/style.css` |
| Rendering, filters, Q&A auto-open, mobile menu, certificate viewer, contact form validation/mailto | `assets/js/script.js` |
| URLs submitted to search engines | `sitemap.xml`, `robots.txt` |

## Certificates data

- `awardCert` — Sumobot first-place certificate, shown in the recognition header.
- `featuredCert` — publication certificate, shown in the featured publication block.
- `certs` — the 10 remaining certificates, listed grouped by year.
- Changing the order or count of `certs` only shifts the list; the header blocks are independent.

## Page sections

1. Hero (`#top`)
2. Services (`#services`) — native `<details>` accordion; each row links to the contact form and prefills the service
3. Case studies + QA evaluations (`#projects`) — expandable case rows with live-site links and filter tabs; the QA filter opens the evaluations list
4. About (`#about`) — statement, prose, system layers, and the published paper with DOI and certificate links
5. Expertise and boards (`#expertise`)
6. Experience (`#experience`)
7. Recognition and certificates (`#recognition`) — Sumobot first-place feature, featured publication certificate, and certificates grouped by year
8. Process (`#process`)
9. Engagement and estimate steps (`#engagement`)
10. Contact (`#contact`)

## Notes

- The contact form does not use a backend. It validates fields, then opens a prefilled email in the visitor’s mail app.
- The certificate viewer uses a native `<dialog>` and works without extra libraries. All 12 certificates are available: the Sumobot first-place certificate (`awardCert`) and the featured publication certificate (`featuredCert`) are shown in the recognition header, and the other 10 rows are grouped by year in `certs`.
- Certificate images are referenced from `thumb/` in lists and `full/` in the viewer and feature blocks. `originals/` holds the source JPGs and is not loaded by the page.
- `Prof.webp` must keep its transparency (RGBA); the portrait frame provides the white background in both light and dark themes. `Prof.png` is the transparent source cutout.
- Structured data in `index.html` includes the Person, ProfessionalService and the ScholarlyArticle (DOI `10.54536/ajaset.v10i2.7712`). If the publication metadata changes, update the JSON-LD there too.
- Do not delete `google938d59b46199e795.html`; Google Search Console uses it to verify ownership of the site.
- `assets/images/hardware/` and `assets/images/brand/` hold existing files that are not referenced by the page; delete them only if you do not plan to use them.
- When deploying to Vercel or GitHub Pages, keep `index.html` at the root of the published folder.
