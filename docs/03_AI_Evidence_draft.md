# 03 – AI Evidence (draft)

**Tool:** Claude (Claude Code, Anthropic), model shown in the session: Claude Opus 5.5
**Platform:** claude.ai project "Site about myself" · **Dates:** 04.12.2026 – _(fill in)_

> The assignment needs the **exact prompts and complete responses** for ≥ 6 exchanges. Export or copy them from the claude.ai thread into the final PDF. This file lists what each exchange covered and my evaluation; paste the full text under each heading.

| # | Phase | Date | My prompt (summary) | Output used | Problems found | Changes I made | How I verified |
|---|---|---|---|---|---|---|---|
| 1 | Planning | 04.12.2026 | Shared the TSIS #01 PDF, my full bio and a design screenshot; asked what information is needed | List of missing info (photo, high school, links, achievements, JUZ40 role), plan to follow PDF rules | It noticed GPA conflicts with the “no grades” rule; JUZ40 role was ambiguous | Removed GPA; clarified role = math tutor | Re-read PDF slide “Project brief and boundaries” |
| 2 | Implementation | 04.12.2026 | Sent email, hobby (reading), JUZ40 role, high school screenshot | Updated content in all 3 languages; school shown without street address | First draft had an invented teaching quote | Replaced with my real teaching approach | Compared each sentence with my bio |
| 3 | Implementation | 04.12.2026 | Sent GitHub and LinkedIn URLs | Links added to contact section | Could not read my repos to link Lost & Found | Left project without link / added it myself _(fill in)_ | Clicked links on the live site |
| 4 | Testing | 04.12.2026 | (Assistant ran screenshots + automated tests) | `tests/run-tests.js`, 15 checks | Kazakh title broke mid-word, overflow at 320 px, 6 contrast failures | CSS fixes (DEF-01…04) | Re-ran `npm test`: 17/18 pass |
| 5 | Debugging / refactoring | _(fill in)_ | e.g. “Replace the placeholder portrait with my photo and fix …” | | | | |
| 6 | Review | _(fill in)_ | Agentic review prompt below | | | | |

## Exchange 1 – exact initial prompt
_(paste your first message from the thread, including the bio text)_

## Exchange 1 – first usable output
_(paste the assistant's reply + note: first usable version = files in commit “Initial trilingual site”)_

…repeat for exchanges 2–6…

## Agentic code review (T7)
**Prompt to use (context-engineered):**
```
You are reviewing my static personal website repository (files: site/index.html, site/privacy.html,
site/404.html, site/css/style.css, site/js/i18n.js, site/js/main.js, tests/run-tests.js, AGENTS.md).
Requirements are in docs/01_Report_draft.md sections 1.3–1.5 (FR-01..FR-12, NFR-01..NFR-08, AC-01..AC-10).
Constraints: static hosting on InfinityFree, no backend, no grades or private data, kk/ru/en complete.
Review against: (1) requirements coverage, (2) security, (3) accessibility (WCAG 2.1 AA),
(4) maintainability. For each finding give file:line, severity, evidence and a concrete fix.
```

| Finding | Decision | Reason and evidence |
|---|---|---|
| … | Accepted | |
| … | Accepted | |
| … | Accepted | |
| … | Corrected (accepted in a changed form) | |
| … | Rejected | |
