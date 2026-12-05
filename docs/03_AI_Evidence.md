# 03 – AI Evidence

**Student:** Ingkar Askarbekova · **Course:** Software Engineering – TSIS #01
**AI tool:** Claude (Claude Code by Anthropic), used through a claude.ai project with a workspace that can edit files, run tests and take browser screenshots.
**Dates:** 04.12.2026 – 06.12.2026

All prompts below are copied exactly from my messages in the project chat. The responses are the assistant's complete replies to me. Between a prompt and its reply the assistant also edited files and ran tools (tests, screenshots); those actions are summarised under "What the AI did".

## Summary table

| # | Phase | Date & time (UTC) | Output used | Problems found | My changes / decision | How I verified |
|---|---|---|---|---|---|---|
| 1 | Planning | 04.12.2026 09:27 | Plan that follows the PDF; list of missing facts; first trilingual site (commit “Add trilingual personal website”) | My bio said “English Tutor” but described maths; GPA conflicts with “no grades” | Removed GPA; confirmed role = maths tutor | Re-read the PDF boundaries slide; checked the site has no GPA |
| 2 | Implementation | 04.12.2026 09:32 | Contact email, hobby, JUZ40 role, high school | AI could not read my Chrome tabs; my school screenshot included a street address | I pasted links myself; school shown without street | Compared each section with my bio; checked links open my profiles |
| 3 | Implementation (correction) | 04.12.2026 09:48 | Name fixed in all files | AI had used “Inkar” from my bio, not my official spelling | Gave the correct spelling; Russian kept as Инкар | Searched the pages for the old spelling |
| 4 | Debugging (translation & content) | 04.12.2026 09:58 | Natural Kazakh text; OS / system programming removed | Machine-like Kazakh (“ЖИ-ге”, “ҚЫР”), off-focus content; the review suggested a wrong programme name | Accepted wording; **rejected** “Ақпараттық жүйелер” (a different programme) | Read Kazakh version myself; test T-01/T-02 for missing keys |
| 5 | Design iteration | 04.12.2026 10:36 | Second design (sage café style) | Too simple for me | Asked for a new direction | Looked at the preview on phone and laptop |
| 6 | Design + photos | 04.12.2026 14:04 | Final Hortensia design, lightly edited photos | Contrast failures and 320 px overflow found by tests | Kept only light photo edits (no face changes) | `npm test` + axe-core, preview on phone |
| 7 | Testing & review | 04.12.2026 22:06 | Audit against all 8 tasks, agentic review, form bug fix, security headers, report drafts | Desktop form click was swallowed (DEF-09) | Accepted 4, corrected 1, rejected 3 suggestions (see agentic review) | 19/19 automated tests; screenshots in `docs/img/` |

---

## Exchange 1 – Planning (exact initial prompt)

**My prompt (04.12.2026 09:27):**

