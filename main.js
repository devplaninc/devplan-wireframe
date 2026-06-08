/* Devplan wireframe — shared chrome + interactions.
   Injects the global nav and footer (so every page stays in sync), then wires
   dropdowns, the mobile menu, scroll-reveal animations, and motion triggers. */
(function () {
  "use strict";

  /* ---------- Shared markup ---------- */
  var NAV_HTML =
    '<header class="nav"><div class="nav__inner">' +
      '<a class="nav__logo" href="index.html"><span class="mark"></span>Devplan</a>' +
      '<button class="nav__toggle" aria-label="Toggle menu">&#9776;</button>' +
      '<nav class="nav__links">' +
        '<div class="nav__item nav__item--dropdown" data-group="product">' +
          '<button class="nav__link">Product <span class="caret">&#9662;</span></button>' +
          '<div class="dropdown">' +
            row("product-daily-pulse.html", "Daily Pulse", "Personalized daily updates, risks and focus areas from your projects, customers, and team conversations.") +
            row("product-auto-project-status.html", "Automated Status", "Track every project's status, risks, requirements and progress with zero effort.") +
            row("product-ask-devplan.html", "Ask Devplan", "Ask anything about your projects and product. Available via Slack, MCP and Devplan Chat.") +
            row("product-change-history.html", "Change History", "A filterable timeline of all code changes and feature updates.") +
            row("product-weaver.html", "Weaver", "The knowledge graph powering it all.") +
          '</div>' +
        '</div>' +
        '<div class="nav__item nav__item--dropdown" data-group="use-cases">' +
          '<button class="nav__link">Use Cases <span class="caret">&#9662;</span></button>' +
          '<div class="dropdown">' +
            row("use-case-product-managers.html", "Product Managers", "Know what shipped, what slipped, and why — without chasing.") +
            row("use-case-engineering-managers.html", "Engineering Managers", "Real-time visibility into every project, team, and blocker.") +
            row("use-case-senior-leaders.html", "Senior Leaders", "Automated plan vs. actual monitoring and org-wide project health.") +
          '</div>' +
        '</div>' +
        '<div class="nav__item nav__item--dropdown" data-group="resources">' +
          '<button class="nav__link">Resources <span class="caret">&#9662;</span></button>' +
          '<div class="dropdown">' +
            row("coming-soon.html", "Blog", "Product thinking, engineering culture.") +
            row("coming-soon.html", "Customer Stories", "How teams use Devplan.") +
            row("coming-soon.html", "Documentation", "Setup, integrations, and MCP.") +
            row("coming-soon.html", "Changelog", "What's shipped, what's coming.") +
          '</div>' +
        '</div>' +
        '<div class="nav__item"><a class="nav__link" href="coming-soon.html">Pricing</a></div>' +
      '</nav>' +
      '<span class="nav__spacer"></span>' +
      '<a class="btn" href="coming-soon.html">Book a demo</a>' +
    '</div></header>';

  function row(href, title, desc) {
    return '<a class="dropdown__row" href="' + href + '"><span class="dropdown__icon"></span>' +
      '<span><span class="dropdown__title">' + title + '</span>' +
      '<span class="dropdown__desc">' + desc + '</span></span></a>';
  }

  function fcol(title, items) {
    var lis = items.map(function (i) { return '<li><a href="' + i[1] + '">' + i[0] + '</a></li>'; }).join("");
    return '<div><h4>' + title + '</h4><ul>' + lis + '</ul></div>';
  }

  var FOOTER_HTML =
    '<footer class="footer"><div class="container"><div class="footer__grid">' +
      '<div class="footer__brand"><a class="nav__logo" href="index.html"><span class="mark"></span>Devplan</a>' +
        '<p>Connected Product Intelligence</p></div>' +
      fcol("Product", [["Daily Pulse","product-daily-pulse.html"],["Automated Project Status","product-auto-project-status.html"],["Ask Devplan","product-ask-devplan.html"],["Change History","product-change-history.html"],["Weaver","product-weaver.html"]]) +
      fcol("Use Cases", [["Product Managers","use-case-product-managers.html"],["Engineering Managers","use-case-engineering-managers.html"],["Senior Leaders","use-case-senior-leaders.html"]]) +
      fcol("Resources", [["Blog","coming-soon.html"],["Customer Stories","coming-soon.html"],["Documentation","coming-soon.html"],["Changelog","coming-soon.html"],["Pricing","coming-soon.html"]]) +
    '</div><div class="footer__bottom"><span>&copy; 2026 Devplan &middot; Wireframe</span><span>Launching June 2026</span></div></div></footer>';

  /* ---------- Inject chrome ---------- */
  var navMount = document.getElementById("site-nav");
  var footMount = document.getElementById("site-footer");
  if (navMount) navMount.innerHTML = NAV_HTML;
  if (footMount) footMount.innerHTML = FOOTER_HTML;

  /* Highlight the active section group, if the page declares one */
  var group = document.body.getAttribute("data-nav");
  if (group) {
    var active = document.querySelector('.nav__item[data-group="' + group + '"] .nav__link');
    if (active) active.style.color = "var(--text)";
  }

  /* ---------- Nav dropdowns ---------- */
  var items = document.querySelectorAll(".nav__item--dropdown");
  items.forEach(function (item) {
    var link = item.querySelector(".nav__link");
    if (!link) return;
    link.addEventListener("click", function (e) {
      e.preventDefault();
      var wasOpen = item.classList.contains("open");
      items.forEach(function (i) { i.classList.remove("open"); });
      if (!wasOpen) item.classList.add("open");
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav__item--dropdown")) {
      items.forEach(function (i) { i.classList.remove("open"); });
    }
  });

  /* ---------- Mobile menu toggle ---------- */
  var toggle = document.querySelector(".nav__toggle");
  var links = document.querySelector(".nav__links");
  if (toggle && links) {
    toggle.addEventListener("click", function () { links.classList.toggle("open"); });
  }

  /* ---------- Scroll reveal + motion triggers ---------- */
  var reveals = document.querySelectorAll(".reveal, .reveal-stagger");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in-view"); io.unobserve(en.target); }
      });
    }, { threshold: 0.18 });
    reveals.forEach(function (el) { io.observe(el); });

    var runners = document.querySelectorAll(".assemble, .weaver-diagram");
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("run"); io2.unobserve(en.target); }
      });
    }, { threshold: 0.3 });
    runners.forEach(function (el) { io2.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in-view"); });
    document.querySelectorAll(".assemble, .weaver-diagram").forEach(function (el) { el.classList.add("run"); });
  }
})();
