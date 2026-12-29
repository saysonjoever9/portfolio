# Joever Sayson • Portfolio

The active site uses the Next.js App Router, React, Three.js and React Three Fiber. Use Node.js 24 and npm.

## Local development

Run `npm ci` after extracting the project, then `npm run dev`. Open http://localhost:3000.

## Production

Run `npm run build` and then `npm start` to preview the generated site locally. The `out` folder contains the complete static website. Serve it from the root of an HTTP host. Opening the exported HTML directly from disk will not resolve the Next.js scripts and styles.

For Vercel, use the Next.js project root, build command `npm run build` and static output `out`. Existing redirects and response headers are in vercel.json. The site uses no API keys. The inquiry form opens a draft in the visitor's mail app. It does not send messages to a server.

## Editing

- Edit services, contact options, projects, reviews and credentials in app/data.js.
- Edit page sections in app/page.jsx and styles in app/globals.css.
- Hero.jsx contains the illustrated introduction. Project pages are generated under app/work/[slug] from app/projects.js and app/data.js. Layers.jsx and Scene.jsx show the interactive system layers in Services. An SVG diagram works without WebGL.
- Work.jsx contains project cards, filters and search. Controls.jsx handles navigation and inquiries. Recognition.jsx contains the certificate viewer.
- Use public/assets for images, résumé and application icons. Update social metadata in app/layout.jsx and structured data in app/schema.json if the domain or portfolio information changes.
- The Certificates section uses the awardCert, featuredCert and certs entries in app/data.js and images under public/assets/images/certificates.

## Browser checks

Check keyboard navigation, the mobile menu, project and QA counts, an empty search, individual case studies, the certificate dialog, service selection, empty inquiry validation, the interactive layer controls and reduced-motion preference.
