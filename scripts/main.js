/* =========================================================
   Olivers Liepiņš — portfolio behavior
   Vanilla JS, no dependencies. Shared across every page.
   Every feature degrades gracefully: if a piece fails,
   the rest of the page stays usable.
   ========================================================= */

(function () {
  "use strict";

  // Respect the user's motion preference.
  var prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Terminal typing effect (home page hero only).
     Phrases are easy to edit — replace the strings below.
     If anything goes wrong, we fall back to static text.
  --------------------------------------------------------- */
  var PHRASES = [
    "Cybersecurity Engineering Student @ TalTech",
    "C & Python Developer",
    "Certified in Cybersecurity (CC) — ISC2",
    "Open to internships & collaboration"
  ];

  function showStaticRole() {
    var staticEl = document.getElementById("typed-static");
    var cursor = document.getElementById("type-cursor");
    if (staticEl) staticEl.style.display = "block";
    if (cursor) cursor.style.display = "none";
  }

  function initTyping() {
    var target = document.getElementById("typed");
    if (!target) return; // no hero on this page

    if (prefersReducedMotion || !PHRASES.length) {
      showStaticRole();
      return;
    }

    var phraseIndex = 0;
    var charIndex = 0;
    var deleting = false;

    var TYPE_MS = 70;
    var DELETE_MS = 35;
    var HOLD_MS = 1600;
    var GAP_MS = 400;

    function tick() {
      try {
        var current = PHRASES[phraseIndex] || "";

        if (!deleting) {
          charIndex++;
          target.textContent = current.slice(0, charIndex);
          if (charIndex >= current.length) {
            deleting = true;
            return window.setTimeout(tick, HOLD_MS);
          }
          return window.setTimeout(tick, TYPE_MS);
        } else {
          charIndex--;
          target.textContent = current.slice(0, Math.max(charIndex, 0));
          if (charIndex <= 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % PHRASES.length;
            return window.setTimeout(tick, GAP_MS);
          }
          return window.setTimeout(tick, DELETE_MS);
        }
      } catch (err) {
        if (window.console) console.warn("Typing effect stopped:", err);
        showStaticRole();
      }
    }

    tick();
  }

  /* ---------------------------------------------------------
     2. Mobile nav toggle.
  --------------------------------------------------------- */
  function initNav() {
    var toggle = document.querySelector(".nav__toggle");
    var menu = document.getElementById("nav-menu");
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        menu.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------------------------------------------------------
     3. Highlight the current page in the nav.
     Hardcoded `is-active` in the HTML is the primary source;
     this is a progressive-enhancement safety net.
  --------------------------------------------------------- */
  function initActiveNav() {
    var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    var links = document.querySelectorAll(".nav__menu a");
    Array.prototype.forEach.call(links, function (a) {
      var href = (a.getAttribute("href") || "").toLowerCase();
      if (href === here || (here === "" && href === "index.html")) {
        a.classList.add("is-active");
        a.setAttribute("aria-current", "page");
      }
    });
  }

  /* ---------------------------------------------------------
     4. Smooth scroll for in-page anchors (e.g. back-to-top).
  --------------------------------------------------------- */
  function initSmoothScroll() {
    var links = document.querySelectorAll('a[href^="#"]');
    Array.prototype.forEach.call(links, function (link) {
      link.addEventListener("click", function (e) {
        var id = link.getAttribute("href");
        if (!id || id === "#") return;
        var target = document.querySelector(id);
        if (!target) return;

        e.preventDefault();
        var behavior = prefersReducedMotion ? "auto" : "smooth";
        try {
          target.scrollIntoView({ behavior: behavior, block: "start" });
        } catch (err) {
          target.scrollIntoView();
        }
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
      });
    });
  }

  /* ---------------------------------------------------------
     5. Entrance animation via IntersectionObserver.
  --------------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll(".section, .card");
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(items, function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    Array.prototype.forEach.call(items, function (el) {
      el.classList.add("reveal");
    });

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    Array.prototype.forEach.call(items, function (el) {
      observer.observe(el);
    });
  }

  /* ---------------------------------------------------------
     6. Back-to-top button: appears after scrolling down.
  --------------------------------------------------------- */
  function initBackToTop() {
    var btn = document.querySelector(".backtotop");
    if (!btn) return;

    function onScroll() {
      if (window.pageYOffset > 400) btn.classList.add("is-shown");
      else btn.classList.remove("is-shown");
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    btn.addEventListener("click", function () {
      var behavior = prefersReducedMotion ? "auto" : "smooth";
      try {
        window.scrollTo({ top: 0, behavior: behavior });
      } catch (err) {
        window.scrollTo(0, 0);
      }
    });
  }

  /* ---------------------------------------------------------
     7. Fill any footer year placeholders.
  --------------------------------------------------------- */
  function initYear() {
    var el = document.getElementById("year");
    if (el) el.textContent = String(new Date().getFullYear());
  }

  /* ---------------------------------------------------------
     Boot. Each init is isolated so one failure can't take
     down the rest of the page.
  --------------------------------------------------------- */
  function boot() {
    [
      initTyping,
      initNav,
      initActiveNav,
      initSmoothScroll,
      initReveal,
      initBackToTop,
      initYear
    ].forEach(function (fn) {
      try {
        fn();
      } catch (err) {
        if (window.console) console.error(fn.name + " failed:", err);
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
