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
├── robots.txt
├── sitemap.xml
├── README.md
└── assets/
    ├── css/
    │   └── style.css           All layout, theme and responsive styles
    ├── js/
    │   ├── data.js             All editable content (services, cases, QA, certs, etc.)
    │   ├── script.js           Renders data into the page + menu, filters, form, cert viewer
    │   └── background.js       Circuit-trace canvas background
    ├── docs/
    │   └── Joever_Sayson_Resume.pdf
    ├── images/
    │   ├── profile/            Prof.png, Prof.webp
    │   ├── certificates/       Certificate photos 1.jpg–11.jpg
    │   ├── logos/              Experience-row logos
    │   ├── hardware/           Arduino / ESP32 / Raspberry Pi reference images (not used on page yet)
    │   └── brand/              Alternate logo marks (not used on page yet)
    └── site.webmanifest        Unused PWA manifest, kept for reference
```

## Where to edit what

| To change… | Edit this file |
|---|---|
| Services, projects, QA evaluations, expertise, boards, jobs, certificates, process, engagement, estimate steps | `assets/js/data.js` |
| Page order, section text and headings (including About and Research), meta/SEO tags, JSON-LD | `index.html` |
| Colors, spacing, typography, responsive rules, print styles | `assets/css/style.css` |
| Rendering, filters, scroll reveal, mobile menu, certificate dialog, form validation/mailto | `assets/js/script.js` |
| Background animation | `assets/js/background.js` |
| URLs submitted to search engines | `sitemap.xml`, `robots.txt` |

## Page sections

1. Hero (`#top`)
2. Services (`#services`)
3. Case studies + QA evaluations (`#projects`)
4. About (`#about`)
5. Expertise and boards (`#expertise`)
6. Research (`#research`)
7. Experience (`#experience`)
8. Recognition and certificates (`#recognition`)
9. Process (`#process`)
10. Engagement and estimate steps (`#engagement`)
11. Contact (`#contact`)

## Notes

- The contact form does not use a backend. It validates fields, then opens a prefilled email in the visitor’s mail app.
- The certificate viewer uses a native `<dialog>` and works without extra libraries.
- `assets/images/hardware/` and `assets/images/brand/` hold existing files that are not referenced by the page; delete them only if you do not plan to use them.
- When deploying to Vercel or GitHub Pages, keep `index.html` at the root of the published folder.
