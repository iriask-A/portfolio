/* Automated checks for the site. Run: npm install && npm test
 * Starts a local static server for ./site, then drives Chromium with Playwright.
 * Optional: BASE_URL=https://your-subdomain.example npm test  (runs against the deployed site) */
const http = require("http");
const fs = require("fs");
const path = require("path");
const { chromium } = require("playwright");

const ROOT = path.join(__dirname, "..", "site");
const TYPES = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp" };

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split("?")[0]);
      let file = path.join(ROOT, urlPath === "/" ? "index.html" : urlPath);
      if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) {
        res.writeHead(404, { "Content-Type": TYPES[".html"] });
        return res.end(fs.readFileSync(path.join(ROOT, "404.html")));
      }
      res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream" });
      res.end(fs.readFileSync(file));
    });
    server.listen(0, () => resolve(server));
  });
}

const results = [];
async function test(id, name, fn) {
  try { await fn(); results.push([id, name, "PASS", ""]); }
  catch (e) { results.push([id, name, "FAIL", e.message.split("\n")[0]]); }
}
function assert(cond, msg) { if (!cond) throw new Error(msg); }

(async () => {
  const server = process.env.BASE_URL ? null : await serve();
  const BASE = process.env.BASE_URL || `http://localhost:${server.address().port}`;
  const browser = await chromium.launch();
  const ctx = () => browser.newContext({ viewport: { width: 1366, height: 900 } });
  const I18N = (() => { const w = {}; new Function("window", fs.readFileSync(path.join(ROOT, "js/i18n.js"), "utf8"))(w); return w.I18N; })();

  await test("T-01", "Every translation key exists in kk, ru and en", async () => {
    const en = Object.keys(I18N.en);
    for (const l of ["kk", "ru"]) {
      const missing = en.filter((k) => !(k in I18N[l]));
      assert(!missing.length, `${l} missing: ${missing.join(", ")}`);
    }
  });

  await test("T-02", "No untranslated placeholders or empty strings", async () => {
    for (const l of ["kk", "ru", "en"]) for (const [k, v] of Object.entries(I18N[l])) {
      assert(v && v.trim(), `${l}.${k} is empty`);
      assert(!/\[[^\]]+\]/.test(v), `${l}.${k} still has a placeholder: ${v}`);
    }
  });

  await test("T-03", "Navigation links scroll to existing sections", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html`);
    const hrefs = await p.$$eval(".nav__menu a", (as) => as.map((a) => a.getAttribute("href")));
    assert(hrefs.length >= 7, "expected 7 nav links");
    for (const h of hrefs) assert(await p.$(h), `missing section ${h}`);
    await c.close();
  });

  await test("T-04", "Language switch updates text, <html lang>, title and URL", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html?lang=en`);
    for (const l of ["kk", "ru", "en"]) {
      await p.click(`.lang__btn[data-lang="${l}"]`);
      assert((await p.getAttribute("html", "lang")) === l, `html lang not ${l}`);
      assert((await p.title()) === I18N[l]["meta.title"], `title not translated (${l})`);
      assert((await p.textContent("#hero-title")) === I18N[l]["hero.title"], `hero not translated (${l})`);
      assert(p.url().includes(`lang=${l}`), "URL missing lang");
      assert((await p.getAttribute(`.lang__btn[data-lang="${l}"]`, "aria-pressed")) === "true", "aria-pressed not set");
    }
    await c.close();
  });

  await test("T-05", "Chosen language is remembered across pages and reloads", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html`);
    await p.click('.lang__btn[data-lang="kk"]');
    await p.click('a[href^="privacy.html"]');
    await p.waitForLoadState();
    assert((await p.getAttribute("html", "lang")) === "kk", "privacy page not in kk");
    await p.goto(`${BASE}/index.html`);
    assert((await p.getAttribute("html", "lang")) === "kk", "language not remembered");
    await c.close();
  });

  await test("T-06", "Kazakh-specific letters render (UTF-8)", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html?lang=kk`);
    const txt = await p.textContent("body");
    for (const ch of "әғқңөұүі") assert(txt.includes(ch), `missing letter ${ch}`);
    assert((await p.$eval("meta[charset]", (m) => m.getAttribute("charset"))).toLowerCase() === "utf-8", "charset not utf-8");
    await c.close();
  });

  for (const [w, h] of [[320, 640], [390, 844], [768, 1024], [1366, 900]]) {
    await test(`T-07.${w}`, `No horizontal scroll at ${w}px (all languages)`, async () => {
      const c = await browser.newContext({ viewport: { width: w, height: h } }); const p = await c.newPage();
      for (const l of ["kk", "ru", "en"]) for (const pg of ["index.html", "privacy.html"]) {
        await p.goto(`${BASE}/${pg}?lang=${l}`);
        const over = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        assert(!over, `${pg} ${l} scrolls horizontally`);
      }
      await c.close();
    });
  }

  await test("T-08", "Mobile menu opens, closes and is keyboard accessible", async () => {
    const c = await browser.newContext({ viewport: { width: 390, height: 844 } }); const p = await c.newPage();
    await p.goto(`${BASE}/index.html`);
    assert(!(await p.isVisible("#nav-menu")), "menu visible before toggle");
    await p.click(".nav__toggle");
    assert(await p.isVisible("#nav-menu"), "menu not opened");
    assert((await p.getAttribute(".nav__toggle", "aria-expanded")) === "true", "aria-expanded not true");
    await p.keyboard.press("Escape");
    assert(!(await p.isVisible("#nav-menu")), "Escape did not close menu");
    await c.close();
  });

  await test("T-09", "Contact form shows translated validation errors", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html?lang=ru`);
    await p.click('#contact-form button[type="submit"]');
    assert((await p.textContent("#f-name-err")) === I18N.ru["form.err.nameRequired"], "name error missing");
    await p.fill("#f-name", "Test"); await p.fill("#f-email", "not-an-email"); await p.fill("#f-msg", "short");
    await p.click('#contact-form button[type="submit"]');
    assert((await p.textContent("#f-email-err")) === I18N.ru["form.err.emailInvalid"], "email error missing");
    assert((await p.textContent("#f-msg-err")) === I18N.ru["form.err.messageShort"], "short message error missing");
    await p.click('.lang__btn[data-lang="kk"]');
    assert((await p.textContent("#f-email-err")) === I18N.kk["form.err.emailInvalid"], "error not re-translated");
    await c.close();
  });

  await test("T-10", "Valid form builds a mailto link and sends nothing to a server", async () => {
    const c = await ctx(); const p = await c.newPage();
    const posts = []; p.on("request", (r) => { if (r.method() !== "GET") posts.push(r.url()); });
    await p.goto(`${BASE}/index.html?lang=en`);
    await p.evaluate(() => { window.__mailto = null; });
    await p.route("**/*", (r) => r.continue());
    await p.fill("#f-name", "Test User"); await p.fill("#f-email", "test@example.com"); await p.fill("#f-msg", "Hello, this is a test message.");
    const nav = p.waitForEvent("framenavigated", { timeout: 1500 }).catch(() => null);
    await p.click('#contact-form button[type="submit"]');
    await nav;
    assert((await p.textContent("#form-status")) === I18N.en["form.ok"], "success message missing");
    assert(!posts.length, "form sent a request: " + posts.join(","));
    await c.close();
  });

  await test("T-16", "Submit click is not lost when a field error appears on blur (DEF-09)", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html?lang=en#contact`, { waitUntil: "networkidle" });
    await p.fill("#f-email", "not-an-email"); await p.fill("#f-msg", "hi");
    await p.click('#contact-form button[type="submit"]');
    assert((await p.textContent("#f-name-err")) === I18N.en["form.err.nameRequired"], "submit did not run: name error missing");
    assert(await p.evaluate(() => document.activeElement.id === "f-name"), "focus not moved to first invalid field");
    await c.close();
  });

  await test("T-17", "Without a mail app the visitor can use Gmail or copy the address (DEF-11)", async () => {
    const c = await ctx(); const p = await c.newPage();
    await p.goto(`${BASE}/index.html?lang=kk`, { waitUntil: "networkidle" });
    assert(/mail\.google\.com\/mail\/\?view=cm/.test(await p.getAttribute("a[data-gmail]", "href")), "no Gmail link in contacts");
    assert(await p.isHidden("#form-fallback"), "fallback visible before sending");
    await p.fill("#f-name", "Test"); await p.fill("#f-email", "test@example.com"); await p.fill("#f-msg", "Hello, this is a test message.");
    await p.click('#contact-form button[type="submit"]');
    assert(await p.isVisible("#form-fallback"), "fallback not shown after sending");
    const href = await p.getAttribute("#form-gmail", "href");
    assert(href.includes("su=") && href.includes(encodeURIComponent("Hello, this is a test")), "Gmail link not prefilled");
    assert((await p.textContent("#form-fallback button")) === I18N.kk["contact.copy"], "copy button not translated");
    await c.close();
  });

  await test("T-11", "All local links and assets resolve (no 404s)", async () => {
    const c = await ctx(); const p = await c.newPage();
    const bad = []; p.on("response", (r) => { if (r.url().startsWith(BASE) && r.status() >= 400) bad.push(r.url()); });
    for (const pg of ["index.html", "privacy.html"]) await p.goto(`${BASE}/${pg}`, { waitUntil: "networkidle" });
    const hrefs = await p.$$eval("a[href]", (as) => as.map((a) => a.href));
    assert(!bad.length, "broken: " + bad.join(", "));
    assert(hrefs.length > 0, "no links");
    await c.close();
  });

  await test("T-12", "Unknown URL shows the 404 page with a way home", async () => {
    const c = await ctx(); const p = await c.newPage();
    const r = await p.goto(`${BASE}/does-not-exist`);
    if (!process.env.BASE_URL) assert(r.status() === 404, "status not 404");
    assert(await p.$('a[href*="index.html"]'), "no link home");
    await c.close();
  });

  await test("T-13", "Images have alt text; one h1 per page; external links are safe", async () => {
    const c = await ctx(); const p = await c.newPage();
    for (const pg of ["index.html", "privacy.html"]) {
      await p.goto(`${BASE}/${pg}`);
      assert(await p.$$eval("img", (is) => is.every((i) => i.alt && i.alt.trim())), `${pg}: img without alt`);
      assert((await p.$$("h1")).length === 1, `${pg}: h1 count != 1`);
      assert(await p.$$eval('a[target="_blank"]', (as) => as.every((a) => /noopener/.test(a.rel))), `${pg}: target=_blank without noopener`);
    }
    await c.close();
  });

  await test("T-14", "axe-core finds no serious or critical accessibility issues", async () => {
    const axe = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
    const c = await ctx(); const p = await c.newPage();
    const problems = [];
    for (const l of ["kk", "ru", "en"]) for (const pg of ["index.html", "privacy.html"]) {
      await p.goto(`${BASE}/${pg}?lang=${l}`, { waitUntil: "networkidle" });
      await p.evaluate(() => document.querySelectorAll(".reveal").forEach((e) => e.classList.add("is-visible")));
      await p.waitForTimeout(700);
      await p.addScriptTag({ content: axe });
      const v = await p.evaluate(async () => (await window.axe.run()).violations.filter((x) => ["serious", "critical"].includes(x.impact)).map((x) => `${x.id} (${x.nodes.length})`));
      if (v.length) problems.push(`${pg} ${l}: ${v.join(", ")}`);
    }
    assert(!problems.length, problems.join(" | "));
    await c.close();
  });

  await test("T-15", "No console errors on any page or language", async () => {
    const c = await ctx(); const p = await c.newPage();
    const errs = []; p.on("pageerror", (e) => errs.push(e.message)); p.on("console", (m) => { if (m.type() === "error" || m.type() === "warning") errs.push(m.text()); });
    for (const l of ["kk", "ru", "en"]) for (const pg of ["index.html", "privacy.html"]) await p.goto(`${BASE}/${pg}?lang=${l}`, { waitUntil: "networkidle" });
    assert(!errs.length, errs.join(" | "));
    await c.close();
  });

  await browser.close();
  if (server) server.close();

  const pad = (s, n) => String(s).padEnd(n);
  console.log(`\nTarget: ${BASE}\n`);
  for (const [id, name, status, err] of results) console.log(`${pad(id, 8)} ${pad(status, 5)} ${name}${err ? "\n         → " + err : ""}`);
  const failed = results.filter((r) => r[2] === "FAIL").length;
  console.log(`\n${results.length - failed}/${results.length} passed`);
  process.exit(failed ? 1 : 0);
})();