> lets make the following assignment, tell me what you need and i will provide you with the needed information, this is the information you can use about me: If you're creating a personal website, portfolio, or an About Me page, I'd recommend presenting yourself as a Computer Science student, aspiring software engineer, English tutor, and internationally minded young professional.
> Below is information you can use directly on your website. I've separated professional information from personal interests so you can decide what to publish.
> 1. Personal profile
> About Me
> Hi! I'm Inkar Askarbekova, a Computer Systems and Software student at Kazakh-British Technical University (KBTU), based in Almaty, Kazakhstan.
> I'm passionate about technology, problem-solving, continuous learning, and exploring new opportunities. My interests lie primarily in software engineering, backend development, artificial intelligence, and building practical solutions to real-world problems.
> Alongside my technical education, I have experience in English teaching, customer service, sales, and volunteering. These experiences have helped me develop communication, adaptability, research, and problem-solving skills.
> I enjoy exploring different fields, learning new technologies, and challenging myself through academic projects and practical experiences.
> I'm always open to new opportunities, collaborations, and experiences that help me grow both professionally and personally.
> 2. Education
> Education
> Kazakh-British Technical University (KBTU)
> Bachelor's Degree in Computer Systems and Software
> 2024–2028 (Expected)
>
> * Currently pursuing a degree in Computer Systems and Software.
> * GPA: 3.62/4.00 (latest reported).
> * Relevant areas of study: Programming, Software Engineering, Operating Systems, System Programming, Computer Architecture, Mathematics, and Enterprise Architecture.
> * Additional academic interests: Artificial Intelligence, Backend Development, and Generative AI.
>
> 3. Technical skills
> These are the technologies you've worked with or studied. I'd separate practical experience from technologies you're still learning.
> Technical Skills
> Programming Languages
>
> * Java
> * Python
> * C / C++
> * JavaScript
> * TypeScript
> * Go
>
> Backend Development
>
> * Spring Boot
> * Django
> * Django REST Framework
> * REST APIs
> * JWT Authentication
>
> Frontend Development
>
> * Angular 17
> * React
> * HTML
> * CSS
>
> Tools and Platforms
>
> * Git
> * GitHub
> * Visual Studio Code
> * WebStorm
> * GCC
>
> Additional Interests
>
> * Artificial Intelligence
> * Generative AI
> * Generative Adversarial Networks (GANs)
> * Operating Systems
> * System Programming
> * Data Analysis and Power BI
>
> 4. Projects
> Projects
> University Lost & Found Platform
> Technologies: Django REST Framework, Angular 17, TypeScript, JWT, CSS
> Collaborated on the development of a university Lost & Found platform designed to help students report, search for, and recover lost belongings.
> The project involved backend API development, frontend integration, and authentication.
> Operating Systems & System Programming
> Technologies: C, C++
> Academic programming projects focused on operating systems and low-level programming concepts, including system-level operations and understanding how software interacts with computer hardware.
> Academic Software Development Projects
> Worked on various university assignments involving programming, mathematical problem-solving, algorithms, and software development.
> 5. Professional experience
> This section can be particularly valuable because you have experience beyond programming.
> Experience
> English Tutor
> JUZ40 | September – October 2025
>
> * Taught mathematics and supported students in their learning process.
> * Explained complex concepts in an understandable way.
> * Developed communication and teaching skills.
>
> 6. Teaching and communication
> This is something I'd highlight because it's a distinctive part of your background.
> Teaching & Communication
> I have experience teaching English to students of different ages and proficiency levels.
> My teaching approach focuses on practical communication, interactive learning, grammar development, and building students' confidence in speaking.
> I enjoy creating educational materials, developing presentations, designing speaking activities, and finding creative ways to make learning more engaging.
> Teaching has strengthened my ability to explain complex ideas, adapt to different audiences, and communicate effectively.
> 7. Languages
> Languages
>
> * Kazakh — Fluent
> * Russian — Fluent
> * English — Upper-Intermediate / B2 (self-assessed)
> * French — Beginner (A1, currently learning)
>
> 8. Interests and goals
> This section makes your website more personal without revealing too much private information.
> Interests
>
> * Software Engineering and Backend Development
> * Artificial Intelligence and Generative AI
> * Mathematics and Logical Problem-Solving
> * Language Learning
> * Education and Teaching
> * Technology and Innovation
> * International Experiences and Cultural Exchange
> * Reading and Personal Development
>
> Current Goals
>
> * Deepen my knowledge of software engineering and computer science.
> * Explore Artificial Intelligence and Generative AI.
> * Build practical projects and strengthen my development portfolio.
> * Improve my English proficiency and achieve an advanced level.
> * Gain international work and cultural experience.
> * Continuously develop my professional and interpersonal skills.
>
> 9. Website sections I'd recommend
> If you're building a personal portfolio, this is how I'd structure the actual website:
> 01 · Homepage
> Hi, I'm Inkar.
> Computer Systems & Software Student | Aspiring Software Engineer
> A short introduction, your photograph, and links to your GitHub and LinkedIn.
> 02 · About
> My story and interests
> Your background, education, ambitions, and what motivates you.
> 03 · Skills
> Technical toolkit
> Programming languages, frameworks, tools, and technologies.
> 04 · Projects
> Things I've built
> Project descriptions, GitHub repositories, screenshots, and technologies used.
> 05 · Experience
> My professional journey
> Technical projects, teaching, volunteering, and employment.
> 06 · Beyond Technology
> A little more about me
> Languages, reading, teaching, international experiences, and personal interests.
> 07 · Contact
> Let's connect
> LinkedIn, GitHub, and professional email.
> 10. Information you can add to make your website more interesting
> Some additional details would make your portfolio more distinctive:
>
> * Your best academic achievements.
> * Certificates and completed courses.
> * Specific programming projects with GitHub links.
> * Your favorite books.
> * Your personal learning philosophy.
> * What kind of problems you enjoy solving.
> * What you're currently learning.
> * Your future career aspirations.
>
> My recommendation: Don't make your website look like an extended CV. Make it a personal portfolio that shows both your technical abilities and your personality. Your combination of software engineering, teaching, languages, and international interests gives you more dimensions to present than a typical student developer portfolio.
> One particularly good addition would be a "Currently Exploring" section where you show what you're learning right now, such as AI, backend engineering, or a new programming language. It makes your website feel alive rather than like a static resume., No need to add everything just add what you might think will be suitable for the given assignment, and i sent you the design of the site which you can use as inspiration

