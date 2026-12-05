/* Behaviour for every page: language switching, mobile menu,
 * scroll animations and contact-form validation. No dependencies. */
(function () {
  "use strict";

  var CONFIG = {
    email: "askarbekovainkar77@gmail.com",
    languages: ["kk", "ru", "en"],
    fallback: "en",
    storageKey: "site-lang"
  };

  var dict = window.I18N || {};

  /* ---------- Language ---------- */

  function safeGet(key) {
    try { return window.localStorage.getItem(key); } catch (e) { return null; }
  }
  function safeSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (e) { /* private mode: ignore */ }
  }
  function isSupported(lang) {
    return CONFIG.languages.indexOf(lang) !== -1 && !!dict[lang];
  }

  function detectLanguage() {
    var fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl && isSupported(fromUrl)) return fromUrl;
    var saved = safeGet(CONFIG.storageKey);
    if (saved && isSupported(saved)) return saved;
    var browser = (navigator.language || "").slice(0, 2).toLowerCase();
    if (isSupported(browser)) return browser;
    return CONFIG.fallback;
  }

  function t(lang, key) {
    var table = dict[lang] || {};
    if (Object.prototype.hasOwnProperty.call(table, key)) return table[key];
    var fb = dict[CONFIG.fallback] || {};
    if (window.console && lang !== CONFIG.fallback) console.warn("[i18n] missing " + lang + ": " + key);
    return Object.prototype.hasOwnProperty.call(fb, key) ? fb[key] : null;
  }

  var currentLang = CONFIG.fallback;

  function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t(lang, el.getAttribute("data-i18n"));
      if (value !== null) el.textContent = value;
    });

    // data-i18n-attr="attr:key; attr2:key2"
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var parts = pair.split(":");
        if (parts.length !== 2) return;
        var value = t(lang, parts[1].trim());
        if (value !== null) el.setAttribute(parts[0].trim(), value);
      });
    });

    document.querySelectorAll(".lang__btn").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === lang));
    });

    // Links to other pages carry the language with them.
    document.querySelectorAll("a[data-keep-lang]").forEach(function (a) {
      var base = a.getAttribute("href").split("?")[0].split("#")[0];
      a.setAttribute("href", base + "?lang=" + lang);
    });

    // Re-translate any visible form errors.
    document.querySelectorAll(".field__error[data-err]").forEach(function (p) {
      p.textContent = t(lang, p.getAttribute("data-err")) || "";
    });

    // Keep the URL shareable without adding history entries.
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch (e) { /* file:// in some browsers: ignore */ }
  }

  function setLanguage(lang) {
    if (!isSupported(lang)) return;
    safeSet(CONFIG.storageKey, lang);
    applyLanguage(lang);
  }

  document.querySelectorAll(".lang__btn").forEach(function (btn) {
    btn.addEventListener("click", function () { setLanguage(btn.getAttribute("data-lang")); });
  });

  applyLanguage(detectLanguage());

  /* ---------- Contact links ---------- */

  document.querySelectorAll("a[data-email]").forEach(function (a) {
    a.setAttribute("href", "mailto:" + CONFIG.email);
  });

  // Laptops without a mail app may send mailto: links to a browser or search
  // engine, so offer Gmail compose and a copy button as alternatives.
  function gmailUrl(subject, body) {
    var url = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email);
    if (subject) url += "&su=" + encodeURIComponent(subject);
    if (body) url += "&body=" + encodeURIComponent(body);
    return url;
  }
  document.querySelectorAll("a[data-gmail]").forEach(function (a) { a.href = gmailUrl(); });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy") ? resolve() : reject(); } catch (e) { reject(e); }
      document.body.removeChild(ta);
    });
  }
  document.querySelectorAll("[data-copy-email]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      copyText(CONFIG.email).then(function () {
        btn.textContent = t(currentLang, "contact.copied");
        setTimeout(function () { btn.textContent = t(currentLang, "contact.copy"); }, 2000);
      }, function () { btn.textContent = CONFIG.email; });
    });
  });

  /* ---------- Mobile menu ---------- */

  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("nav-menu");
  if (toggle && menu) {
    var close = function () {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
    };
    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      menu.classList.toggle("is-open", !open);
    });
    menu.addEventListener("click", function (e) { if (e.target.closest("a")) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) { close(); toggle.focus(); }
    });
  }

  /* ---------- Reveal on scroll ---------- */

  var reveals = document.querySelectorAll(".reveal");
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || reduced) {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    document.documentElement.classList.add("js-reveal");
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Count-up numbers ---------- */

  var counters = document.querySelectorAll("[data-count]");
  if (counters.length && "IntersectionObserver" in window && !reduced) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target, end = parseInt(el.getAttribute("data-count"), 10);
        var start = end > 100 ? end - 30 : 0, t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var p = Math.min((ts - t0) / 1200, 1), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(start + (end - start) * eased));
          if (p < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
        countIO.unobserve(el);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ---------- Contact form ---------- */

  var form = document.getElementById("contact-form");
  if (form) {
    var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    var showError = function (input, key) {
      var p = document.getElementById(input.id + "-err");
      if (key) {
        p.setAttribute("data-err", key);
        p.textContent = t(currentLang, key);
        input.setAttribute("aria-invalid", "true");
      } else {
        p.removeAttribute("data-err");
        p.textContent = "";
        input.removeAttribute("aria-invalid");
      }
      return !key;
    };

    var validators = {
      name: function (v) { return v ? null : "form.err.nameRequired"; },
      email: function (v) {
        if (!v) return "form.err.emailRequired";
        return EMAIL_RE.test(v) ? null : "form.err.emailInvalid";
      },
      message: function (v) {
        if (!v) return "form.err.messageRequired";
        return v.length < 10 ? "form.err.messageShort" : null;
      }
    };

    var check = function (input) {
      return showError(input, validators[input.name](input.value.trim()));
    };

    Array.prototype.forEach.call(form.elements, function (el) {
      if (!validators[el.name]) return;
      el.addEventListener("blur", function (e) {
        // Skip when focus moves to the submit button: an error appearing here
        // would push the button down and swallow the click. Submit validates anyway.
        var next = e.relatedTarget;
        if (next && next.type === "submit" && next.form === form) return;
        if (el.value) check(el);
      });
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = document.getElementById("form-status");
      var firstInvalid = null;
      ["name", "email", "message"].forEach(function (n) {
        var input = form.elements[n];
        if (!check(input) && !firstInvalid) firstInvalid = input;
      });
      if (firstInvalid) { status.textContent = ""; firstInvalid.focus(); return; }

      var body = form.elements.message.value.trim() +
        "\n\n— " + form.elements.name.value.trim() + " <" + form.elements.email.value.trim() + ">";
      var subject = t(currentLang, "form.subject");
      var gmail = document.getElementById("form-gmail");
      if (gmail) gmail.href = gmailUrl(subject, body);
      var fallback = document.getElementById("form-fallback");
      if (fallback) fallback.hidden = false;
      window.location.href = "mailto:" + CONFIG.email +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);
      status.textContent = t(currentLang, "form.ok");
    });
  }
})();
