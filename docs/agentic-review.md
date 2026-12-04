# Agentic code review (T7)

**Agent:** Claude Code (Anthropic), run in the project's cloud workspace with read/write access to the repository and a headless Chromium browser.
**Date:** 04.12.2026 · **Reviewed commit:** the third-design commit (before tag `v1.0`).

## Prompt given to the agent (context-engineered)

```
You are reviewing my static personal website repository (files: site/index.html, site/privacy.html,
site/404.html, site/css/style.css, site/js/i18n.js, site/js/main.js, tests/run-tests.js, AGENTS.md).
Requirements are in docs/01_Report_draft.md sections 1.3–1.5 (FR-01..FR-12, NFR-01..NFR-08, AC-01..AC-10).
Constraints: static hosting on InfinityFree (Apache, free SSL, no outgoing mail), no backend,
no grades or private data, kk/ru/en must be complete.
Review against: (1) requirements coverage, (2) security, (3) accessibility (WCAG 2.1 AA),
(4) maintainability, (5) the TSIS #01 grading criteria. For each finding give file, severity,
evidence and a concrete fix. Run the test suite and real browser checks; do not guess.
```

## Findings and my decisions

| # | Finding (agent) | Severity | Decision | Reason and evidence |
|---|---|---|---|---|
| R1 | Desktop form bug: typing a short message and clicking **Send** shows the "too short" error on blur, which pushes the button down, so the click is lost and the form never validates the name field. | High | **Accepted** | Reproduced with Playwright at 1366 px (submit count 0) and fixed in `main.js` (blur validation skips when focus moves to the submit button). Added regression test **T-16**; now 19/19 pass. Logged as DEF-09. |
| R2 | No HTTPS redirect and no security headers; directory listing could be on. | Medium | **Accepted** | Added `site/.htaccess`: http→https redirect, `Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy`, `Options -Indexes`, UTF-8 charset, custom 404, cache rules. Verify on the live site with browser DevTools → Network → Response headers. |
| R3 | Language buttons only say "ҚАЗ / РУС / ENG"; screen readers read them as letters. | Medium (a11y) | **Accepted** | Added `aria-label="Қазақша / Русский / English"` and `aria-pressed` state; axe-core T-14 still passes. |
| R4 | Hero photo is the largest element but loads with normal priority; other photos block nothing but decode on the main thread. | Low (performance) | **Accepted** | `fetchpriority="high"` on the hero image; `loading="lazy" decoding="async"` on the others. |
| R5 | Add `hreflang` alternates for kk/ru/en so search engines know the three versions. | Low (SEO) | **Corrected** | Accepted the idea, but the agent's version used relative URLs (`?lang=kk`), and Google requires fully qualified URLs. After deployment they are changed to `https://<my-subdomain>/?lang=kk` etc. (deployment step 6). |
| R6 | Replace the `mailto:` form with a PHP `mail()` form so messages arrive automatically. | – | **Rejected** | InfinityFree free hosting blocks outgoing mail, and a server form would store/transfer visitor data, against NFR-04. Design decision D2 stays. |
| R7 | "mailto header injection": a visitor could add extra headers through the name field. | – | **Rejected** | False positive. All values pass through `encodeURIComponent`, so `\r\n`, `&` and `?` cannot create new headers; the link only opens the visitor's own mail app and only they can send it. |
| R8 | Hide the email address from scrapers (JavaScript obfuscation). | – | **Rejected** | The address is already a public contact I chose; obfuscation hurts screen-reader users and adds no real protection. |

**Summary:** 4 accepted (R1–R4), 1 corrected (R5), 3 rejected (R6–R8). All accepted changes were re-tested: `npm test` → 19/19 passed (see `docs/img/test-run.png`).
