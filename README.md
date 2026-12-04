# Ingkar Askarbekova — personal website

A trilingual (Қазақша / Русский / English) personal portfolio built for **Software Engineering – TSIS #01** at Kazakh-British Technical University (KBTU). It is a static site: semantic HTML, one stylesheet, and plain JavaScript, with no framework or build step, so it can be uploaded straight to InfinityFree's `htdocs` folder.

- **Live site:** `https://<your-subdomain>.free.nf` _(fill in after deployment)_
- **Author:** Ingkar Askarbekova · **Course:** Software Engineering, KBTU · **Year:** 2026

## Features

- One-page portfolio: intro, about, education (KBTU + high school + subjects), skills, “currently exploring”, projects, experience, hobbies/achievements, future plans, contact.
- Full Kazakh, Russian and English versions of every text, label, button, validation message, page title and meta description.
- Language selector on every page; the choice is kept in the URL (`?lang=kk`) and in `localStorage`.
- Responsive from 320 px phones to wide desktops; mobile menu with keyboard support (Esc closes).
- Contact form with client-side validation that opens the visitor's email app (`mailto:`): no server, no stored data.
- Privacy statement page and a custom 404 page.
- Scroll-reveal and sticker animations that switch off when the visitor prefers reduced motion.

## Project structure

```
portfolio/
├── site/                 ← upload the contents of this folder to htdocs/
│   ├── index.html        main page (English text doubles as no-JS fallback)
│   ├── privacy.html      privacy statement
│   ├── 404.html          not-found page
│   ├── .htaccess         HTTPS redirect, security headers, custom 404 (Apache)
│   ├── robots.txt        allows search engines
│   ├── css/style.css     all styles, design tokens at the top
│   ├── js/i18n.js        ALL site text in kk / ru / en (content)
│   ├── js/main.js        language switching, menu, animations, form validation
│   └── img/              own photos (cropped + colour-graded), favicon
├── tests/run-tests.js    automated Playwright + axe-core checks (T-01…T-16)
├── docs/                 report, AI evidence, agentic review, demo file
│   ├── diagrams/         UML + sitemap as text (Mermaid .mmd, PlantUML .puml)
│   └── img/              rendered diagrams, wireframes, screenshots, test run
├── AGENTS.md             instructions for AI coding agents working on this repo
└── package.json
```

Content is separated from presentation: text lives in `js/i18n.js`, layout in `index.html`, styling in `css/style.css`.

## Run locally

```bash
npm start            # serves ./site at http://localhost:8080
# or simply open site/index.html in a browser
```

## Test

```bash
npm install
npx playwright install chromium   # first time only
npm test                          # local site
BASE_URL=https://<your-subdomain>.free.nf npm test   # deployed site
```

## Deploy to InfinityFree

1. Create a free account at infinityfree.com and a free subdomain (no paid domain or hosting).
2. Open the **File Manager** (or connect with FTP, e.g. FileZilla) and go to `htdocs/`.
3. Delete the default `index2.html`, then upload **the contents of `site/`** (not the folder itself), including the hidden `.htaccess` file.
4. In the control panel, enable the free **SSL certificate** for the subdomain and wait until it is active.
5. Open `https://<your-subdomain>` and check every language, every section, the form and the mobile layout.

## Licenses and credits

| Item | Source | License |
|---|---|---|
| Code (HTML/CSS/JS, tests) | written for this project with an AI assistant | MIT (see `LICENSE`) |
| Text content and photos | Ingkar Askarbekova | © Ingkar Askarbekova, all rights reserved |
| Fonts: Unbounded, Cormorant Garamond, Nunito | Google Fonts | SIL Open Font License 1.1 |
| Photos `img/photo-*.jpg` | Ingkar Askarbekova (own photos; lightly cropped and colour-graded) | © Ingkar Askarbekova |
| Portrait placeholder & favicon | drawn in SVG for this project | MIT |
| Playwright, axe-core (dev only) | npm | Apache-2.0, MPL-2.0 |

Design inspiration: the "Hortensia" colour palette (rose, blue-grey, beige, mulberry, dark taupe), dreamy studio portfolios (serif titles, arch photo frames, sparkles) and UGC portfolios (big headlines, stat row, playful layered photos). No brand assets were copied; icons and graphics are drawn for this project.
