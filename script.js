/* =========================================================
   SecureProfile — script.js
   No external libraries. No data is sent anywhere — the
   contact form is fully client-side, by design.
   ========================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------
     Mobile nav toggle
     ----------------------------------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");

  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    // Close the mobile menu after a link is chosen.
    links.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* -----------------------------------------------------
     Skill meters: animate into view once, on scroll
     ----------------------------------------------------- */
  var rows = document.querySelectorAll(".skill-row");
  if (rows.length && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    rows.forEach(function (row) { io.observe(row); });
  } else {
    // No IntersectionObserver support: show bars filled, no animation.
    rows.forEach(function (row) { row.classList.add("in-view"); });
  }

  /* -----------------------------------------------------
     Redacted reveal: make it tap-friendly on touch devices,
     not just hover-only.
     ----------------------------------------------------- */
  document.querySelectorAll(".redacted").forEach(function (el) {
    el.setAttribute("tabindex", "0");
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "Tap to reveal");
    el.addEventListener("click", function () {
      el.classList.toggle("revealed");
    });
  });

  /* -----------------------------------------------------
     Contact form validation
     ----------------------------------------------------- */
  var form = document.getElementById("contact-form");
  if (!form) return;

  var statusBox = document.getElementById("form-status");

  var rules = {
    name: function (v) { return v.trim().length >= 2; },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); },
    message: function (v) { return v.trim().length >= 10; }
  };

  function fieldEl(name) {
    return form.querySelector('[data-field="' + name + '"]');
  }

  function validateField(name) {
    var wrap = fieldEl(name);
    var input = wrap.querySelector("input, textarea");
    var ok = rules[name](input.value);
    wrap.classList.toggle("invalid", !ok);
    return ok;
  }

  ["name", "email", "message"].forEach(function (name) {
    var wrap = fieldEl(name);
    var input = wrap.querySelector("input, textarea");
    input.addEventListener("blur", function () { validateField(name); });
    input.addEventListener("input", function () {
      if (wrap.classList.contains("invalid")) validateField(name);
    });
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var validName = validateField("name");
    var validEmail = validateField("email");
    var validMessage = validateField("message");

    if (!(validName && validEmail && validMessage)) {
      statusBox.classList.remove("show");
      return;
    }

    var name = form.querySelector('[name="name"]').value.trim();
    var email = form.querySelector('[name="email"]').value.trim();
    var message = form.querySelector('[name="message"]').value.trim();

    // SECURITY NOTE — XSS prevention:
    // This data only ever gets written back into the page (the
    // confirmation line below) and into a mailto: link, never into
    // innerHTML/document.write. We use textContent so the browser
    // treats the input as plain text, not as markup — any
    // "<script>" a visitor types stays a harmless string and is
    // never parsed or executed.
    var confirmLine = statusBox.querySelector("#confirm-name");
    if (confirmLine) confirmLine.textContent = name;

    // Hand off to the visitor's own mail client. encodeURIComponent
    // escapes the input for safe use in a URL — another place raw,
    // unescaped user input should never be concatenated directly.
    var subject = encodeURIComponent("Portfolio contact from " + name);
    var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");
    var mailto = "mailto:your.email@example.com?subject=" + subject + "&body=" + body;

    statusBox.classList.add("show");
    form.reset();
    form.querySelectorAll(".field").forEach(function (f) {
      f.classList.remove("invalid");
    });

    window.location.href = mailto;
  });
})();
