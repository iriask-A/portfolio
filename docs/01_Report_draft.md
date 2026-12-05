# Software Engineering – TSIS #01: Vibe-Coded Personal Website

**Student:** Ingkar Askarbekova · **University:** KBTU · **Programme:** Computer Systems and Software
**AI platform used:** Claude (Claude Code, Anthropic) · **Public URL:** [https://ingkar-askarbekova.free.nf](https://ingkar-askarbekova.free.nf)
**Final commit:** `<hash>` _(fill in)_ · **Launch date:** 06.12.2026

> Draft prepared with the AI assistant. Every statement, requirement and test result below must be reviewed by me before submission. Items marked _(fill in)_ need my own evidence.

---

## 1. Requirements baseline and Agile plan (T1)

### 1.1 Target audience and user goals
| Audience | Goal |
|---|---|
| Teachers and TAs at KBTU | Assess the assignment; find education, subjects, projects quickly |
| Recruiters / internship coordinators | Understand skills, projects and how to contact me |
| Classmates and collaborators | See interests and projects; find GitHub |
| Kazakh-, Russian- and English-speaking visitors | Read everything in their own language |

### 1.2 Scope, constraints, risks, exclusions
- **In scope:** a static, trilingual one-page portfolio + privacy page + 404 page; client-side contact form; deployment on InfinityFree with HTTPS.
- **Constraints:** free hosting only (InfinityFree), no purchased domain or subscriptions; deadline 06.12.2026; must work on desktop and mobile; individual work.
- **Exclusions:** no login/authentication (not needed, avoids “cosmetic login” risk), no database, no server-side mail, no analytics, no grades or private identifiers.
- **Risks:** (R1) inaccurate translations → manual review by me; (R2) over-sharing personal data → privacy classification (§2.2); (R3) AI-generated false claims → content review, placeholders flagged; (R4) InfinityFree limits (no outgoing mail, possible downtime) → mailto form, backup in Git; (R5) deadline → two short iterations.

### 1.3 Functional requirements
| ID | Requirement |
|---|---|
| FR-01 | The home page shows a short introduction (name, programme, role) and a photo slot. |
| FR-02 | Every page has a language selector for Kazakh, Russian and English. |
| FR-03 | The chosen language applies to all text, buttons, validation messages, page title and meta description, and is remembered across pages and reloads. |
| FR-04 | An Education section presents KBTU, the major and the previous high school. |
| FR-05 | A list of completed/current subjects with short accurate descriptions is shown. |
| FR-06 | Skills, projects (with technologies) and a “currently exploring” list are shown. |
| FR-07 | Experience, hobbies, achievements and extracurricular activities are shown. |
| FR-08 | Future study/career plans are shown. |
| FR-09 | A contact section offers email, GitHub and LinkedIn links and a validated contact form. |
| FR-10 | A privacy statement page is linked from every page. |
| FR-11 | A main navigation menu links to every section; on mobile it collapses into a toggle menu. |
| FR-12 | Unknown URLs show a translated 404 page with a link home. |

### 1.4 Non-functional requirements
| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | No horizontal scrolling and readable layout from 320 px to 1920 px. |
| NFR-02 | Usability | Any section reachable in ≤ 2 clicks; language switch in ≤ 1 click on every page. |
| NFR-03 | Accessibility | No serious/critical axe-core violations; text contrast ≥ 4.5:1; keyboard operable; alt text; `lang` attribute set; reduced-motion respected. |
| NFR-04 | Privacy | No cookies, analytics or trackers; only language stored locally; no address, phone, grades or IDs published. |
| NFR-05 | Security | Served over HTTPS; no secrets in the repository; user input validated and never inserted as HTML; external links use `noopener`. |
| NFR-06 | Performance | No frameworks; total page weight (excluding fonts/photo) < 100 KB; no console errors. |
| NFR-07 | Maintainability | All text in one file (`i18n.js`), styles use design tokens, README + AGENTS.md describe conventions, automated tests run with `npm test`. |
| NFR-08 | Compatibility | Works in current Chrome, Firefox, Safari and Edge, desktop and mobile. |

### 1.5 User stories and acceptance criteria
| Story | Acceptance criteria (Given / When / Then) |
|---|---|
| **US-01** As a teacher, I want to see who Ingkar is at a glance so that I can start assessing quickly. | **AC-01** Given I open the home page, when it loads, then I see name, programme and university above the fold on desktop and mobile. |
| **US-02** As a Kazakh-speaking visitor, I want to switch the site to Kazakh so that I can read it in my language. | **AC-02** Given any page, when I click ҚАЗ, then all visible text, the page title and `<html lang>` change to Kazakh. **AC-03** Given I chose a language, when I open another page or reload, then the same language is shown. |
| **US-03** As a teacher, I want to see education and subjects so that I can verify the required content. | **AC-04** Given the Education section, when I read it, then KBTU, the major, the previous high school and at least 5 subjects with descriptions are listed. |
| **US-04** As a recruiter, I want to see projects and skills so that I can judge technical fit. | **AC-05** Given the Projects section, when I read it, then each project names its technologies and my role. |
| **US-05** As a recruiter, I want to contact Ingkar without the site storing my data. | **AC-06** Given the contact form, when I submit invalid input, then translated error messages explain what to fix. **AC-07** Given valid input, when I submit, then my email app opens with the message and no data is sent to a server. |
| **US-06** As a mobile visitor, I want the site to work on my phone. | **AC-08** Given a 320–390 px screen, when I browse, then there is no horizontal scroll and the menu opens/closes with a toggle (and Esc). |
| **US-07** As a visitor using a keyboard or screen reader, I want accessible navigation. | **AC-09** Given the site, when tested with axe-core, then there are no serious/critical issues; images have alt text; each page has one h1. |
| **US-08** As a privacy-conscious visitor, I want to know what the site collects. | **AC-10** Given any page, when I follow “Privacy statement”, then I can read what is and isn't stored, in my language. |

### 1.6 Prioritised backlog and iterations
| # | Item | Priority | Iteration |
|---|---|---|---|
| 1 | Requirements, stories, privacy classification | Must | 1 |
| 2 | Page structure + English content | Must | 1 |
| 3 | i18n engine + kk/ru translations | Must | 1 |
| 4 | Responsive layout + mobile menu | Must | 1 |
| 5 | Contact form with validation | Must | 1 |
| 6 | Privacy and 404 pages | Must | 1 |
| 7 | Automated tests + accessibility fixes | Must | 2 |
| 8 | Real photos, achievements, project links | Should | 2 |
| 9 | Deployment on InfinityFree + HTTPS | Must | 2 |
| 10 | Animations (reveal, stickers, ticker) | Could | 1 |
| 11 | Additional language (French) | Won't (this release) | – |

**Supervision checkpoints:** when a student in the course group asked whether TSIS work must be sent to the teacher for approval at each checkpoint, the teacher answered that it should only be submitted by email (05.12.2026). There was therefore no separate checkpoint feedback. I used the five checkpoints from the brief as my own milestones instead:
- Checkpoint #01 – Requirements: scope, public/private classification, FR/NFR, user stories and backlog written before coding (GPA removed because of the “no grades” rule).
- Checkpoint #02 – Design: sitemap, wireframes, UML, architecture and the kk/ru/en plan; three visual iterations (DEF-07, DEF-08).
- Checkpoint #03 – Prototype: local version with the full repository structure and risk list; preview shared for review.
- Checkpoint #04 – Quality: traceability table, 20/20 automated tests, defects DEF-01…10, agentic review (4 accepted, 1 corrected, 3 rejected).
- Checkpoint #05 – Launch: public HTTPS URL, deployed checks, user test, release tags `v1.0` (first launch) and `v1.1` (mail fallback from the user test) and reflection.

---

## 2. Content, privacy and ethics (T2)

### 2.1 Content inventory
| Content | kk | ru | en | Source / owner |
|---|---|---|---|---|
| All section texts, buttons, form messages, page titles, meta descriptions (164 keys) | ✓ | ✓ | ✓ | Written by me with AI assistance; translations reviewed by me |
| 4 personal photos (`photo-hero`, `photo-mountains`, `photo-park`, `photo-portrait`) | alt text ✓ | ✓ | ✓ | Photos of me taken by my friend Dariga, used with her permission; edited only by cropping, exposure, white balance and a light colour grade (no face changes) |
| Favicon “IA” | – | – | – | Drawn in SVG for this project |
| Fonts Unbounded, Cormorant Garamond, Nunito | – | – | – | Google Fonts, SIL OFL 1.1 |
| GitHub / LinkedIn links | – | – | – | My own public profiles |
| Certificates | – | – | – | None published |

### 2.2 Personal data classification
| Detail | Classification | Reason |
|---|---|---|
| Full name, university, programme, city (Almaty) | Public | Needed for the assignment |
| High school name and village (School No. 40, Boraldai) | Public | Required by the brief; street address omitted |
| Email (Gmail), GitHub, LinkedIn | Public | Contact method I chose |
| Work experience (JUZ40), languages, hobbies, goals | Public | Professional, non-sensitive |
| GPA / grades | Omitted | Brief forbids grades |
| Phone, home address, IIN/ID, documents | Omitted | Private identifiers |
| Photos of other people | Omitted | No permission obtained |

### 2.3 Privacy and ethical risk assessment
- **Oversharing:** only data in the “Public” class is published; the school is shown without its street address; the privacy page states what is excluded.
- **Copyright:** the design is inspired by, not copied from, a café website mock-up (first version: a soda brand site; redesigned after my feedback); all code and graphics are original; fonts are OFL-licensed; licenses listed in README.
- **False claims:** the AI's first draft invented items (e.g. a generic “quote”, placeholder achievements). I replaced them with facts from my own description or with clearly marked placeholders that the test T-02 blocks from release.
- **Bias in generated text:** AI text tends to exaggerate (“expert”, “passionate”). I kept a modest tone and removed unverifiable superlatives. Language levels are self-assessed and labelled as such.
- **Account security:** hosting, GitHub and email accounts use strong unique passwords, and two-factor authentication is enabled on my Gmail and GitHub accounts; no credentials are stored in the repository or in `04_Demo.txt`.
- **Contact method:** a `mailto:` form avoids storing visitor data and avoids exposing a phone number.

---

## 3. Software design (T3)

### 3.1 Sitemap
One main page with anchored sections (hero, stats, about, now, education, skills, projects, experience, beyond, plans, contact), plus `privacy.html` and `404.html`. Source: `docs/diagrams/sitemap.mmd`.

![Sitemap](img/sitemap.png)

### 3.2 Low-fidelity wireframes
Grey-box wireframes drawn before styling (source: plain HTML boxes, rendered to PNG).

![Desktop wireframe](img/wireframe-desktop.png)

![Mobile wireframe](img/wireframe-mobile.png)

### 3.3 UML
Diagrams are kept as text in the repository (Mermaid `.mmd`, plus PlantUML `.puml` versions of the same models) and rendered to PNG.

**Sequence diagram – switching language** (`sequence-language-switch.mmd` / `.puml`)

![Sequence diagram](img/sequence-language-switch.png)

**Class / component diagram** (`class-diagram.mmd`, `component-diagram.puml`)

![Class diagram](img/class-diagram.png)

**Use-case diagram** (`use-case.mmd` / `.puml`)

![Use-case diagram](img/use-case.png)

### 3.4 Architecture
- **Type:** static multi-page site (3 HTML files) served by InfinityFree's Apache over HTTPS. No server code; `.htaccess` only configures the web server (HTTPS redirect, security headers, 404 page).
- **Components:** `index.html` (structure), `css/style.css` (presentation; design tokens in `:root`), `js/i18n.js` (content in 3 languages), `js/main.js` (behaviour: language, menu, reveal animation, form validation).
- **Navigation:** sticky pill navigation bar with anchor links; on ≤ 1060 px it collapses into a toggle menu (`aria-expanded`, Esc to close). Skip link to main content.
- **Language switching:** every translatable element carries `data-i18n="key"` (attributes: `data-i18n-attr="alt:key"`). On load, `main.js` picks the language from `?lang=` → `localStorage` → browser language → English, then replaces text, `<title>`, meta description and `<html lang>`. Links between pages carry `?lang=`. English is also in the HTML as a fallback if JavaScript is disabled.
- **Storage:** no database. Only `localStorage["site-lang"]`. The contact form builds a `mailto:` URL; nothing is sent to a server.

### 3.5 Design decisions and trade-offs
| # | Decision | Alternatives | Trade-off |
|---|---|---|---|
| D1 | Client-side i18n with one JS dictionary | Three separate HTML copies per language; PHP i18n | ✔ one structure, no duplication, instant switch, works on any static host. ✘ search engines mainly index the English HTML; without JS only English is shown. |
| D2 | `mailto:` contact form | PHP `mail()`; third-party form service (Formspree) | ✔ no personal data stored, no third party, works on InfinityFree (which blocks outgoing mail). ✘ requires the visitor to have an email app; message is not delivered automatically. |
| D3 | No CSS framework, custom CSS with tokens | Bootstrap / Tailwind | ✔ small, original look, full control. ✘ more CSS to maintain myself. |
| D4 | Single long page with anchors | Separate page per section | ✔ fewer requests, easy scanning. ✘ long page on mobile, mitigated by sticky nav and “back to top”. |

**Reused components:** Google Fonts (OFL 1.1). Dev-only: Playwright (Apache-2.0), axe-core (MPL-2.0). No copied code.

---

## 4. Implementation (T4)
- Initial prompt and first usable output: see `03_AI_Evidence`, Exchange 1.
- Repository: _(GitHub link)_ with README.md, AGENTS.md, LICENSE, tests and diagrams. Commit history (oldest first): “Add trilingual personal website (kk/ru/en)” → “Add automated Playwright and axe-core tests” → “Add README, AGENTS.md, UML diagrams and report drafts” → “Use correct name spelling” → “Improve Kazakh wording, drop OS/system programming content” → “Redesign in a calm sage and cream style” → “Third design: Hortensia palette, arch photos, sparkles and animations” → “Audit fixes: form bug, security headers, evidence” (tag `v1.1`).
- Generated-file review: removed an invented quote, removed placeholder links, replaced “Tutor” with the correct “Math tutor” role, removed GPA because the brief forbids grades, no secrets or unused packages (runtime has zero dependencies).

## 5. Multilingual and accessible experience (T5)
- 3 complete languages, 164 keys each, verified by test T-01/T-02.
- `<meta charset="utf-8">`, `<html lang>` updated per language; Kazakh letters (ә ғ қ ң ө ұ ү і) verified in T-06 and on the deployed site _(screenshot)_.
- Translation review notes: I reviewed the Kazakh and Russian text myself. Changes: “ЖИ-ге” → “ЖИ-ға” (vowel harmony), full month names instead of “ҚЫР – ҚАЗ”, “Сәлем, мен — Іңкәр.” instead of a literal calque, “БЭКЕНД ҰНАЙДЫ” instead of “БЭКЕНДТІ ЖАҚСЫ КӨРЕМІН”; kept the official programme name “Есептеу жүйелері және бағдарламалық қамтамасыз ету”; Russian name kept as “Инкар Аскарбекова”.

---

## 6. Testing, security and quality (T6)

### 6.1 Requirements traceability and results
| AC | Requirement(s) | Test | Type | Result (local, 04.12.2026) | Result (deployed) |
|---|---|---|---|---|---|
| AC-01 | FR-01 | M-01 hero (name, programme, university) visible above the fold on desktop and phone | Manual | PASS (screenshots `site-desktop-*`, `site-mobile-*`) | PASS (desktop screenshots) |
| AC-02 | FR-02, FR-03 | T-04 language switch updates text, `lang`, title and URL | Auto | PASS | PASS (Chrome) |
| AC-02 | FR-03, NFR-07 | T-01 all keys exist in kk/ru/en; T-02 no placeholders or empty strings | Auto | PASS | PASS (same files as local) |
| AC-03 | FR-03 | T-05 language remembered across pages and reload | Auto | PASS | PASS (Chrome: language kept in storage and links) |
| AC-02 | NFR-08 | T-06 Kazakh letters render, UTF-8 | Auto | PASS | PASS (Chrome) |
| AC-04 | FR-04, FR-05 | M-02 Education shows KBTU, major, School No. 40 and 5 subjects with descriptions | Manual | PASS | PASS (Chrome) |
| AC-05 | FR-06 | M-03 each project names technologies and my role | Manual | PASS | PASS (Chrome) |
| AC-06 | FR-09 | T-09 translated validation errors (and re-translated on switch) | Auto | PASS | PASS (Chrome: Kazakh error shown) |
| AC-06 | FR-09 | T-16 submit click not lost when a blur error appears (DEF-09) | Auto | PASS | PASS (same files as local) |
| AC-07 | FR-09 | T-17 Gmail / copy fallback when no mail app opens (DEF-11) | Auto | PASS | PASS (after redeploy) |
| AC-07 | FR-09, NFR-04 | T-10 valid form builds `mailto:`; no request sent to a server | Auto | PASS | PASS (iPhone Mail opened) |
| AC-08 | NFR-01, FR-11 | T-07 no horizontal scroll at 320/390/768/1366 px (all languages); T-08 mobile menu + Esc | Auto | PASS | PASS at 1470 px (Chrome) and iPhone; other widths same files as local |
| AC-09 | NFR-03 | T-13 alt text, one h1, `noopener`; T-14 axe-core no serious/critical issues | Auto | PASS | PASS (Chrome: 1 h1, all images have alt) |
| AC-10 | FR-10 | T-11 all links and assets resolve | Auto | PASS | PASS (Chrome) |
| – | FR-12 | T-12 unknown URL → 404 page with link home | Auto | PASS | PASS (Chrome) |
| – | NFR-06 | T-15 no console errors or warnings | Auto | PASS | PASS (same files as local) |
| – | NFR-08 | M-04 Chrome, Firefox, Safari/iPhone, Edge | Manual | Chromium PASS | Chrome (desktop) PASS; iPhone (Arc/WebKit) PASS – form opened Mail in Kazakh |
| – | NFR-05 | M-05 HTTPS padlock; `http://` redirects to `https://`; security headers present | Manual | – | PASS (redirect + headers) |
| – | NFR-02 | M-06 user test with another person (§6.2) | Manual | – | PASS (all tasks done without help) |

Automated: `npm test` runs 17 checks (20 results, T-07 at 4 widths) in headless Chromium with a built-in server; `BASE_URL=https://ingkar-askarbekova.free.nf npm test` runs the same checks against the live site. Latest local run: **20/20 passed**.

![Test run](img/test-run.png)

Live site on iPhone: the Kazakh contact form opens the phone's Mail app with a Kazakh subject and the visitor's message (sender address blurred for privacy):

![iPhone mailto](img/deployed-mobile-mailto-kk.jpg)

Evidence of translated validation (Russian):

![Form errors in Russian](img/site-form-errors-ru.png)

### 6.2 Manual user test
| Item | Result |
|---|---|
| Tester | D. (a friend, not involved in building the site), 06.12.2026, on the public URL |
| Tasks | Switch to Kazakh, find my high school, open GitHub, submit the form empty, then with valid data |
| Result | All tasks completed. Feedback: “It is cool.” |
| Problem found | On her laptop, clicking the Email link / sending the form opened Yandex Browser instead of a mail app, because the laptop has no mail app set for `mailto:` links. She could not send the message. |
| Own check on iPhone | The contact form opened the phone's Mail app with a Kazakh subject (screenshot above) |
| Defects / fixes | DEF-11: added “Open in Gmail” and “Copy address” buttons next to Email, and after sending the form a box with “Send via Gmail” (pre-filled subject and message) and “Copy address”, in all 3 languages. New test T-17; redeployed. |

![Mail fallback after sending the form (ru)](img/site-mail-fallback-d.png)

### 6.3 Defects found and corrected
| ID | Defect | Found by | Fix |
|---|---|---|---|
| DEF-01 | Kazakh hero title broke mid-word on phones (“ИНКАРМЫ / Н.”) | Screenshot review | Reduced display font scaling on small screens |
| DEF-02 | Russian “Политика конфиденциальности” and Kazakh “Байланысайық” overflowed narrow columns | Overflow script, 320–1920 px | Smaller headings in two-column layouts; equal columns |
| DEF-03 | Plans list caused horizontal scroll at 320 px in Russian | T-07 / element scan | `min-width: 0` on grid children |
| DEF-04 | 6 colour-contrast failures (yellow on red, faded meta text) | T-14 axe-core | Yellow pill with dark text; white headings; removed opacity |
| DEF-05 | Kazakh text sounded machine-translated (e.g. “ЖИ-ге” instead of “ЖИ-ға”, abbreviated months, calques) | My own translation review | Rewrote hero, about, education, projects, experience and plans text in natural Kazakh |
| DEF-06 | Content focus: OS / system programming items diluted the backend/AI profile | My review | Removed those subjects, the GCC tool and the OS project card in all 3 languages; replaced the card with “Academic software projects” |
| DEF-07 | First visual design (bold red/yellow poster style) did not match my taste | My review | Redesigned in a calm sage/cream style with terracotta buttons, wavy section edges, rounded cards and line icons; re-ran all tests |
| DEF-08 | Second design (calm sage café style) felt too simple | My review | Third design: Hortensia palette, serif + display type, arch photo frames, stats row, sparkles; brought back the first version's animations (ticker, floating stickers, reveals) |
| DEF-09 | On desktop, a short message + click on “Send” showed the blur error, moved the button and swallowed the click (form never validated) | Agentic review (R1), Playwright | Blur validation skipped when focus moves to the submit button; regression test T-16 |
| DEF-10 | Third design: rose section labels on light mist/beige backgrounds failed contrast (axe) and decorative shapes caused sideways scroll at 320 px | T-14, T-07 | Dark labels on light sections; `overflow-x: clip` on main |
| DEF-11 | On a laptop without a mail app, the `mailto:` link opened a browser (Yandex) instead of an email; the visitor could not write to me | User test (§6.2) | Gmail compose link with the message pre-filled + copy-address button; test T-17 |

### 6.4 Security and dependability review
- **HTTPS:** InfinityFree free SSL _(screenshot)_. `.htaccess` redirects every `http://` request to `https://`.
- **Security headers (`.htaccess`):** Content-Security-Policy (scripts only from the site itself, no inline scripts), X-Content-Type-Options `nosniff`, Referrer-Policy, X-Frame-Options `SAMEORIGIN`, Permissions-Policy (camera/mic/location off), directory listing off.
- **Input validation:** form fields validated client-side (required, email pattern, min length, `maxlength`); values are only URL-encoded into a `mailto:` link, never written into the page as HTML (no XSS path). Translations are inserted with `textContent`, not `innerHTML`.
- **Secrets:** none exist; no API keys; `.gitignore` excludes `node_modules`.
- **Authentication:** not implemented (out of scope), so no private content is published.
- **Graceful failure:** without JavaScript the English page still works; storage errors (private mode) are caught; missing translation falls back to English with a console warning; custom 404.
- **Backup:** source in Git/GitHub (tag `v1.1`) + a ZIP of the release (`portfolio-repo.zip`).
- **Privacy check:** searched the repository for GPA, phone numbers, street address and IDs: none published.

---

## 7. Repository, AI workflow and agentic review (T7)
- AI exchanges: `03_AI_Evidence`.
- Context engineering: the assignment PDF, my bio, the design reference screenshot, constraints (InfinityFree, no grades) and file map were given to the assistant.
- Agentic review: Claude Code reviewed the repository with a context-engineered prompt (requirements IDs, constraints, criteria) and ran tests in a real browser. Full table in `docs/agentic-review.md`.

| # | Finding | Decision |
|---|---|---|
| R1 | Form submit click lost on desktop (DEF-09) | Accepted – fixed + test T-16 |
| R2 | No HTTPS redirect / security headers | Accepted – `.htaccess` |
| R3 | Language buttons lack spoken names | Accepted – `aria-label` |
| R4 | Hero image priority / async decoding | Accepted |
| R5 | `hreflang` alternates with relative URLs | Corrected – absolute URLs after deployment |
| R6 | PHP `mail()` contact form | Rejected – InfinityFree blocks mail; stores visitor data |
| R7 | “mailto header injection” | Rejected – false positive, values are `encodeURIComponent`-encoded |
| R8 | Obfuscate email address | Rejected – public contact by choice; hurts accessibility |

## 8. Deployment and launch (T8)
| Item | Value |
|---|---|
| Public URL | https://ingkar-askarbekova.free.nf |
| Final commit / tag | _(fill in, e.g. `v1.0`)_ |
| Launch date | 06.12.2026 (00:40 Almaty time) |
| Screenshots | local: `docs/img/site-desktop-{kk,ru,en}.png`, `site-mobile-{kk,ru,en}.png`; deployed: `docs/img/deployed-desktop-{kk,ru,en}.jpg` (below) |
| HTTPS | Free subdomain covered by InfinityFree's system-wide certificate; `http://` redirects to `https://` (checked in Chrome) |
| Deployed checks (Chrome, 06.12.2026) | All pages and assets return 200; unknown URL returns 404 page; CSP, X-Content-Type-Options, Referrer-Policy, X-Frame-Options headers present; `hreflang` absolute; language switch kk→ru→en updates text, `lang` and title |
| Hosting limitations | InfinityFree: no outgoing mail, daily hit limits, occasional slow first load, SSL issued per subdomain |

**Deployed site (kk / ru / en):**

![Deployed kk](img/deployed-desktop-kk.jpg)

![Deployed ru](img/deployed-desktop-ru.jpg)

![Deployed en](img/deployed-desktop-en.jpg)

### Reflection

When I started TSIS #01, my first prompt was very broad: I pasted my whole bio, the assignment PDF and a screenshot of a website I liked, and asked the AI what it needed from me. I expected it to simply build a page. Instead, the first useful thing it did was read the assignment and point out problems in my own information: my GPA could not be published because the brief forbids grades, and my bio called me an “English Tutor” at JUZ40 while describing maths lessons. That showed me that the requirements had to come first and that I was responsible for the facts.

The website that launched at https://ingkar-askarbekova.free.nf is quite different from my first idea. The structure stayed the same (about, education, skills, projects, experience, plans, contact), but the design changed three times. The first version was a bold red poster style; it was creative and had nice animations, but it felt too bright. The second, a calm sage café style, was too simple. The final version uses the Hortensia palette, arch-shaped photo frames and the animations I liked from the first version. I learned that describing a visual style in words is hard, and that showing references and giving honest feedback works better.

The AI made several mistakes that I had to catch. It used the spelling “Inkar” from my informal bio instead of my official name, Ingkar / Іңкәр. Its first Kazakh text sounded machine-translated, for example “ЖИ-ге” instead of “ЖИ-ға” and shortened month names, so I reviewed the Kazakh version and asked for natural wording. It also invented placeholder achievements that I replaced with true ones. At the same time, it sometimes correctly refused my input: a review I pasted suggested the wrong programme name, and the AI kept the real one, Computer Systems and Software.

I verified the work in several ways. I read all three language versions, compared every fact with my real experience, and checked that no grades, phone number or home address were published. The automated tests (20 checks with Playwright and axe-core) found real defects: Kazakh headings breaking on phones, horizontal scrolling at 320 px, colour contrast problems, and a bug where the Send button did nothing on a laptop. After deployment I checked the public site myself, including the contact form on my iPhone, and my friend tested it as a new visitor. Her test found a real problem: on her laptop the Email button opened a browser instead of a mail app, so I added Gmail and copy-address options.

The project still has limitations. The contact form opens the visitor's email app instead of sending messages, because free InfinityFree hosting does not allow outgoing mail. Search engines mostly see the English text, because Kazakh and Russian are switched with JavaScript. Free hosting can also be slow on the first load.

The biggest lesson for me is that vibe coding is not “the AI does everything”. The AI was fast at writing code, tests and diagrams, but I had to define the requirements, protect my privacy, judge the translations and decide when something was good enough. Next, I would like to add a French version as my French improves, real screenshots of my projects, and a link to the Lost & Found repository once it is public.