_Attached: the TSIS #01 assignment PDF and a screenshot of a website design for inspiration._

**AI response (09:28):**

> I read the assignment and I'm building the site now with placeholders. A few things from the PDF shape it: it has to be fully in **Kazakh, Russian and English**, hosted on a free **InfinityFree** subdomain over HTTPS, and it must **not show grades**, so I'm leaving your GPA out. The deadline is **December 6, 23:59**.
>
> To fill the gaps, could you send me:
>
> 1. **A photo** of yourself you're happy to publish (or say "no photo" and I'll use an illustrated placeholder).
> 2. **Your previous high school** (name and city). The PDF requires it.
> 3. **Links**: GitHub, LinkedIn, and a contact email you're OK showing publicly.
> 4. **Hobbies, achievements and extracurricular activities**, even small ones (olympiads, certificates, clubs, volunteering details). The PDF asks for all three.
> 5. **The Lost & Found project link**, if the repo is public.
> 6. Quick check: your JUZ40 role says "English Tutor" but the description says you taught mathematics. Which one is right?
>
> The PDF also asks for a report, UML diagrams, tests and an AI-evidence log. I'll draft the ones I can (README, AGENTS.md, diagrams, requirements) once the site is up.

**First usable output:** the first version of the site (commit “Add trilingual personal website (kk/ru/en)”), followed by tests and docs; reply at 09:44:

> Your site is ready in all three languages. I tested it at phone, tablet and desktop sizes, and 17 of the 18 automated checks pass. The one that fails is on purpose: it blocks release while the achievements are still placeholders. _(…the reply continued with what was still needed and the two zip files.)_

**My evaluation:** Useful: the AI found two conflicts in my own bio (GPA vs. the “no grades” rule; “English Tutor” vs. teaching maths). Not useful: it invented placeholder achievements that I had to replace. I verified the plan against the PDF myself.

---

**Screenshot of my prompt in the claude.ai project chat** (times on screenshots are Almaty time, UTC+5; the full prompt text is above):

![Exchange 1 prompt](img/prompt-ex1.jpg)

---

## Exchange 2 – Implementation (personal facts)

**My prompt (09:32):**

> askarbekovainkar77@gmail.com, reading books, at juz40 i was a math tutor

_Attached: a 2GIS screenshot of my school (Secondary School No. 40, Boraldai)._

**AI response (09:34):**

> Could you paste your GitHub and LinkedIn links here? I can't reach your Chrome right now (the Claude extension isn't connected), so I can't read them from the open tabs.
>
> Meanwhile I've added your school (Secondary School No. 40, Boraldai), your email, reading books, and the math tutor role at JUZ40. I'm showing the school by name and village only, without the street address, since the assignment says not to publish addresses.

**Follow-up prompt (09:35):** `www.linkedin.com/in/ingkar-askarbekova-b86794360  https://github.com/iriask-A`

**My evaluation:** The AI correctly left out the school's street address (privacy rule). It could not open my browser, so I had to paste links. I checked that both links open my real profiles.

---

