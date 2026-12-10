(function () {
  "use strict";

  var doc = document;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var desktop = window.matchMedia("(min-width: 921px)");

  /* ---------------- header ---------------- */

  var header = doc.querySelector(".site-header");
  function onHeaderScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  onHeaderScroll();
  window.addEventListener("scroll", onHeaderScroll, { passive: true });

  /* ---------------- mobile menu ---------------- */

  var menuBtn = doc.querySelector(".menu-btn");
  var mobileMenu = doc.getElementById("mobile-menu");

  function closeMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Відкрити меню");
    mobileMenu.hidden = true;
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", function () {
      var open = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!open));
      menuBtn.setAttribute("aria-label", open ? "Відкрити меню" : "Закрити меню");
      mobileMenu.hidden = open;
    });

    mobileMenu.addEventListener("click", function (event) {
      if (event.target.closest("a")) closeMenu();
    });

    doc.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileMenu.hidden) {
        closeMenu();
        menuBtn.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 920) closeMenu();
    });
  }

  /* ---------------- reveal on scroll ---------------- */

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
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealItems.forEach(function (item) { io.observe(item); });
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
    if (!protocol || !stage) return;
    var rect = protocol.getBoundingClientRect();
    state.top = rect.top + window.scrollY;
    state.range = Math.max(1, protocol.offsetHeight - window.innerHeight);
  }

  function setStep(index) {
    if (index === state.index) return;
    state.index = index;
    steps.forEach(function (step, i) {
      step.classList.toggle("is-active", i === index);
    });
    frames.forEach(function (frame, i) {
      frame.classList.toggle("is-active", i === index);
    });
    if (countEl) countEl.textContent = String(index + 1).padStart(2, "0");
  }

  function updateProtocol() {
    state.ticking = false;
    if (!protocol || !stage || !desktop.matches || reduceMotion.matches) return;

    var progress = (window.scrollY - state.top) / state.range;
    progress = Math.max(0, Math.min(1, progress));

    if (progressEl) progressEl.style.setProperty("--p", progress.toFixed(4));

    var index = progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2;
    setStep(index);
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

  /* ---------------- price -> service prefill ---------------- */

  var serviceSelect = doc.getElementById("service");
  Array.prototype.forEach.call(doc.querySelectorAll("[data-service]"), function (link) {
    link.addEventListener("click", function () {
      if (!serviceSelect) return;
      var value = link.getAttribute("data-service");
      Array.prototype.forEach.call(serviceSelect.options, function (option) {
        if (option.textContent.trim() === value) {
          serviceSelect.value = option.value || option.textContent;
          serviceSelect.classList.remove("is-invalid");
        }
      });
    });
  });

  /* ---------------- booking form ---------------- */

  var form = doc.getElementById("booking-form");
  if (!form) return;

  var statusEl = doc.getElementById("form-status");
  var nameInput = doc.getElementById("name");
  var phoneInput = doc.getElementById("phone");
  var consentInput = doc.getElementById("consent");

  function fieldWrap(input) {
    return input ? input.closest(".field") : null;
  }

  function showError(input, message) {
    if (!input) return;
    var wrap = fieldWrap(input) || input.closest(".field--full") || input.closest(".consent");
    var error = doc.querySelector('[data-error-for="' + input.name + '"]');
    input.setAttribute("aria-invalid", "true");
    if (wrap) wrap.classList.add("has-error");
    if (error) {
      if (message) error.textContent = message;
      error.hidden = false;
    }
  }

  function clearError(input) {
    if (!input) return;
    var wrap = fieldWrap(input) || input.closest(".field--full") || input.closest(".consent");
    var error = doc.querySelector('[data-error-for="' + input.name + '"]');
    input.removeAttribute("aria-invalid");
    if (wrap) wrap.classList.remove("has-error");
    if (error) error.hidden = true;
  }

  function phoneDigits(value) {
    return (value || "").replace(/\D/g, "");
  }

  function validPhone(value) {
    var digits = phoneDigits(value);
    return digits.length >= 10 && digits.length <= 13;
  }

  function validate() {
    var ok = true;

    if (!nameInput.value.trim() || nameInput.value.trim().length < 2) {
      showError(nameInput, "Вкажіть ім’я — хоча б дві літери.");
      ok = false;
    } else {
      clearError(nameInput);
    }

    if (!validPhone(phoneInput.value)) {
      showError(phoneInput, "Вкажіть номер у форматі +380 __ ___ __ __.");
      ok = false;
    } else {
      clearError(phoneInput);
    }

    if (!serviceSelect.value) {
      showError(serviceSelect, "Оберіть варіант — або «потрібна порада».");
      ok = false;
    } else {
      clearError(serviceSelect);
    }

    if (!consentInput.checked) {
      showError(consentInput, "Потрібна згода на обробку даних.");
      ok = false;
    } else {
      clearError(consentInput);
    }

    return ok;
  }

  [nameInput, phoneInput, serviceSelect, consentInput].forEach(function (input) {
    if (!input) return;
    var evt = input.type === "checkbox" || input.tagName === "SELECT" ? "change" : "input";
    input.addEventListener(evt, function () {
      if (input.getAttribute("aria-invalid") === "true") clearError(input);
    });
  });

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (statusEl) statusEl.textContent = "";

    if (!validate()) {
      var firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var name = nameInput.value.trim();
    var phone = phoneInput.value.trim();
    var service = serviceSelect.value;
    var time = doc.getElementById("time").value.trim();
    var message = doc.getElementById("message").value.trim();

    var body = [
      "Заявка на сеанс",
      "",
      "Ім’я: " + name,
      "Телефон: " + phone,
      "Послуга: " + service,
      time ? "Бажаний час: " + time : "",
      message ? "Коментар: " + message : "",
      "",
      "Надіслано з сайту vladyslava-cosmetology"
    ].filter(Boolean).join("\n");

    var mailto = "mailto:hello@vladyslava.example" +
      "?subject=" + encodeURIComponent("Заявка на сеанс — " + name) +
      "&body=" + encodeURIComponent(body);

    if (statusEl) {
      statusEl.textContent = "Дякую! Відкриваю поштовий клієнт… Якщо він не відкрився — напишіть у Direct.";
    }

    window.location.href = mailto;
  });
})();
