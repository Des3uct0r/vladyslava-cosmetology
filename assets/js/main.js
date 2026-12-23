(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var desktop = window.matchMedia("(min-width: 961px)");

  /* ---------------- header ---------------- */

  var header = doc.querySelector(".site-header");

  function onHeaderScroll() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 10);
  }

  onHeaderScroll();
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  /* ---------------- mobile menu ---------------- */

  var menuBtn = doc.querySelector(".menu-btn");
  var mobileMenu = doc.getElementById("mobile-menu");

  function setMenu(open) {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
    mobileMenu.hidden = !open;
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        setMenu(false);
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 960) setMenu(false);
    });
  }

  /* ---------------- reveal ---------------- */

  var revealItems = Array.prototype.slice.call(doc.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 }
    );
    revealItems.forEach(function (item) { io.observe(item); });
    // safety: never leave content hidden for crawlers or if the observer never fires
    window.setTimeout(function () {
      revealItems.forEach(function (item) { item.classList.add("is-in"); });
    }, 4000);
  } else {
    revealItems.forEach(function (item) { item.classList.add("is-in"); });
  }

  /* ---------------- protocol scroll stage ---------------- */

  var protocol = doc.getElementById("protocol");
  var stage = protocol ? protocol.querySelector(".protocol__stage") : null;
  var steps = protocol ? Array.prototype.slice.call(protocol.querySelectorAll(".protocol__step")) : [];
  var frames = protocol ? Array.prototype.slice.call(protocol.querySelectorAll(".protocol__frame")) : [];
  var countEl = protocol ? protocol.querySelector("[data-count]") : null;
  var progressEl = protocol ? protocol.querySelector("[data-progress]") : null;

  var state = { index: 0, ticking: false, top: 0, range: 1 };

  function measureProtocol() {
    if (!protocol) return;
    state.top = protocol.getBoundingClientRect().top + window.scrollY;
    state.range = Math.max(1, protocol.offsetHeight - window.innerHeight);
  }

  function setStep(index) {
    if (index === state.index) return;
    state.index = index;
    steps.forEach(function (step, i) { step.classList.toggle("is-active", i === index); });
    frames.forEach(function (frame, i) { frame.classList.toggle("is-active", i === index); });
    if (countEl) countEl.textContent = String(index + 1).padStart(2, "0");
  }

  function updateProtocol() {
    state.ticking = false;
    if (!protocol || !desktop.matches || reduceMotion.matches) return;

    var progress = (window.scrollY - state.top) / state.range;
    progress = Math.max(0, Math.min(1, progress));

    if (progressEl) progressEl.style.setProperty("--p", progress.toFixed(4));

    setStep(progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2);
  }

  function requestProtocolUpdate() {
    if (state.ticking) return;
    state.ticking = true;
    window.requestAnimationFrame(updateProtocol);
  }

  if (protocol && stage && steps.length) {
    measureProtocol();
    updateProtocol();
    window.addEventListener("scroll", requestProtocolUpdate, { passive: true });
    window.addEventListener("resize", function () {
      measureProtocol();
      requestProtocolUpdate();
    });
    window.addEventListener("load", function () {
      measureProtocol();
      requestProtocolUpdate();
    });
    if (desktop.addEventListener) {
      desktop.addEventListener("change", function () {
        measureProtocol();
        requestProtocolUpdate();
      });
    }
  }

  /* ---------------- one open accordion at a time ---------------- */

  var panels = Array.prototype.slice.call(doc.querySelectorAll("details.acc"));

  panels.forEach(function (panel) {
    panel.addEventListener("toggle", function () {
      if (!panel.open) return;
      var group = panel.parentElement;
      panels.forEach(function (other) {
        if (other !== panel && other.parentElement === group && other.open) other.open = false;
      });
    });
  });
})();
