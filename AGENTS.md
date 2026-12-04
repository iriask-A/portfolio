# AGENTS.md — instructions for AI coding agents

## Scope
Personal website of Ingkar Askarbekova for KBTU Software Engineering TSIS #01. Static site only (HTML, CSS, vanilla JS), hosted on InfinityFree. No frameworks, no build step, no backend, no tracking.

## Commands
- `npm start` — serve `site/` on http://localhost:8080
- `npm test` — run `tests/run-tests.js` (Playwright + axe-core). All tests must pass before a release.
- `BASE_URL=https://… npm test` — run the same checks against the deployed site.

## Repository map
- `site/index.html` — page structure. Every visible string has `data-i18n="key"`; attributes use `data-i18n-attr="attr:key"`.
- `site/js/i18n.js` — the only place for text. Keys must exist in `en`, `ru` and `kk`.
- `site/js/main.js` — behaviour. `CONFIG` holds the contact email and language list.
- `site/css/style.css` — design tokens in `:root`, then components in page order.
- `docs/` — report, diagrams, AI evidence.

## Conventions
- Add text by adding a key to all three languages in `i18n.js`, then reference it with `data-i18n`. Never hard-code visible text in JS.
- Kazakh and Russian must be real, reviewed translations, not English copies.
- Semantic HTML: one `<h1>` per page, sections with `aria-labelledby`, images with translated `alt`.
- Keep colour contrast ≥ 4.5:1 for body text. Check with the axe test.
- Respect `prefers-reduced-motion`. External links use `rel="noopener noreferrer"`.
- Do not add cookies, analytics, third-party scripts or new dependencies without updating the privacy page and README.

## Privacy rules (must never be broken)
Do not publish: home address, phone number, grades/GPA, ID numbers, documents, or photos of other people without their permission. Only the public contact email in `CONFIG.email` may appear.

## Acceptance criteria (summary)
See `docs/01_Report_draft.md`, section 1.5. A change is done when: all `npm test` checks pass, the page works at 320 px and 1366 px in kk/ru/en, and no placeholder text (`[ … ]`) remains.
