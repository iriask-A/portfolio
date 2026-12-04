# Software Engineering – TSIS #01: Vibe-Coded Personal Website

**Student:** Ingkar Askarbekova · **University:** KBTU · **Programme:** Computer Systems and Software
**AI platform used:** Claude (Claude Code, Anthropic) · **Public URL:** `https://<subdomain>` _(fill in)_
**Final commit:** `<hash>` _(fill in)_ · **Launch date:** `<date>` _(fill in)_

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

**Changes after supervision checkpoints:** _(fill in what the teacher said at each checkpoint and what you changed)_
- Checkpoint #01 – Requirements: …
- Checkpoint #02 – Design: …
- Checkpoint #03 – Prototype: …

---

## 2. Content, privacy and ethics (T2)

### 2.1 Content inventory
| Content | kk | ru | en | Source / owner |
|---|---|---|---|---|
| All section texts, buttons, form messages, page titles, meta descriptions (153 keys) | ✓ | ✓ | ✓ | Written by me with AI assistance; translations reviewed by me |
| 4 personal photos (`photo-hero`, `photo-mountains`, `photo-park`, `photo-portrait`) | alt text ✓ | ✓ | ✓ | My own photos _(fill in who took them)_; edited only by cropping, exposure, white balance and a light colour grade (no face changes) |
| Favicon “IA” | – | – | – | Drawn in SVG for this project |
| Fonts Unbounded, Cormorant Garamond, Nunito | – | – | – | Google Fonts, SIL OFL 1.1 |
| GitHub / LinkedIn links | – | – | – | My own public profiles |
| Certificates | – | – | – | _(none published / fill in)_ |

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
- **Account security:** hosting, GitHub and email accounts use strong unique passwords and 2FA _(confirm)_; no credentials are stored in the repository or in `04_Demo.txt`.
- **Contact method:** a `mailto:` form avoids storing visitor data and avoids exposing a phone number.

---

## 3. Software design (T3)

### 3.1 Sitemap
See `docs/diagrams/sitemap.mmd`. One main page with 10 anchored sections, plus `privacy.html` and `404.html`.

### 3.2 Low-fidelity wireframes
**Desktop (≥ 821 px)**
```
┌───────────────────────── ticker: currently exploring … ─────────────────────────┐
│ ( IA!   About Education Skills Projects Experience Beyond Contact  [ҚАЗ|РУС|ENG] )│
│ ┌───────────────────────────────┬───────────────────────────────┐               │
│ │  kicker                       │   PHOTO          (sticker)    │               │
│ │  HI, I'M INKAR.               │      (sticker)                │               │
│ │  [role pill]                  │              (sticker)        │               │
│ │  lead text                    │                               │               │
│ │  (See projects) (Say hello)   │                               │               │
│ └───────────────────────────────┴───────────────────────────────┘               │
│  01·ABOUT  MY STORY            │ paragraph text                                  │
│  02·EDUCATION  [KBTU card] [High school card]  [subject][subject][subject]…      │
│  03·SKILLS (red)  [Languages][Backend][Frontend][Tools]                          │
│  …projects (3 cards) · experience (timeline) · beyond (3 cards) · plans · contact│
│  footer: © · Privacy · Back to top                                               │
└─────────────────────────────────────────────────────────────────────────────────┘
```
**Mobile (320–820 px)**
```
┌──────────────────────┐
│ ticker               │
│ (IA! [ҚАЗ|РУС|ENG] ☰)│
│ ┌──────────────────┐ │
│ │ HI, I'M INKAR.   │ │
│ │ role · lead      │ │
│ │ (See projects)   │ │
│ │ (Say hello)      │ │
│ ├──────────────────┤ │
│ │ PHOTO + stickers │ │
│ └──────────────────┘ │
│ sections stacked,    │
│ cards in 1 column    │
│ form full width      │
└──────────────────────┘
```

### 3.3 UML
- Sequence diagram (language switching): `docs/diagrams/sequence-language-switch.puml`
- Component diagram: `docs/diagrams/component-diagram.puml`
- Use-case diagram (extra): `docs/diagrams/use-case.puml`

_(Render them at plantuml.com and paste the images here.)_

### 3.4 Architecture
- **Type:** static multi-page site (3 HTML files) served by InfinityFree's Apache over HTTPS. No server code.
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
- Repository: _(GitHub link)_ with meaningful commits, README.md, AGENTS.md, LICENSE.
- Generated-file review: removed an invented quote, removed placeholder links, replaced “Tutor” with the correct “Math tutor” role, removed GPA because the brief forbids grades, no secrets or unused packages (runtime has zero dependencies).

## 5. Multilingual and accessible experience (T5)
- 3 complete languages, 153 keys each, verified by test T-01/T-02.
- `<meta charset="utf-8">`, `<html lang>` updated per language; Kazakh letters (ә ғ қ ң ө ұ ү і) verified in T-06 and on the deployed site _(screenshot)_.
- Translation review notes: _(fill in: terms you changed, e.g. “ЖИ” for AI in Kazakh)_.

---

## 6. Testing, security and quality (T6)

