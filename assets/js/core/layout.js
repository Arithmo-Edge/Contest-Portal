/**
 * Arithmo-Edge: Shared Layout Shell (Sticky Navbar, 9-Contest Dropdown, Mobile Drawer, Breadcrumbs & Footer)
 */
(function (global, doc) {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRootPath() {
    if (global.AE_ROUTES && typeof global.AE_ROUTES.getRootPath === "function") {
      return global.AE_ROUTES.getRootPath();
    }
    var meta = doc.querySelector('meta[name="root-path"]');
    var rp = meta ? meta.getAttribute("content") : "./";
    if (!rp) rp = "./";
    if (rp.charAt(rp.length - 1) !== "/") rp += "/";
    return rp;
  }

  function resolveRoute(route) {
    var rp = getRootPath();
    var clean = String(route || "").replace(/^\/+/, "");
    return clean ? rp + clean : rp;
  }

  function normalizeRoute(route) {
    var r = String(route || "").trim();
    if (!r || r === "/" || r === "home" || r === "index.html" || r === "./") return "/";
    r = r.replace(/^\/+/, "").replace(/index\.html$/, "");
    if (!r || r === "home/") return "/";
    if (r.charAt(r.length - 1) !== "/") r += "/";
    return r;
  }

  function ensureFavicon() {
    if (!doc.head) return;
    var favUrl = resolveRoute("assets/img/favicon.ico");
    if (!doc.querySelector('link[rel="icon"]')) {
      var link = doc.createElement("link");
      link.rel = "icon";
      link.type = "image/x-icon";
      link.href = favUrl;
      doc.head.appendChild(link);
    }
    if (!doc.querySelector('link[rel="apple-touch-icon"]')) {
      var apple = doc.createElement("link");
      apple.rel = "apple-touch-icon";
      apple.href = favUrl;
      doc.head.appendChild(apple);
    }
  }

  function getCurrentRoute() {
    var bodyPage = doc.body ? doc.body.getAttribute("data-page") : "";
    if (bodyPage) return normalizeRoute(bodyPage);

    var path = global.location && global.location.pathname ? global.location.pathname : "/";
    path = path.replace(/^\/Contest-Portal/i, "").replace(/index\.html$/i, "");
    return normalizeRoute(path);
  }

  var PLATFORM_NAV_ITEMS = [
    {
      id: "virtual-practice",
      label: "Virtual Practice",
      route: "virtual-practice/",
      desc: "Unrated archive replay & Shadow Bot timer parity",
      icon: "archive"
    },
    {
      id: "hacking",
      label: "Hacking",
      route: "hacking/",
      desc: "Find the Flaw peer rooms, AI verdicts & 12h appeals",
      icon: "hack"
    },
    {
      id: "problem-setting",
      label: "Problem Setting",
      route: "problem-setting/",
      desc: "Portal #10 Arithmo Forge authoring & Total + 1 audits",
      icon: "forge"
    },
    {
      id: "governance",
      label: "Governance",
      route: "governance/",
      desc: "20-ELO ecosystem, QPRT-4 anti-cheat & HQ merit ladder",
      icon: "shield"
    },
    {
      id: "version-control",
      label: "Version Control",
      route: "version-control/",
      desc: "Release waves, contest format shifts & sequential arena unlocks",
      icon: "timeline"
    }
  ];

  function renderNavPlatformIcon(iconKey) {
    var paths = {
      archive:
        '<polygon points="5 3 19 12 5 21 5 3"></polygon><line x1="19" y1="5" x2="19" y2="19"></line>',
      hack:
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M9.5 12l2 2 3.5-4"></path>',
      forge:
        '<polygon points="12 2 19 7 19 17 12 22 5 17 5 7 12 2"></polygon><circle cx="12" cy="12" r="3"></circle>',
      shield:
        '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>',
      timeline:
        '<circle cx="6" cy="6" r="2.5"></circle><circle cx="6" cy="18" r="2.5"></circle><line x1="6" y1="8.5" x2="6" y2="15.5"></line><line x1="11" y1="6" x2="21" y2="6"></line><line x1="11" y1="18" x2="21" y2="18"></line>'
    };
    var body = paths[iconKey] || paths.shield;
    return (
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      body +
      "</svg>"
    );
  }

  function isContestPage(route) {
    return String(route || "").indexOf("contest/") === 0;
  }

  function isPlatformPage(route) {
    var r = String(route || "");
    for (var i = 0; i < PLATFORM_NAV_ITEMS.length; i++) {
      if (PLATFORM_NAV_ITEMS[i].route === r) return true;
    }
    return false;
  }

  function renderNavbar(activeRoute) {
    var data = global.ARITHMO_DATA;
    if (!data) return;

    var mount = doc.getElementById("ae-navbar-mount");
    if (!mount) return;

    var homeActive = activeRoute === "/";
    var contestActive = isContestPage(activeRoute);
    var platformActive = isPlatformPage(activeRoute);

    var contestDropdownItems = data.contests
      .map(function (c) {
        var activeClass = activeRoute === c.route ? " is-active" : "";
        var resolvedHref = resolveRoute(c.route);
        return (
          '<li>' +
          '<a class="ae-dropdown-link' +
          activeClass +
          '" href="' +
          escapeHtml(resolvedHref) +
          '">' +
          '<span class="ae-dropdown-title">' +
          escapeHtml(c.navLabel) +
          "</span>" +
          '<span class="ae-dropdown-cadence">' +
          escapeHtml(c.cadenceShort) +
          "</span>" +
          "</a>" +
          "</li>"
        );
      })
      .join("");

    var platformDropdownItems = PLATFORM_NAV_ITEMS.map(function (p) {
      var activeClass = activeRoute === p.route ? " is-active" : "";
      var resolvedHref = resolveRoute(p.route);
      return (
        '<li>' +
        '<a class="ae-platform-link' +
        activeClass +
        '" href="' +
        escapeHtml(resolvedHref) +
        '"' +
        (activeClass ? ' aria-current="page"' : "") +
        ">" +
        '<span class="ae-platform-icon" aria-hidden="true">' +
        renderNavPlatformIcon(p.icon) +
        "</span>" +
        '<span class="ae-platform-body">' +
        '<span class="ae-platform-title">' +
        escapeHtml(p.label) +
        "</span>" +
        '<span class="ae-platform-desc">' +
        escapeHtml(p.desc) +
        "</span>" +
        "</span>" +
        "</a>" +
        "</li>"
      );
    }).join("");

    var desktopNavItems =
      '<li class="ae-nav-item">' +
      '<a class="ae-nav-link' +
      (homeActive ? " is-active" : "") +
      '" href="' +
      escapeHtml(resolveRoute("")) +
      '"' +
      (homeActive ? ' aria-current="page"' : "") +
      ">Home</a>" +
      "</li>" +
      '<li class="ae-nav-item" data-dropdown="contests" id="ae-contest-nav-item">' +
      '<button type="button" class="ae-nav-trigger' +
      (contestActive ? " is-active" : "") +
      '" id="ae-contest-dropdown-btn" aria-haspopup="true" aria-expanded="false" aria-controls="ae-contest-dropdown">' +
      "<span>Contests</span>" +
      '<span class="ae-caret" aria-hidden="true">▾</span>' +
      "</button>" +
      '<div class="ae-dropdown ae-dropdown--contests" id="ae-contest-dropdown" role="menu" aria-label="Contest Modes">' +
      '<div class="ae-dropdown-header">All 9 Contest Mechanisms</div>' +
      '<ul class="ae-dropdown-list">' +
      contestDropdownItems +
      "</ul>" +
      "</div>" +
      "</li>" +
      '<li class="ae-nav-item" data-dropdown="platform" id="ae-platform-nav-item">' +
      '<button type="button" class="ae-nav-trigger' +
      (platformActive ? " is-active" : "") +
      '" id="ae-platform-dropdown-btn" aria-haspopup="true" aria-expanded="false" aria-controls="ae-platform-dropdown">' +
      "<span>Platform</span>" +
      '<span class="ae-caret" aria-hidden="true">▾</span>' +
      "</button>" +
      '<div class="ae-dropdown ae-dropdown--platform" id="ae-platform-dropdown" role="menu" aria-label="Platform Subsystems">' +
      '<div class="ae-dropdown-header">Arena &amp; Forge Subsystems</div>' +
      '<ul class="ae-dropdown-list">' +
      platformDropdownItems +
      "</ul>" +
      "</div>" +
      "</li>";

    var mobileContestLinks = data.contests
      .map(function (c) {
        var activeClass = activeRoute === c.route ? " is-active" : "";
        var resolvedHref = resolveRoute(c.route);
        return (
          '<li><a class="ae-mobile-sublink' +
          activeClass +
          '" href="' +
          escapeHtml(resolvedHref) +
          '">' +
          "<span>" +
          escapeHtml(c.navLabel) +
          "</span>" +
          '<span class="ae-dropdown-cadence">' +
          escapeHtml(c.cadenceShort) +
          "</span>" +
          "</a></li>"
        );
      })
      .join("");

    var mobilePlatformLinks = PLATFORM_NAV_ITEMS.map(function (p) {
      var activeClass = activeRoute === p.route ? " is-active" : "";
      var resolvedHref = resolveRoute(p.route);
      return (
        '<li><a class="ae-mobile-sublink' +
        activeClass +
        '" href="' +
        escapeHtml(resolvedHref) +
        '">' +
        "<span>" +
        escapeHtml(p.label) +
        "</span>" +
        "</a></li>"
      );
    }).join("");

    var mobileNavHtml =
      "<li>" +
      '<a class="ae-mobile-link' +
      (homeActive ? " is-active" : "") +
      '" href="' +
      escapeHtml(resolveRoute("")) +
      '">Home</a>' +
      "</li>" +
      "<li>" +
      '<button type="button" class="ae-mobile-accordion-trigger' +
      (contestActive ? " is-active is-expanded" : "") +
      '" id="ae-mobile-contest-btn" aria-expanded="' +
      (contestActive ? "true" : "false") +
      '" aria-controls="ae-mobile-contest-list">' +
      "<span>Contests (01–09)</span>" +
      '<span class="ae-mobile-caret" aria-hidden="true">▾</span>' +
      "</button>" +
      '<ul class="ae-mobile-sublist' +
      (contestActive ? " is-open" : "") +
      '" id="ae-mobile-contest-list">' +
      mobileContestLinks +
      "</ul>" +
      "</li>" +
      "<li>" +
      '<button type="button" class="ae-mobile-accordion-trigger' +
      (platformActive ? " is-active is-expanded" : "") +
      '" id="ae-mobile-platform-btn" aria-expanded="' +
      (platformActive ? "true" : "false") +
      '" aria-controls="ae-mobile-platform-list">' +
      "<span>Platform</span>" +
      '<span class="ae-mobile-caret" aria-hidden="true">▾</span>' +
      "</button>" +
      '<ul class="ae-mobile-sublist' +
      (platformActive ? " is-open" : "") +
      '" id="ae-mobile-platform-list">' +
      mobilePlatformLinks +
      "</ul>" +
      "</li>";

    var isMac =
      global.navigator &&
      typeof global.navigator.platform === "string" &&
      /Mac|iPhone|iPad|iPod/i.test(global.navigator.platform);
    var kbdText = isMac ? "⌘K" : "Ctrl+K";

    mount.innerHTML =
      '<header id="site-header" class="ae-navbar">' +
      '<div class="ae-container ae-navbar-inner">' +
      '<a class="ae-brand" href="' +
      escapeHtml(resolveRoute("")) +
      '" aria-label="Arithmo-Edge Arena and Forge Home">' +
      '<span class="ae-brand-mark" aria-hidden="true">' +
      '<svg class="ae-brand-icon" viewBox="0 0 32 32" width="28" height="28" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="32" height="32" rx="16" fill="#080d1c"/>' +
      '<polygon points="16,4 26,10 26,22 16,28 6,22 6,10" stroke="#00ff88" stroke-width="1.8" fill="rgba(0,255,136,0.12)"/>' +
      '<polygon points="16,9 21.5,20 10.5,20" stroke="#22d3ee" stroke-width="1.5" fill="none"/>' +
      '<circle cx="16" cy="16" r="2.2" fill="#00ff88"/>' +
      "</svg>" +
      "</span>" +
      "<span>ARITHMO-EDGE</span>" +
      "</a>" +
      '<nav aria-label="Primary Navigation">' +
      '<ul class="ae-nav">' +
      desktopNavItems +
      "</ul>" +
      "</nav>" +
      '<div class="ae-navbar-actions">' +
      '<button type="button" class="ae-cmdk-trigger" id="ae-cmdk-trigger" aria-label="Search Rules (Ctrl+K)">' +
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
      '<span class="ae-cmdk-trigger-label">Search Rules</span>' +
      '<kbd class="ae-kbd ae-cmdk-trigger-kbd">' +
      kbdText +
      "</kbd>" +
      "</button>" +
      '<button type="button" class="ae-mobile-toggle" id="ae-mobile-menu-btn" aria-label="Toggle navigation menu" aria-expanded="false" aria-controls="ae-mobile-drawer">' +
      '<span class="ae-toggle-icon ae-toggle-icon--menu" aria-hidden="true">☰</span>' +
      '<span class="ae-toggle-icon ae-toggle-icon--close" aria-hidden="true">✕</span>' +
      "</button>" +
      "</div>" +
      "</div>" +
      "</header>" +
      '<div class="ae-mobile-drawer" id="ae-mobile-drawer" aria-hidden="true">' +
      '<ul class="ae-mobile-nav-list">' +
      mobileNavHtml +
      "</ul>" +
      "</div>";

    bindNavbarInteractions();
  }

  function bindNavbarInteractions() {
    var dropdownItems = doc.querySelectorAll(".ae-nav-item[data-dropdown]");
    var mobileBtn = doc.getElementById("ae-mobile-menu-btn");
    var mobileDrawer = doc.getElementById("ae-mobile-drawer");
    var mobileContestBtn = doc.getElementById("ae-mobile-contest-btn");
    var mobileContestList = doc.getElementById("ae-mobile-contest-list");
    var mobilePlatformBtn = doc.getElementById("ae-mobile-platform-btn");
    var mobilePlatformList = doc.getElementById("ae-mobile-platform-list");
    var hoverTimer = null;

    function supportsHoverPointer() {
      return Boolean(global.matchMedia && global.matchMedia("(hover: hover) and (pointer: fine)").matches);
    }

    function closeAllDropdowns(exceptItem) {
      for (var i = 0; i < dropdownItems.length; i++) {
        var item = dropdownItems[i];
        if (exceptItem && item === exceptItem) continue;
        item.classList.remove("is-open");
        var btn = item.querySelector(".ae-nav-trigger");
        if (btn) btn.setAttribute("aria-expanded", "false");
      }
    }

    function setDropdown(item, open) {
      if (!item) return;
      var trigger = item.querySelector(".ae-nav-trigger");
      if (open) {
        closeAllDropdowns(item);
      }
      item.classList.toggle("is-open", open);
      if (trigger) trigger.setAttribute("aria-expanded", open ? "true" : "false");
    }

    function setMobileDrawer(open) {
      if (!mobileDrawer || !mobileBtn) return;
      mobileDrawer.classList.toggle("is-open", open);
      mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
      mobileBtn.classList.toggle("is-open", open);
      mobileBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (doc.body) {
        doc.body.classList.toggle("ae-drawer-open", open);
      }
    }

    function bindMobileAccordion(btn, list) {
      if (!btn || !list) return;
      btn.addEventListener("click", function () {
        var expanded = btn.getAttribute("aria-expanded") === "true";
        btn.classList.toggle("is-expanded", !expanded);
        btn.setAttribute("aria-expanded", !expanded ? "true" : "false");
        list.classList.toggle("is-open", !expanded);
      });
    }

    for (var d = 0; d < dropdownItems.length; d++) {
      (function (item) {
        var trigger = item.querySelector(".ae-nav-trigger");
        if (!trigger) return;

        item.addEventListener("mouseenter", function () {
          if (!supportsHoverPointer()) return;
          clearTimeout(hoverTimer);
          setDropdown(item, true);
        });

        item.addEventListener("mouseleave", function () {
          if (!supportsHoverPointer()) return;
          clearTimeout(hoverTimer);
          hoverTimer = setTimeout(function () {
            setDropdown(item, false);
          }, 120);
        });

        trigger.addEventListener("click", function (e) {
          e.stopPropagation();
          clearTimeout(hoverTimer);
          var isOpen = item.classList.contains("is-open");
          setDropdown(item, !isOpen);
        });
      })(dropdownItems[d]);
    }

    doc.addEventListener("click", function (e) {
      for (var i = 0; i < dropdownItems.length; i++) {
        if (dropdownItems[i].contains(e.target)) return;
      }
      closeAllDropdowns();
    });

    bindMobileAccordion(mobileContestBtn, mobileContestList);
    bindMobileAccordion(mobilePlatformBtn, mobilePlatformList);

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener("click", function () {
        var open = !mobileDrawer.classList.contains("is-open");
        setMobileDrawer(open);
      });

      var drawerLinks = mobileDrawer.querySelectorAll("a");
      for (var i = 0; i < drawerLinks.length; i++) {
        drawerLinks[i].addEventListener("click", function () {
          setMobileDrawer(false);
        });
      }
    }

    doc.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeAllDropdowns();
        if (mobileDrawer && mobileDrawer.classList.contains("is-open")) {
          setMobileDrawer(false);
          if (mobileBtn) mobileBtn.focus();
        }
      }
    });

    global.addEventListener("resize", function () {
      if (global.innerWidth > 1024 && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
        setMobileDrawer(false);
      }
    });
  }

  function renderBreadcrumb(activeRoute) {
    var mount = doc.getElementById("ae-breadcrumb-mount");
    var data = global.ARITHMO_DATA;
    if (!mount || !data) return;

    if (activeRoute === "/") {
      mount.innerHTML = "";
      return;
    }

    var trail = [{ label: "Home", href: resolveRoute("") }];
    var contestMatch = data.contests.filter(function (c) {
      return c.route === activeRoute;
    })[0];

    if (contestMatch) {
      trail.push({ label: "Contests", href: resolveRoute("#contest-directory") });
      trail.push({ label: contestMatch.navLabel, href: null });
    } else {
      var platformMatch = PLATFORM_NAV_ITEMS.filter(function (p) {
        return p.route === activeRoute;
      })[0];
      if (platformMatch) {
        trail.push({ label: "Platform", href: resolveRoute("#rulebook-pillars") });
        trail.push({ label: platformMatch.label, href: null });
      } else {
        var navMatch = data.navigation.filter(function (n) {
          return n.route === activeRoute;
        })[0];
        trail.push({
          label: navMatch ? navMatch.label : doc.title,
          href: null
        });
      }
    }

    var itemsHtml = trail
      .map(function (step, idx) {
        var sep = idx > 0 ? '<li aria-hidden="true">/</li>' : "";
        if (step.href) {
          return sep + '<li><a href="' + escapeHtml(step.href) + '">' + escapeHtml(step.label) + "</a></li>";
        }
        return sep + '<li class="ae-breadcrumb-current" aria-current="page">' + escapeHtml(step.label) + "</li>";
      })
      .join("");

    mount.innerHTML =
      '<nav class="ae-breadcrumb-bar" aria-label="Breadcrumb">' +
      '<div class="ae-container">' +
      '<ol class="ae-breadcrumb-list">' +
      itemsHtml +
      "</ol>" +
      "</div>" +
      "</nav>";
  }

  function renderFooter() {
    var mount = doc.getElementById("ae-footer-mount");
    var data = global.ARITHMO_DATA;
    if (!mount || !data) return;

    var col1Contests = data.contests
      .slice(0, 5)
      .map(function (c) {
        return '<li><a class="ae-footer-link" href="' + escapeHtml(c.href) + '">' + escapeHtml(c.navLabel) + "</a></li>";
      })
      .join("");

    var col2Contests = data.contests
      .slice(5)
      .map(function (c) {
        return '<li><a class="ae-footer-link" href="' + escapeHtml(c.href) + '">' + escapeHtml(c.navLabel) + "</a></li>";
      })
      .join("");

    var pillarLinks = data.rulebookPillars
      .map(function (p) {
        return '<li><a class="ae-footer-link" href="' + escapeHtml(p.href) + '">' + escapeHtml(p.title) + "</a></li>";
      })
      .join("");

    var foundersText = data.meta.founders
      .map(function (f) {
        return f.name + " (" + f.handle + ")";
      })
      .join(" & ");

    mount.innerHTML =
      '<footer class="ae-footer">' +
      '<div class="ae-container">' +
      '<div class="ae-footer-grid">' +
      "<div>" +
      '<a class="ae-footer-brand" href="' +
      escapeHtml(resolveRoute("")) +
      '">' +
      '<span class="ae-brand-mark" aria-hidden="true">' +
      '<svg class="ae-brand-icon" viewBox="0 0 32 32" width="30" height="30" fill="none" xmlns="http://www.w3.org/2000/svg">' +
      '<rect width="32" height="32" rx="16" fill="#080d1c"/>' +
      '<polygon points="16,4 26,10 26,22 16,28 6,22 6,10" stroke="#00ff88" stroke-width="1.8" fill="rgba(0,255,136,0.12)"/>' +
      '<polygon points="16,9 21.5,20 10.5,20" stroke="#22d3ee" stroke-width="1.5" fill="none"/>' +
      '<circle cx="16" cy="16" r="2.2" fill="#00ff88"/>' +
      "</svg>" +
      "</span>" +
      "<span>ARITHMO-EDGE · ARENA &amp; FORGE</span>" +
      "</a>" +
      '<p class="ae-prose" style="max-width: 38ch; font-size: 0.875rem;">' +
      escapeHtml(data.meta.siteTitle) +
      ". Powered by " +
      escapeHtml(data.meta.poweredBy) +
      ".</p>" +
      '<div class="ae-meta-line" style="margin-top: 14px;">' +
      "<span>Co-founded by " +
      escapeHtml(foundersText) +
      "</span>" +
      "</div>" +
      "</div>" +
      "<div>" +
      '<h2 class="ae-footer-col-title">Contests 01–05</h2>' +
      '<ul class="ae-footer-list">' +
      col1Contests +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<h2 class="ae-footer-col-title">Contests 06–09</h2>' +
      '<ul class="ae-footer-list">' +
      col2Contests +
      "</ul>" +
      "</div>" +
      "<div>" +
      '<h2 class="ae-footer-col-title">Arena &amp; Forge Rules</h2>' +
      '<ul class="ae-footer-list">' +
      '<li><a class="ae-footer-link" href="' +
      escapeHtml(resolveRoute("")) +
      '">Home Rulebook Overview</a></li>' +
      pillarLinks +
      '<li><a class="ae-footer-link" href="' +
      escapeHtml(data.meta.repositoryUrl) +
      '" target="_blank" rel="noopener noreferrer">GitHub Source Repository</a></li>' +
      "</ul>" +
      "</div>" +
      "</div>" +
      '<div class="ae-footer-bottom">' +
      "<span>Arithmo-Edge · Powered by Olympiad Edge</span>" +
      '<span>9 Contest Formats · 20-ELO Ecosystem · <a class="ae-inline-link" href="' +
      escapeHtml(data.meta.repositoryUrl) +
      '" target="_blank" rel="noopener noreferrer">Arithmo-Edge/Contest-Portal</a></span>' +
      "</div>" +
      "</div>" +
      "</footer>";
  }

  var toastTimer = null;

  function showToast(message) {
    var toast = doc.getElementById("ae-toast");
    if (!toast) {
      toast = doc.createElement("div");
      toast.id = "ae-toast";
      toast.className = "ae-toast";
      toast.setAttribute("role", "status");
      toast.setAttribute("aria-live", "polite");
      doc.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove("is-visible");
    }, 2100);
  }

  function copyTextToClipboard(text) {
    if (global.navigator && global.navigator.clipboard && global.navigator.clipboard.writeText) {
      global.navigator.clipboard.writeText(text).catch(function () {});
      return;
    }
    var ta = doc.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    doc.body.appendChild(ta);
    ta.select();
    try {
      doc.execCommand("copy");
    } catch (e) {}
    doc.body.removeChild(ta);
  }

  function enhanceSectionAnchors() {
    var mainEl = doc.querySelector("main");
    if (!mainEl) return;

    var headings = mainEl.querySelectorAll("section[id] .ae-section-header h2.ae-h2");
    for (var i = 0; i < headings.length; i++) {
      var h2 = headings[i];
      if (h2.getAttribute("data-anchor-bound") === "true") continue;
      var sec = h2.closest("section[id]");
      if (!sec || !sec.id) continue;

      h2.setAttribute("data-anchor-bound", "true");
      h2.classList.add("ae-h2--anchorable");

      var labelText = (h2.textContent || sec.id).trim();
      var textSpan = doc.createElement("span");
      textSpan.className = "ae-h2-text";
      while (h2.firstChild) {
        textSpan.appendChild(h2.firstChild);
      }
      h2.appendChild(textSpan);

      var anchorBtn = doc.createElement("button");
      anchorBtn.type = "button";
      anchorBtn.className = "ae-anchor-btn";
      anchorBtn.setAttribute("aria-label", "Copy link to " + labelText);
      anchorBtn.setAttribute("title", "Copy section link");
      anchorBtn.textContent = "#";
      (function (sectionId) {
        anchorBtn.addEventListener("click", function (e) {
          e.preventDefault();
          var base = global.location.href.split("#")[0];
          var url = base + "#" + sectionId;
          copyTextToClipboard(url);
          if (global.history && global.history.replaceState) {
            global.history.replaceState(null, "", "#" + sectionId);
          }
          showToast("Link Copied");
        });
      })(sec.id);
      h2.appendChild(anchorBtn);
    }
  }

  function initScrollUtilities() {
    if (!doc.getElementById("ae-reading-progress-wrap")) {
      var progWrap = doc.createElement("div");
      progWrap.id = "ae-reading-progress-wrap";
      progWrap.className = "ae-reading-progress";
      progWrap.setAttribute("aria-hidden", "true");
      progWrap.innerHTML = '<div class="ae-reading-progress-bar" id="ae-reading-progress-bar"></div>';
      doc.body.insertBefore(progWrap, doc.body.firstChild);
    }

    if (!doc.getElementById("ae-back-to-top")) {
      var orb = doc.createElement("button");
      orb.type = "button";
      orb.id = "ae-back-to-top";
      orb.className = "ae-back-to-top";
      orb.setAttribute("aria-label", "Back to top");
      orb.setAttribute("title", "Back to top");
      orb.innerHTML =
        '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>';
      orb.addEventListener("click", function () {
        var reduced =
          global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
        global.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      });
      doc.body.appendChild(orb);
    }

    var ticking = false;
    function syncScrollState() {
      ticking = false;
      var scrollTop = global.pageYOffset || doc.documentElement.scrollTop || 0;
      var docHeight = doc.documentElement.scrollHeight - doc.documentElement.clientHeight;
      var progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

      var bar = doc.getElementById("ae-reading-progress-bar");
      if (bar) {
        bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
      }

      var topBtn = doc.getElementById("ae-back-to-top");
      if (topBtn) {
        topBtn.classList.toggle("is-visible", scrollTop > 400);
      }
    }

    function requestSync() {
      if (!ticking) {
        ticking = true;
        global.requestAnimationFrame(syncScrollState);
      }
    }

    global.addEventListener("scroll", requestSync, { passive: true });
    global.addEventListener("resize", requestSync, { passive: true });
    syncScrollState();
  }

  function enhanceResponsiveTables() {
    var mainEl = doc.querySelector("main");
    if (!mainEl) return;

    var tables = mainEl.querySelectorAll("table");
    for (var t = 0; t < tables.length; t++) {
      var table = tables[t];
      var ths = table.querySelectorAll("thead th");
      if (!ths || ths.length === 0) continue;

      var headers = [];
      for (var h = 0; h < ths.length; h++) {
        headers.push((ths[h].textContent || "").replace(/\s+/g, " ").trim());
      }

      var rows = table.querySelectorAll("tbody tr");
      for (var r = 0; r < rows.length; r++) {
        var cells = rows[r].querySelectorAll("td");
        for (var c = 0; c < cells.length; c++) {
          if (headers[c] && cells[c].getAttribute("data-label") !== headers[c]) {
            cells[c].setAttribute("data-label", headers[c]);
          }
          if (c === 0) {
            cells[c].classList.add("ae-td-primary");
          }
        }
      }
    }
  }

  var revealObserver = null;

  function markRevealed(el) {
    if (!el || el.classList.contains("is-revealed")) return;
    el.classList.add("is-revealed");
    if (el.style && el.style.transitionDelay) {
      global.setTimeout(function () {
        if (el.style) el.style.transitionDelay = "";
      }, 650);
    }
  }

  function ensureRevealObserver() {
    if (revealObserver || typeof global.IntersectionObserver !== "function") {
      return revealObserver;
    }
    var reduced =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return null;

    revealObserver = new global.IntersectionObserver(
      function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            markRevealed(entries[i].target);
            revealObserver.unobserve(entries[i].target);
          }
        }
      },
      { threshold: 0.04, rootMargin: "0px 0px -16px 0px" }
    );
    return revealObserver;
  }

  function enhanceScrollReveal() {
    var mainEl = doc.querySelector("main");
    if (!mainEl) return;

    var targets = mainEl.querySelectorAll(
      ".ae-hero-visual, .ae-hero-specs-panel, .ae-kpi-strip, .ae-elo-card, .ae-contest-card, .ae-pillar-card, .ae-finder-result-card, .ae-panel, .ae-table-block, .ae-svg-chart-wrap, .ae-timeline-item, .ae-faq-item"
    );
    var reduced =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var obs = ensureRevealObserver();
    var vh = global.innerHeight || 800;

    for (var i = 0; i < targets.length; i++) {
      var el = targets[i];
      if (el.getAttribute("data-reveal-init") === "true") continue;
      el.setAttribute("data-reveal-init", "true");

      var isScale =
        el.classList.contains("ae-hero-visual") ||
        el.classList.contains("ae-kpi-strip") ||
        el.classList.contains("ae-hero-specs-panel") ||
        el.classList.contains("ae-svg-chart-wrap");

      if (isScale) {
        el.classList.add("ae-reveal--scale-in");
      }

      var insideLiveRegion = Boolean(
        el.closest &&
          (el.closest('[aria-live="polite"]') ||
            el.closest(".ae-finder-results") ||
            el.closest("#ae-calc-results") ||
            el.closest("#ae-exp-results") ||
            el.closest("#ae-sm-results"))
      );

      if (reduced || !obs || insideLiveRegion) {
        el.classList.add("ae-reveal", "is-revealed");
        continue;
      }

      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.96) {
        el.classList.add("ae-reveal");
        el.style.transitionDelay = Math.min(i % 4, 3) * 45 + "ms";
        (function (node) {
          global.requestAnimationFrame(function () {
            markRevealed(node);
          });
        })(el);
      } else {
        var siblingIndex = 0;
        if (el.parentNode && el.parentNode.children) {
          siblingIndex = Array.prototype.indexOf.call(el.parentNode.children, el);
          if (siblingIndex < 0) siblingIndex = i;
        }
        el.classList.add("ae-reveal");
        el.style.transitionDelay = Math.min(siblingIndex % 6, 5) * 65 + "ms";
        obs.observe(el);
      }
    }
  }

  function revealVisibleSafetySweep() {
    var mainEl = doc.querySelector("main");
    if (!mainEl) return;
    var hidden = mainEl.querySelectorAll(".ae-reveal:not(.is-revealed)");
    var vh = global.innerHeight || 800;
    for (var i = 0; i < hidden.length; i++) {
      var rect = hidden[i].getBoundingClientRect();
      if (rect.top < vh * 1.05 && rect.bottom > -40) {
        markRevealed(hidden[i]);
        if (revealObserver) revealObserver.unobserve(hidden[i]);
      }
    }
  }

  var spotlightBound = false;
  function initCursorSpotlight() {
    if (spotlightBound) return;
    spotlightBound = true;

    var supportsHover =
      global.matchMedia && global.matchMedia("(hover: hover) and (pointer: fine)").matches;
    var reduced =
      global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!supportsHover || reduced) return;

    var selector = ".ae-panel, .ae-elo-card, .ae-contest-card, .ae-pillar-card, .ae-finder-result-card";
    doc.addEventListener(
      "pointermove",
      function (e) {
        var card = e.target && e.target.closest ? e.target.closest(selector) : null;
        if (!card) return;
        var rect = card.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        card.style.setProperty("--mx", x.toFixed(1) + "px");
        card.style.setProperty("--my", y.toFixed(1) + "px");
      },
      { passive: true }
    );
  }

  function classifyMetricTone(text, el) {
    var t = String(text || "").trim();
    if (!t) return null;

    if (
      /warning|penalt|overtime|strike|deduct|lock|grace|expiry|cooldown|-\d+|\+\d+s\b|max cap|60s/i.test(t)
    ) {
      return "amber";
    }
    if (
      /100%\s*free|free|solved|unlimited|clean|passed|eligible|unlocked|certified|\+\d+(?:\.\d+)?\s*(?:pts|points|bonus|elo|credits)|all\s+clashes\s+included/i.test(
        t
      )
    ) {
      return "emerald";
    }
    if (
      /\bai\b|gemini|sympy|expert|tier\s*0?[1-5]|sovereign|arbiter|vanguard|apex|archon|overlord|sentinel|academy|championship|world\s*cup|0\.075|rms|weighted|non-monotonic|provisional|0[–-]7|bot/i.test(
        t
      ) ||
      (el && el.classList && el.classList.contains("ae-accent-violet"))
    ) {
      return "violet";
    }
    if (el && el.classList && el.classList.contains("ae-accent-amber")) {
      return "amber";
    }
    return "cyan";
  }

  function enhanceMetricPills() {
    var mainEl = doc.querySelector("main");
    if (!mainEl) return;

    var cells = mainEl.querySelectorAll("table td.mono");
    for (var i = 0; i < cells.length; i++) {
      var td = cells[i];
      if (td.getAttribute("data-metric-pill") === "true") continue;
      if (td.children.length > 0) continue;
      var txt = (td.textContent || "").trim();
      if (!txt || txt.length > 52) continue;

      td.setAttribute("data-metric-pill", "true");
      var tone = classifyMetricTone(txt, td);
      if (!tone) continue;

      var pill = doc.createElement("span");
      pill.className = "ae-metric-pill ae-metric-pill--" + tone;
      pill.textContent = txt;
      td.textContent = "";
      td.appendChild(pill);
    }

    var bpVals = mainEl.querySelectorAll(".ae-blueprint-val");
    for (var j = 0; j < bpVals.length; j++) {
      var valEl = bpVals[j];
      if (valEl.getAttribute("data-metric-pill") === "true") continue;
      var valTxt = (valEl.textContent || "").trim();
      if (!valTxt || valTxt.length > 48) continue;

      valEl.setAttribute("data-metric-pill", "true");
      var bpTone = classifyMetricTone(valTxt, valEl);
      if (bpTone) {
        valEl.classList.add("ae-metric-pill", "ae-metric-pill--compact", "ae-metric-pill--" + bpTone);
      }
    }
  }

  function observeMainDomEnhancements() {
    var mainEl = doc.querySelector("main");
    if (!mainEl) return;

    function runAll() {
      enhanceSectionAnchors();
      enhanceResponsiveTables();
      enhanceMetricPills();
      enhanceScrollReveal();
    }

    runAll();
    if (typeof global.MutationObserver === "function") {
      var scheduled = false;
      var obs = new global.MutationObserver(function () {
        if (scheduled) return;
        scheduled = true;
        global.requestAnimationFrame(function () {
          scheduled = false;
          runAll();
        });
      });
      obs.observe(mainEl, { childList: true, subtree: true });
    }
  }

  function bindImageFallbackHandler() {
    doc.addEventListener(
      "error",
      function (e) {
        var target = e && e.target;
        if (target && target.tagName === "IMG" && (target.classList.contains("ae-card-banner-img") || target.classList.contains("ae-hero-visual-img"))) {
          target.style.display = "none";
        }
      },
      true
    );
  }

  var faqAccordionBound = false;
  function bindFaqAccordionDelegation() {
    if (faqAccordionBound) return;
    faqAccordionBound = true;

    doc.addEventListener("click", function (e) {
      var trigger = e && e.target && e.target.closest ? e.target.closest(".ae-faq-trigger") : null;
      if (!trigger) return;
      var item = trigger.closest(".ae-faq-item");
      if (!item) return;
      var willOpen = !item.classList.contains("is-open");
      if (willOpen) {
        var list = item.closest(".ae-faq-list") || doc;
        var openSiblings = list.querySelectorAll(".ae-faq-item.is-open");
        for (var i = 0; i < openSiblings.length; i++) {
          var sib = openSiblings[i];
          if (sib === item) continue;
          sib.classList.remove("is-open");
          var sibTrigger = sib.querySelector(".ae-faq-trigger");
          if (sibTrigger) sibTrigger.setAttribute("aria-expanded", "false");
        }
      }
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
    });
  }

  function initLayout() {
    ensureFavicon();
    bindImageFallbackHandler();
    bindFaqAccordionDelegation();
    var activeRoute = getCurrentRoute();
    renderNavbar(activeRoute);
    renderBreadcrumb(activeRoute);
    renderFooter();
    initScrollUtilities();
    initCursorSpotlight();
    observeMainDomEnhancements();
    global.addEventListener("scroll", revealVisibleSafetySweep, { passive: true });
    global.setTimeout(revealVisibleSafetySweep, 900);
  }

  global.AE_LAYOUT = {
    init: initLayout,
    escapeHtml: escapeHtml,
    enhanceAnchors: enhanceSectionAnchors,
    enhanceResponsiveTables: enhanceResponsiveTables,
    showToast: showToast,
    resolveRoute: resolveRoute
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", initLayout);
  } else {
    initLayout();
  }
})(window, document);
