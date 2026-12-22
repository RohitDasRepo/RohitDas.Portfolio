(function () {
  "use strict";

  /* ---------- Theme toggle (persisted) ---------- */
  var root = document.documentElement;
  var themeBtn = document.getElementById("themeToggle");
  try {
    var saved = localStorage.getItem("rd-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (e) { /* storage unavailable */ }
  function syncThemeIcon() {
    if (themeBtn) themeBtn.textContent = root.getAttribute("data-theme") === "light" ? "☀️" : "🌙";
  }
  syncThemeIcon();
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("rd-theme", next); } catch (e) {}
      syncThemeIcon();
    });
  }

  /* ---------- Mobile nav ---------- */
  var navToggle = document.getElementById("navToggle");
  var navLinks = document.getElementById("navLinks");
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      var open = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Typing roles ---------- */
  var typed = document.getElementById("typed");
  var roles = [
    "Senior Java Backend Developer",
    "Spring Boot & Microservices Engineer",
    "REST API Developer",
    "Kafka / RabbitMQ Messaging Specialist",
    "Remote Freelance Backend Consultant"
  ];
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (typed && !reduced) {
    var ri = 0, ci = roles[0].length, deleting = true;
    typed.textContent = roles[0];
    (function tick() {
      var word = roles[ri];
      if (deleting) {
        ci--;
        typed.textContent = word.slice(0, ci);
        if (ci === 0) { deleting = false; ri = (ri + 1) % roles.length; setTimeout(tick, 350); return; }
        setTimeout(tick, 32);
      } else {
        word = roles[ri];
        ci++;
        typed.textContent = word.slice(0, ci);
        if (ci === word.length) { deleting = true; setTimeout(tick, 2100); return; }
        setTimeout(tick, 62);
      }
    })();
  }

  /* ---------- Animated counters ---------- */
  function animateCount(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    if (reduced) { el.textContent = String(target); return; }
    var start = null, dur = 1300;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- Scroll reveal + counters ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          entry.target.querySelectorAll(".stat-num").forEach(animateCount);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("visible");
      el.querySelectorAll(".stat-num").forEach(animateCount);
    });
  }

  /* ---------- Skills filter tabs ---------- */
  var tabs = document.querySelectorAll(".tab[data-filter]");
  var skills = document.querySelectorAll("#skillsGrid .skill");
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) { t.classList.remove("active"); t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      var f = tab.getAttribute("data-filter");
      skills.forEach(function (s) {
        s.classList.toggle("hidden", f !== "all" && s.getAttribute("data-cat") !== f);
      });
    });
  });

  /* ---------- Work modal ---------- */
  var backdrop = document.getElementById("modalBackdrop");
  var modalTitle = document.getElementById("modalTitle");
  var modalBody = document.getElementById("modalBody");
  var modalTags = document.getElementById("modalTags");
  var modalClose = document.getElementById("modalClose");
  var lastFocus = null;
  function openModal(card) {
    if (!backdrop) return;
    lastFocus = card;
    modalTitle.textContent = card.getAttribute("data-title") || "";
    modalBody.textContent = card.getAttribute("data-body") || "";
    modalTags.innerHTML = "";
    (card.getAttribute("data-tags") || "").split("·").forEach(function (t) {
      var span = document.createElement("span");
      span.textContent = t.trim();
      modalTags.appendChild(span);
    });
    backdrop.hidden = false;
    if (modalClose) modalClose.focus();
  }
  function closeModal() {
    if (!backdrop) return;
    backdrop.hidden = true;
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  document.querySelectorAll(".work-card").forEach(function (card) {
    card.addEventListener("click", function () { openModal(card); });
    card.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openModal(card); }
    });
  });
  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", function (e) { if (e.target === backdrop) closeModal(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && backdrop && !backdrop.hidden) closeModal();
  });

  /* ---------- Copy email ---------- */
  var copyBtn = document.getElementById("copyEmail");
  var copyStatus = document.getElementById("copyStatus");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var email = "rdsrdsrds8@gmail.com";
      function done() { if (copyStatus) copyStatus.textContent = "Copied ✓"; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {
          if (copyStatus) copyStatus.textContent = email;
        });
      } else if (copyStatus) {
        copyStatus.textContent = email;
      }
      setTimeout(function () { if (copyStatus) copyStatus.textContent = ""; }, 3000);
    });
  }

  /* ---------- Contact form -> mailto ---------- */
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("cfName").value.trim();
      var subject = document.getElementById("cfSubject").value.trim();
      var message = document.getElementById("cfMessage").value.trim();
      var body = message + "\n\n— " + name;
      window.location.href = "mailto:rdsrdsrds8@gmail.com?subject=" +
        encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