### 6.1 Requirements traceability and results
| AC | Requirement(s) | Test | Type | Result (local) | Result (deployed) |
|---|---|---|---|---|---|
| AC-01 | FR-01 | T-16 manual: hero visible on desktop and phone | Manual | _(fill in)_ | _(fill in)_ |
| AC-02 | FR-02, FR-03 | T-04 language switch updates text, lang, title, URL | Auto | PASS | _(fill in)_ |
| AC-02 | FR-03, NFR-07 | T-01 all keys in kk/ru/en; T-02 no placeholders | Auto | T-01 PASS · T-02 FAIL until achievements filled | |
| AC-03 | FR-03 | T-05 language remembered across pages/reload | Auto | PASS | |
| AC-02 | NFR-08 | T-06 Kazakh letters + UTF-8 | Auto | PASS | |
| AC-04 | FR-04, FR-05 | T-17 manual content check of Education | Manual | _(fill in)_ | |
| AC-05 | FR-06 | T-18 manual content check of Projects | Manual | _(fill in)_ | |
| AC-06 | FR-09 | T-09 translated validation errors | Auto | PASS | |
| AC-07 | FR-09, NFR-04 | T-10 mailto, no network request | Auto | PASS | |
| AC-08 | NFR-01, FR-11 | T-07 no horizontal scroll at 320/390/768/1366 px; T-08 mobile menu | Auto | PASS | |
| AC-09 | NFR-03 | T-13 alt/h1/noopener; T-14 axe-core | Auto | PASS (after contrast fix) | |
| AC-10 | FR-10 | T-11 links and assets resolve | Auto | PASS | |
| – | FR-12 | T-12 404 page | Auto | PASS | |
| – | NFR-06 | T-15 no console errors | Auto | PASS | |
| – | NFR-08 | T-19 manual: Chrome, Firefox, Safari/iPhone, Edge | Manual | _(fill in)_ | |
| – | NFR-05 | T-20 HTTPS padlock, http→https | Manual | – | _(fill in)_ |
| – | NFR-02 | T-21 user test with another person | Manual | _(fill in)_ | |

Automated: `npm test` (15 checks, 18 results incl. 4 viewport sizes). Latest local run: **17/18 passed**; the only failure is T-02, caused by the intentional achievement placeholders.

### 6.2 Manual user test
_(Ask one person to: switch to Kazakh, find your high school, open GitHub, submit the form empty, then valid. Record their name/initials (with permission), what confused them, defects, and fixes.)_

### 6.3 Defects found and corrected
| ID | Defect | Found by | Fix |
|---|---|---|---|
| DEF-01 | Kazakh hero title broke mid-word on phones (“ИНКАРМЫ / Н.”) | Screenshot review | Reduced display font scaling on small screens |
| DEF-02 | Russian “Политика конфиденциальности” and Kazakh “Байланысайық” overflowed narrow columns | Overflow script, 320–1920 px | Smaller headings in two-column layouts; equal columns |
| DEF-03 | Plans list caused horizontal scroll at 320 px in Russian | T-07 / element scan | `min-width: 0` on grid children |
| DEF-04 | 6 colour-contrast failures (yellow on red, faded meta text) | T-14 axe-core | Yellow pill with dark text; white headings; removed opacity |
| DEF-05 | Kazakh text sounded machine-translated (e.g. “ЖИ-ге” instead of “ЖИ-ға”, abbreviated months, calques) | My own translation review | Rewrote hero, about, education, projects, experience and plans text in natural Kazakh |
| DEF-07 | First visual design (bold red/yellow poster style) did not match my taste | My review | Redesigned in a calm sage/cream style with terracotta buttons, wavy section edges, rounded cards and line icons; re-ran all tests |
| DEF-08 | Second design (calm sage café style) felt too simple | My review | Third design: Hortensia palette, serif + display type, arch photo frames, stats row, sparkles; brought back the first version's animations (ticker, floating stickers, reveals) |
| DEF-06 | Content focus: OS / system programming items diluted the backend/AI profile | My review | Removed those subjects, the GCC tool and the OS project card in all 3 languages; replaced the card with “Academic software projects” |

### 6.4 Security and dependability review
- **HTTPS:** InfinityFree free SSL _(screenshot)_.
- **Input validation:** form fields validated client-side (required, email pattern, min length, `maxlength`); values are only URL-encoded into a `mailto:` link, never written into the page as HTML (no XSS path). Translations are inserted with `textContent`, not `innerHTML`.
- **Secrets:** none exist; no API keys; `.gitignore` excludes `node_modules`.
- **Authentication:** not implemented (out of scope), so no private content is published.
- **Graceful failure:** without JavaScript the English page still works; storage errors (private mode) are caught; missing translation falls back to English with a console warning; custom 404.
- **Backup:** source in Git/GitHub + a ZIP of the release _(fill in)_.

---

## 7. Repository, AI workflow and agentic review (T7)
- AI exchanges: `03_AI_Evidence`.
- Context engineering: the assignment PDF, my bio, the design reference screenshot, constraints (InfinityFree, no grades) and file map were given to the assistant.
- Agentic review: _(ask an agent to review the repo against requirements, security, accessibility and maintainability; record ≥ 3 accepted, 1 corrected, 1 rejected suggestion with reasons — template in 03_AI_Evidence)_.

## 8. Deployment and launch (T8)
| Item | Value |
|---|---|
| Public URL | _(fill in)_ |
| Final commit / tag | _(fill in, e.g. `v1.0`)_ |
| Launch date | _(fill in)_ |
| Screenshots | desktop kk/ru/en, mobile kk/ru/en _(attach)_ |
| Hosting limitations | InfinityFree: no outgoing mail, daily hit limits, occasional slow first load, SSL issued per subdomain |

### Reflection (400–600 words, write in your own words)
_Suggested points: what your first prompt asked for vs. what launched; what the AI got wrong (invented quote, wrong JUZ40 role, GPA vs. “no grades” rule, Kazakh line breaks, contrast); what you verified yourself (translations, facts, tests, deployed site); remaining limitations (mailto form, English-only SEO, placeholder achievements if any); next improvement (e.g. French version, real project screenshots)._