**Screenshots of my prompts** (contact email and the school's street address blurred for privacy):

![Exchange 2 prompt](img/prompt-ex2.jpg)

![Exchange 2 follow-up](img/prompt-ex2b.jpg)

---

## Exchange 3 – Implementation (correction of my name)

**My prompt (09:48):**

> my name is Ingkar Askarbekova, Іңкәр Асқарбекова

**AI response (09:50):**

> Your name is fixed everywhere and the preview is updated. English now says **Ingkar Askarbekova** ("Hi, I'm Ingkar."), and Kazakh says **Іңкәр Асқарбекова** ("Сәлем, мен Іңкәрмін."). The README, report drafts and both zips are updated too.
>
> For the Russian version I kept **Инкар Аскарбекова**. If you'd rather use another spelling, for example Іңкәр or Ингкар, tell me and I'll change it.

**My evaluation:** The AI had copied “Inkar” from my informal bio. Lesson: facts like names must come from me, not from an earlier text. I searched the site for the old spelling afterwards.

---

## Exchange 4 – Debugging translations and content

**My prompt (09:58):** I pasted a full Kazakh language and design review (it was pasted twice by accident; the full text is in Appendix A). It starts:

> Here is a complete review of your Kazakh portfolio draft: natural Kazakh fixes, what to add vs. leave out, a design critique, and explicit instructions to strip out all Operating Systems & System Programming material.

**AI response (10:01):**

> I applied the review, and the preview and both zips are updated.
>
> - **Kazakh text:** I used the suggested wording throughout, for example "Сәлем, мен — Іңкәр.", "ЖИ-ға", "Қыркүйек – қазан 2025", and the new hero, about, projects, experience and plans text.
> - **Operating systems and system programming:** removed from all three languages. That covers both subjects, the GCC tool, the OS/hardware wording in the KBTU card, and the OS project card. To keep three project cards, that slot now shows "Academic software projects", based on the university assignments you mentioned in your bio.
> - **Design:** the Skills section is now cream instead of red, so there's less saturated color in a row. Text has a bit more line spacing, and the active language button is red and underlined.
>
> I made two choices you might want to change:
> - I kept your program as "Есептеу жүйелері және бағдарламалық қамтамасыз ету" (Computer Systems and Software) instead of the review's "Ақпараттық жүйелер". That second name belongs to a different program.
> - I kept your name as Іңкәр, not Инкар.
>
> The achievements are still the last placeholders.

**My evaluation:** Good example of the AI *not* blindly accepting input: the review suggested the wrong programme name and an outdated spelling of my name, and the AI kept the correct ones. I checked the Kazakh text myself on the preview.

---

**Screenshot of my prompt and the assistant's reply in the chat:**

![Exchange 4 prompt](img/prompt-ex4.jpg)

---

## Exchange 5 – Design iteration

**My prompt (10:36):**

> i dont like the design, can you try to do it like that?

_Attached: a screenshot of a café website (sage green, cream, terracotta buttons)._

**AI response (10:45):**

> I redesigned the site in the style of your reference, and the preview is updated.
>
> The new look has a sage and cream palette, terracotta buttons and a rounded friendly font. Sections have wavy edges, the cards are soft and rounded, and there are small line icons throughout. Like the café example, the hero is split: text on the left, and a large rounded photo card on the right with a sage shape behind it.
>
> All the content and all three languages are kept. The photo card currently shows a placeholder, ready for your picture.
>
> The tests still pass 17 of 18, and nothing overflows from phone to desktop. The zips are rebuilt as well.

**My evaluation:** Technically correct (tests still passed after a full restyle), but the result was too plain for me, so I rejected the direction in the next prompt. The design was inspired by, not copied from, the reference.

---

**Screenshot of my prompt with the reference image:**

![Exchange 5 prompt](img/prompt-ex5.jpg)

---

## Exchange 6 – Final design and photo editing

**My prompt (14:04):**

> Great. I really like the idea. I mean, it's cozy, but it's too simple. I like the idea. The site you have made for me previously. It had some combinations with creative, but it was kind of too reddish or bright. I didn't like it, but the animations, transitions are great. So there are some color palette and some inspirations for you to use it. Would you make it kind of funnier or something? And there are some pictures of you. As you may see, they are not professional. So I don't want to add those pictures to my website. Maybe you can edit them so it looks kind of better. I mean, not fully originated, but could you a little bit fix them so it's appropriate for them? You could just also edit it according to the vibe of the site. So like, concentrate on a specific color maybe

_Attached: a colour palette (Hortensia), two portfolio inspirations and 8 of my photos._

**AI response (14:13):**

> The new design is live in the preview, with your photos.
>
> **Look:** It uses the Hortensia colors (rose, blue-grey, beige, mûre and dark taupe) with deep mulberry-navy "aurora" sections. Titles are in an elegant serif, your name is in the chunky font from the first version, and photos sit in arch frames with sparkles. There's also a numbers row: 3 site languages, 6 programming languages, 4 spoken languages, and 2028.
>
> **Animations:** The ones you liked from the first version are back: the moving ticker, floating stickers and fade-in on scroll. I also added twinkling sparkles, numbers that count up, and cards that tilt when you hover over them.
>
> **Photos:** I only cropped them, fixed light and white balance, and added a soft mauve tone. Faces are unchanged.
> - Evening city view: hero
> - Mountains: About
> - Park by the fountain: Beyond Code
> - Close portrait: a small round photo in Contact
>
> I skipped the home and bed selfies and the store mirror photo. If you'd prefer a different photo in any spot, tell me which one.
>
> The tests still pass 17 of 18, and the zips include the photos. The two achievement lines are the last placeholders.

**My evaluation:** This is the design I kept. Ethical point: I asked for light edits only, and the AI did not generate or change my face; it used normal photo corrections. The automated tests caught two contrast problems and a 320 px overflow, which were fixed before I saw it.

---

## Exchange 7 – Testing and review

**My prompt (22:06):**

> check the format, everything by the assignment criteria. So I should get the max point. So do whatever things are required after you've made the design information decide. So show the steps and make whatever it requires.

**AI response:** _(paste the assistant's final reply of 04.12.2026 here — it lists what was completed and my remaining steps)_

**What the AI did:** audited all 8 tasks; replaced the placeholder achievements with true items; added `.htaccess` (HTTPS redirect + security headers); found and fixed a real form bug (DEF-09) with a new test; rendered the UML diagrams and wireframes; wrote the agentic review; updated the report; tagged `v1.0`.

**My evaluation:** I opened the preview and later the live site, tried the contact form on my iPhone, checked that my email and the school's street address are not exposed where they should not be, and read the report. The AI also deployed the site with me in my own Chrome: it created the hosting account and GitHub repository, but I had to do the human check, the file upload and the confirmations myself.

---

## Agentic code review

See `docs/agentic-review.md` for the exact prompt and full findings table. Summary: **accepted** R1 form bug, R2 security headers, R3 language button labels, R4 image loading; **corrected** R5 `hreflang` (needs absolute URLs, set after deployment); **rejected** R6 PHP mail form, R7 “mailto header injection” (false positive), R8 email obfuscation.

---

## Appendix A – Exchange 4 full prompt (exact text)

The message contained the same review twice; the second identical copy is omitted below and marked.

> Here is a complete review of your Kazakh portfolio draft: natural Kazakh fixes, what to add vs. leave out, a design critique, and explicit instructions to strip out all Operating Systems & System Programming material.
>
> 1. Fixed Kazakh Sentences (Natural & Accurate)
> Machine translations often sound literal, awkward, or slightly off in Kazakh. Below are natural, idiomatic fixes across your sections—with all Operating Systems and System Programming mentions removed (marked as removed where applicable):
>
> Hero (`image_9e06ef.jpg`)
>
> * Current: `СӘЛЕМ, МЕН ИНКАРМЫН.` / `ІТ БАҒЫТЫНЫҢ СТУДЕНТІ · БОЛАШАҚ БАҒДАРЛАМАЛЫҚ ИНЖЕНЕР`
>    * Fix: `СӘЛЕМ, МЕН — ИНКАР.` / `АҚПАРАТТЫҚ ЖҮЙЕЛЕР СТУДЕНТІ · БОЛАШАҚ БАҒДАРЛАМАЛЫҚ ИНЖЕНЕР` (or `БАҒДАРЛАМАЛАУ ИНЖЕНЕРІ`). Using `МЕН — ИНКАР.` feels cleaner and less like a direct calque of "I'm Inkar."
> * Current: `ҚАЗАҚСТАН-БРИТАН ТЕХНИКАЛЫҚ УНИВЕРСИТЕТІНДЕ ОҚИМЫН, САБАҚ БЕРЕМІН ЖӘНЕ ТІЛДЕР ҮЙРЕНЕМІН. НАҚТЫ МӘСЕЛЕЛЕРДІ ЖҰМЫС ІСТЕЙТІН КОДҚА АЙНАЛДЫРҒАНДЫ ҰНАТАМЫН, ӘСІРЕСЕ БЭКЕНДТЕ.`
>    * Fix: `ҚБТУ-да оқимын, сабақ беремін және шет тілдерін үйренемін. Нақты мәселелерді шешетін код жазғанды ұнатамын, әсіресе бэкенд бағытында.`
> * Stickers / badges:
>    * `БЭКЕНДТІ ЖАҚСЫ КӨРЕМІН` -> `БЭКЕНД ҰНАЙДЫ` (more natural than "love backend" in this context)
>    * `ЖИ-ГЕ ҚЫЗЫҒАМЫН` -> `ЖИ-ҒА ҚЫЗЫҒАМЫН` (vowel harmony: ЖИ takes `-ға`, not `-ге`)
>    * `РЕПЕТИТОР` -> keep or use `РЕПЕТИТОРМЫН`
>
> 01 · Мен туралы (`image_9e070e.jpg`)
>
> * Current: `Мен Инкар Аскарбекова, ҚБТУ-дың «Есептеу жүйелері және бағдарламалық қамтамасыз ету» бағытының студентімін, Алматыда тұрамын.`
>    * Fix: `Мен — Инкар Асқарбекова, ҚБТУ-дың Ақпараттық жүйелер бағытының студентімін, Алматыда тұрамын.` (Check your exact program name in Kazakh so it matches your official transcript/records.)
> * Current: `Мені бағдарламалық инженерия, бэкенд әзірлеу және жасанды интеллект қызықтырады: нақты мәселелерді шешетін практикалық шешімдер жасау.`
>    * Fix: `Маған бағдарламалық инженерия, бэкенд әзірлеу және жасанды интеллект қызық — нақты мәселелерді шешетін практикалық жобалар жасағым келеді.`
> * Current: `Бағдарламалаудан бөлек, репетитор, клиенттерге қызмет көрсету және сату саласында, сондай-ақ волонтер болып жұмыс істедім. Бұл тәжірибе маған түсінікті түсіндіруді, мұқият тыңдауды және тез бейімделуді үйретті, енді бұл дағдыларды әр командалық жобада қолданамын.`
>    * Fix: `Бағдарламалаудан бөлек, репетитор, сату және клиенттерге қызмет көрсету саласында, сондай-ақ волонтер болып еңбек еттім. Бұл тәжірибе күрделі нәрсені қарапайым түсіндіруге, мұқият тыңдауға және тез бейімделуге үйретті — осы дағдыларды әр командалық жобада қолданамын.`
> * Current: `Жаңа салаларды ашқанды, жаңа технологияларды меңгергенді және өзіме сын қойғанды ұнатамын. Өсуіме көмектесетін мүмкіндіктер мен ынтымақтастыққа әрқашан ашықпын.`
>    * Fix: `Жаңа бағыттарды игергенді, жаңа технологияларды үйренуді және өзіме биік талап қойғанды ұнатамын. Өсуге мүмкіндік беретін жобалар мен серіктестікке әрдайым ашықпын.`
>
> 02 · Білім (`image_9e0748.jpg`, `image_9e0764.jpg`)
>
> * Current: `2024 – 2028 (КҮТІЛУДЕ)`
>    * Fix: `2024 – 2028 (ЖОСПАР)` or `2024 – 2028` (`КҮТІЛУДЕ` sounds like waiting on a result rather than a graduation year).
> * Current: `Мамандығым бағдарламалар мен компьютерлік жүйелердің бірге қалай жұмыс істейтіні туралы: бағдарламалау мен алгоритмдерден бастап операциялық жүйелер мен аппараттық құралдарға дейін.`
>    * Fix: Remove the low-level OS/hardware framing you want dropped and keep it aligned with software & information systems: `Мамандығым бағдарламалар, деректер және жүйелердің қалай бірге жұмыс істейтінін қамтиды — алгоритмдер мен бағдарламалаудан бастап заманауи қосымшаларды жобалауға дейін.`
> * Courses (`Өткен және қазір оқып жүрген пәндерім`):
>    * Remove the `ОПЕРАЦИЯЛЫҚ ЖҮЙЕЛЕР` and `ЖҮЙЕЛІК БАҒДАРЛАМАЛАУ` cards completely (as well as the `GCC` badge under tools and the `ОПЕРАЦИЯЛЫҚ ЖҮЙЕЛЕР ЖӘНЕ ЖҮЙЕЛІК БАҒДАРЛАМАЛАУ` project card in `image_9e07a3.jpg`).
>    * Keep clean, natural descriptions for the remaining courses:
>       * `БАҒДАРЛАМАЛАУ`: `Python, C/C++ және Java тілдерінде бағдарламалау негіздері мен есеп шығару.`
>       * `КОМПЬЮТЕР АРХИТЕКТУРАСЫ`: `Процессор, жад және машиналық командалардың жұмыс істеу қағидаттары.`
>       * `МАТЕМАТИКА`: `Информатика мен логикалық ойлаудың математикалық негіздері.`
>       * `КОРПОРАТИВТІК АРХИТЕКТУРА`: `Ұйымдағы бизнес-процестер, деректер және АТ жүйелерінің өзара байланысы.`
>       * `БАҒДАРЛАМАЛЫҚ ИНЖЕНЕРИЯ`: `Талаптарды жинау, жобалау, тестілеу және өнімді шығару. Бұл сайт — осы курстың жобаларының бірі.`
>
> 03 · Дағдылар (`image_9e076b.jpg`)
>
> * Keep the category headers (`ТІЛДЕР`, `БЭКЕНД`, `ФРОНТЕНД`, `ҚҰРАЛДАР`). Remove `GCC` from `ҚҰРАЛДАР` to honor your request to drop system programming material.
>
> Дәл қазір · Не үйреніп жүрмін (`image_9e0787.jpg`)
>
> * Current: `Генеративтік ЖИ және GAN желілерінің суреттер жасауды қалай үйренетіні.` (A bit clunky—"how generative AI and GANs learn to make images.")
>    * Fix: `Генеративтік ЖИ және GAN модельдері арқылы кескін генерациялау.`
> * Current: `Spring Boot және Django REST Framework арқылы бэкенд әзірлеу.` -> Good.
> * Current: `Go тілі: қарапайымдылығы мен параллельдік моделі үшін.`
>    * Fix: `Go тілі: қарапайым синтаксисі мен параллельдік (concurrency) мүмкіндіктері үшін.`
> * Current: `Француз тілі нөлден: қазір А1 деңгейі.`
>    * Fix: `Француз тілі: нөлден бастап, қазіргі деңгейім — A1.`
>
> 04 · Жобалар (`image_9e07a3.jpg`)
>
> * Card 1 (`УНИВЕРСИТЕТТІҢ ЖОҒАЛҒАН ЗАТТАР БЮРОСЫ`):
>    * Current: `Студенттерге жоғалған заттары туралы хабарлауға, оларды іздеуге және қайтаруға көмектесетін платформа. Мен REST API, фронтендті біріктіру және JWT аутентификациясы бойынша жұмыс істедім.`
>    * Fix: `Студенттерге жоғалған заттарды табуға және қайтаруға көмектесетін платформа. Мен REST API, JWT аутентификациясы және фронтендті біріктіру бөліктерін әзірледім.`
> * Card 2: Remove `ОПЕРАЦИЯЛЫҚ ЖҮЙЕЛЕР ЖӘНЕ ЖҮЙЕЛІК БАҒДАРЛАМАЛАУ` and replace it with a real project you actually want to showcase (such as a web/ML/software engineering project—see Section 2).
> * Card 3 (`ҮШ ТІЛДІ ЖЕКЕ САЙТ`):
>    * Current: `Сіз оқып отырған сайт: жазбаша талаптар бойынша ЖИ көмекшісінің көмегімен қазақ, орыс және ағылшын тілдерінде, фреймворксіз жасалған.`
>    * Fix: `Қазақ, орыс және ағылшын тілдерінде фреймворксіз әзірленген жеке портфолио сайты (ЖИ көмегімен құрылымдалған).`
>
> 05 · Тәжірибе (`image_9e07c0.jpg`)
>
> * Quote box: `«Менің оқыту тәсілім: тірі қарым-қатынас, интерактивті сабақтар және оқушылардың сөйлеуге деген сенімділігі».` (Note: in Kazakh punctuation, the period goes inside or outside cleanly without a trailing period after the quote mark if it ends the sentence—`«...сенімділігі».` is standard).
> * Current: `ҚЫР – ҚАЗ 2025` -> Fix: `ҚЫРКҮЙЕК – ҚАЗАН 2025` (abbreviated months like `ҚЫР` look like a typo).
> * Current: `МАТЕМАТИКА РЕПЕТИТОРЫ · JUZ40` -> Fix: `МАТЕМАТИКА РЕПЕТИТОРЫ · JUZ40` (keep title, fix body: `Математикадан сабақ бердім, күрделі тақырыптарды түсінікті етіп түсіндіріп, оқушыларға қолдау көрсеттім.`)
> * Current: `АҒЫЛШЫН ТІЛІ РЕПЕТИТОРЫ` -> `Әр жастағы және әртүрлі деңгейдегі оқушылармен сабақ өткіземін: еркін сөйлеуге сенімділік беруге және өзім жасайтын интерактивті материалдарға басымдық беремін.`
> * Current: `КЛИЕНТТЕРГЕ ҚЫЗМЕТ КӨРСЕТУ, САТУ ЖӘНЕ ВОЛОНТЕРЛІК` -> `Клиенттермен жұмыс істеу тыңдай білуге, бейімделуге және мәселені сол жерде шешуге үйретті.`
>
> 06 · Кодтан тыс (`image_9e07c8.jpg`)
>
> * Languages: `Қазақ тілі` (`ЕРКІН`), `Орыс тілі` (`ЕРКІН`), `Ағылшын тілі` (`B2`), `Француз тілі` (`A1`).
> * Hobbies:
>    * `Кітап оқу және өзін-өзі дамыту`
>    * `Тілдер мен мәдениеттерді үйрену`
>    * `Математикалық және логикалық есептер`
>    * `Шығармашылық оқу тапсырмаларын құрастыру`
> * Achievements & Activity (`ЖЕТІСТІКТЕР МЕН БЕЛСЕНДІЛІК`):
>    * Replace `[Жетістік, олимпиада немесе сертификат]` and `[Клуб немесе студенттік белсенділік]`placeholders with real items—otherwise raw bracketed placeholders look unfinished to recruiters or peers.
>
> 07 · Алда (`image_9e07e5.jpg`)
>
> * 01 `ИНЖЕНЕР РЕТІНДЕ ӨСУ`: `Бағдарламалық инженериядағы білімімді тереңдетіп, портфолиоға нақты бэкенд жобалар қосу.`
> * 02 `ЖИ-ҒА ТЕРЕҢІРЕК ЕНУ`: `Курстар мен практикалық жобалар арқылы жасанды интеллект және генеративтік модельдерді зерттеу.` (Fixed `ЖИ-ГЕ` -> `ЖИ-ҒА`.)
> * 03 `ХАЛЫҚАРАЛЫҚ ТӘЖІРИБЕ`: `Ағылшын тілін жоғары деңгейге жеткізіп, шетелде оқу немесе халықаралық жұмыс тәжірибесін алу.`
> * 04 `ОҚЫТУДЫ ЖАЛҒАСТЫРУ`: `Өзім үйрене жүріп, басқаларға да білім беру.`
>
> 2. Rational Feedback: What to Add vs. What Not to Add
> What to Add (High Signal, Low Clutter)
>
> 1. Concrete links & proof on projects: A portfolio project card is much stronger when it links to a GitHub repo, live demo, or clear outcome (even a 1-line summary of what you built and why it mattered) rather than only listing tags.
> 2. Real role scope in team projects: If you mention a team or ML/web project, state your exact responsibilities clearly so there is no ambiguity about who built what.
> 3. Replace bracketed placeholders (`[...]`): Fill in real achievements, courses, or activities—or remove the placeholder bullets until you're ready to populate them.
>
> What NOT to Add (Rational Filtering)
>
> 1. Operating Systems & System Programming details: Since you explicitly want those removed, dropping them keeps your site aligned with backend/software engineering, AI interests, and teaching—rather than diluting attention across low-level system topics you don't want to foreground.
> 2. Inflated proficiency claims or vanity metrics: Avoid fake skill percentage bars (like 90% in a framework) or exaggerated claims about languages/tools you only just started (`A1` French is honest and refreshing; keep expectations realistic).
> 3. Personal/private life details: Keep hobbies and personal notes high-level (reading, languages, logic puzzles, teaching materials). Don't put private contact details, personal schedules, or sensitive background info on a public site.
> 4. Every single minor class exercise: Listing every lab assignment or introductory class makes a site feel like a syllabus rather than a personal brand.
>
> 3. Design Critique (Rational Point of View)
> The visual direction has strong personality and memorability—bold neo-brutalist / editorial poster energy with crisp borders, chunky display typography, and distinct section color blocks. However, a few practical issues hold it back:
>
> 1. High contrast & color fatigue across long scrolls: Alternating bright red (`#C93B2B` / similar), warm yellow, cream, and near-black sections creates energy, but switching between saturated backgrounds every section can feel visually heavy over 7+ screens. Giving some sections more breathing room or slightly softer surface transitions will improve readability.
> 2. Typographic scale & line length: The all-caps display headings (`СӘЛЕМ, МЕН ИНКАРМЫН.`, `НЕ ҮЙРЕНІП ЖҮРМІН`) look bold, while body text inside some cards/columns is slightly dense. Increasing line-height slightly and keeping card copy to 2–3 tight lines makes scanning much faster.
> 3. Navbar & language switcher clarity: Having `ҚАЗ | РУС | ENG` in the top bar is great for a trilingual site, and keeping navigation links concise prevents wrapping on smaller viewports. Ensure the active language state (`ҚАЗ`) is unmistakable and that browser chrome/tabs aren't cropped when sharing screenshots.
> 4. Card consistency: In `04 · Жобалар`, three cards sit side-by-side cleanly, so replacing the removed OS card with an equally structured project card (title, 2–3 sentence summary, 3–5 tech tags) will keep the grid balanced.
>
> If you want, share the exact English or Russian source text for any section you're unsure about and we can tighten the Kazakh wording even further.
>
> [second identical copy of the review omitted]
>
> Got it—thank you for the correction! Your name is Ingkar Askarbekova (Іңкәр Асқарбекова).
>
> Here are the exact name updates to use across the Kazakh version of your site:
>
> * Hero: `СӘЛЕМ, МЕН — ІҢКӘР.`
> * About (`01 · Мен туралы`): `Мен — Іңкәр Асқарбекова, ...`
> * Page/browser title & metadata: `Ingkar Askarbekova` / `Іңкәр Асқарбекова`
>
> If you'd like me to write out a clean, copy-paste-ready Kazakh text block with Іңкәр Асқарбекова and all the fixes + removed Operating Systems/System Programming items in one place, just let me know!
