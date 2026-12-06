/**
 * Arithmo-Edge: Global Ctrl+K / Cmd+K Rulebook Command Palette
 * Pure vanilla JS, instant fuzzy filtering, full keyboard navigation
 */
(function (global, doc) {
  "use strict";

  var isOpen = false;
  var activeIdx = 0;
  var filteredItems = [];
  var lastFocusedEl = null;

  var SEARCH_INDEX = [
    // Pages (All 15 Rulebook Routes)
    {
      type: "Page",
      title: "Home — Weekly Rotational Schedule & 9-Format Directory",
      subtitle: "Overview of Mon–Sun cadence, Interactive Contest Finder & 20-ELO ecosystem",
      keywords: "home schedule matrix directory finder 20-elo index",
      href: "/",
      accent: "cyan"
    },
    {
      type: "Page",
      title: "01. General Mode — Velocity & Sequential Arena",
      subtitle: "100% Free Mon–Fri sequential numeric arena, 4 segments & conditional overtime",
      keywords: "general mode initiate contender advanced finalist sequential numeric",
      href: "contest/general/",
      accent: "cyan"
    },
    {
      type: "Page",
      title: "02. Expert Mode — Proof Writing & Room Hacking",
      subtitle: "4 proof segments, 0–7 IMO rubric, Attempt Decay, Checkpoint Contracts & 12h cycle",
      keywords: "expert mode proofgrader sympy latex ink watermark decay checkpoint",
      href: "contest/expert/",
      accent: "violet"
    },
    {
      type: "Page",
      title: "03. Sunday Mega Contest — Infinite Gauntlet & +25% K-Boost",
      subtitle: "60m Infinite Gauntlet AI stream, 4-stage Total + 1 audit & 1500+ Merit Gate",
      keywords: "sunday mega infinite gauntlet k-boost composite elo total+1",
      href: "contest/sunday-mega/",
      accent: "amber"
    },
    {
      type: "Page",
      title: "04. Ranked Arena Duel — 1v1–10P Matchmaking",
      subtitle: "60s stealth ELO mirror fallback, unseen problem stream & Free–Singularity tiers",
      keywords: "ranked arena duel 1v1 60s mirror fallback matchmaking payg",
      href: "contest/ranked-duel/",
      accent: "cyan"
    },
    {
      type: "Page",
      title: "05. URL Direct Rival Challenge — Private Link Rooms",
      subtitle: "15m invite URL expiry (0 quota deduction), mutual-consent Rated & 2–10 friends",
      keywords: "url direct rival private challenge link handle consent",
      href: "contest/url-rival/",
      accent: "cyan"
    },
    {
      type: "Page",
      title: "06. Shadow Bot Gauntlet — 12 Calibrated AI Personas",
      subtitle: "Spark BOT (0–499) to Apex BOT (3000+), ±200 band & Anti-Farming Shield",
      keywords: "shadow bot gauntlet 12 bots spark apex 3000+",
      href: "contest/shadow-bot/",
      accent: "violet"
    },
    {
      type: "Page",
      title: "07. National & Seasonal Championships — BdMO Warm-Up",
      subtitle: "Dec 21–22, 2026 standalone divisions, Seed 0 (500-baseline provisional) & 0.075× All-Rounder weight",
      keywords: "national seasonal championships bdmo warm-up 500 baseline provisional 0.075 dec 21 22 2026",
      href: "contest/championships/",
      accent: "amber"
    },
    {
      type: "Page",
      title: "08. Inter-Academy Clashes — Portal #09 & 20th Academy ELO",
      subtitle: "KYB teams, dual-handle isolation, Fastest First-Solve Lockout & Portal #13",
      keywords: "inter academy clashes portal 09 lockout rising premier sovereign",
      href: "contest/academy-clashes/",
      accent: "violet"
    },
    {
      type: "Page",
      title: "09. Annual World Cup — Top 128 Global Elimination",
      subtitle: "128 -> 64 -> 32 -> 16 -> 8 -> Final 4 bracket, 100% Free & $10K–$20K goal",
      keywords: "annual world cup top 128 elimination bracket final 4",
      href: "contest/world-cup/",
      accent: "amber"
    },
    {
      type: "Page",
      title: "Virtual Practice — Archive Replay & Unrated Simulation",
      subtitle: "Replay past #01–#05 rounds & Sunday Mega sets with 100% Mandatory Unrated lock",
      keywords: "virtual practice payg archive replay portal 13 unseen pool",
      href: "virtual-practice/",
      accent: "cyan"
    },
    {
      type: "Page",
      title: "Hacking (Find the Flaw) & Supreme Appeals Protocol",
      subtitle: "Room partitioning, Gemini + 42-Node AI, +5..+20 vs -5/+5 & Prime Sovereign review",
      keywords: "hacking find the flaw appeals prime sovereign hq quorum",
      href: "hacking/",
      accent: "cyan"
    },
    {
      type: "Page",
      title: "Problem Setting & Portal #10 Arithmo Forge Standards",
      subtitle: "4 setter pathways, 1500+ ELO & 6 clean gate, 5-pillar audit & COI isolation",
      keywords: "problem setting forge portal 10 1500+ setter contribution elo",
      href: "problem-setting/",
      accent: "amber"
    },
    {
      type: "Page",
      title: "Governance, 20-ELO Telemetry & Integrity Charter",
      subtitle: "5-Tier HQ Merit Ladder, complete 20-ELO map, QPRT-4 security & Early-Bird badges",
      keywords: "governance 20-elo hq merit ladder qprt-4 badges co-founders",
      href: "governance/",
      accent: "violet"
    },
    {
      type: "Page",
      title: "Version Control — Release Waves & Sequential Arena Unlocks",
      subtitle: "Dec 16–19 General+#05, Dec 20 Expert+Forge #10, Dec 21–22 BdMO & Mid-Jan–Mar 2027 unlocks",
      keywords: "version control release waves timeline dec 16 dec 20 bdmo mid-jan march 2027 forge expert unlocks",
      href: "version-control/",
      accent: "cyan"
    },

    // Key Rulebook Concepts & Section Jump Targets
    {
      type: "Mechanic",
      title: "General Mode +30s Increment & Conditional Overtime",
      subtitle: "01. General Mode · +30s server latency increment, +10/+5 numeric/MCQ & overtime loop",
      keywords: "+30s increment conditional overtime hindsight lock general mode",
      href: "contest/general/#scoring-overtime",
      accent: "cyan"
    },
    {
      type: "Mechanic",
      title: "General Mode 3-Strike Tab-Switch Security",
      subtitle: "01. General Mode · Strike 1 Warning, Strike 2 -2 pts, Strike 3 forced termination",
      keywords: "3-strike tab switch security penalty forced submission general mode",
      href: "contest/general/#security-settlement",
      accent: "amber"
    },
    {
      type: "Mechanic",
      title: "Expert 5-Min Contract, Checkpoints & 1m Pause",
      subtitle: "02. Expert Mode · 5-Min Commitment Contract, 2–5 max attempts & upload timer pause",
      keywords: "expert 5-min contract checkpoints upload pause last-6 watermark",
      href: "contest/expert/#expert-segments",
      accent: "violet"
    },
    {
      type: "Mechanic",
      title: "Expert 0–7 IMO Rubric & Attempt Decay",
      subtitle: "02. Expert Mode · ProofGrader AI + SymPy scoring & 5-level tie-breaker hierarchy",
      keywords: "0-7 imo rubric attempt decay 100% 80% 60% 45% tie-breaker",
      href: "contest/expert/#expert-scoring",
      accent: "violet"
    },
    {
      type: "Mechanic",
      title: "Sunday Mega Total + 1 Backup & Infinite Gauntlet",
      subtitle: "03. Sunday Mega · 60-min live stream simulator & 4-stage Gemini Auto-Fix pipeline",
      keywords: "sunday mega total + 1 backup infinite gauntlet simulator k-boost",
      href: "contest/sunday-mega/#sunday-mega-simulator",
      accent: "amber"
    },
    {
      type: "Mechanic",
      title: "Ranked Duel 60s Mirror Fallback & Anti-Farming",
      subtitle: "04. Ranked Arena Duel · Stealth ELO-mirror after 60s & custom ELO >= Host floor",
      keywords: "ranked duel 60s mirror fallback anti-farming floor check",
      href: "contest/ranked-duel/#ranked-duel-configurator",
      accent: "cyan"
    },
    {
      type: "Mechanic",
      title: "URL Direct Rival 15-Min Invite & Mutual Consent",
      subtitle: "05. URL Direct Rival · Zero quota deduction on expiry & Unrated/Rated toggle",
      keywords: "url direct rival 15-min invite expiry mutual consent rated",
      href: "contest/url-rival/#url-rival-configurator",
      accent: "cyan"
    },
    {
      type: "Mechanic",
      title: "12 Shadow Bots Roster (Spark 0–499 to Apex 3000+)",
      subtitle: "06. Shadow Bot Gauntlet · Full bot solve cadences & Rated vs Mandatory Unrated shield",
      keywords: "12 shadow bots spark archon vanguard apex 3000+ cadence mandatory unrated",
      href: "contest/shadow-bot/#shadow-bot-roster",
      accent: "violet"
    },
    {
      type: "Mechanic",
      title: "BdMO Warm-Up 500-Baseline Provisional Curve",
      subtitle: "07. Championships · Interactive SVG ELO progression (Seed 0, 500 provisional first 6 contests, 0.075×)",
      keywords: "bdmo warm-up 500 provisional calibration curve svg championship elo 0.075",
      href: "contest/championships/#championship-elo-curve",
      accent: "amber"
    },
    {
      type: "Mechanic",
      title: "20th Academy ELO Formula & Portal #09 Lockout",
      subtitle: "08. Inter-Academy Clashes · Group + Member ELO formulas & 0.075× Active Membership bonus",
      keywords: "20th academy elo portal 09 group member formula 0.075 active freeze rising premier sovereign",
      href: "contest/academy-clashes/#academy-elo-router",
      accent: "violet"
    },
    {
      type: "Mechanic",
      title: "Annual World Cup 128 → 4 Progressive Halving Funnel",
      subtitle: "09. Annual World Cup · 6-round elimination bracket & Top-128 Qualification simulator",
      keywords: "annual world cup 128 64 32 16 8 final 4 funnel simulator",
      href: "contest/world-cup/#world-cup-funnel",
      accent: "amber"
    },
    {
      type: "Mechanic",
      title: "Virtual Practice PAYG & Portal #13 Unseen Filter",
      subtitle: "Virtual Practice · Mandatory Unrated archive simulation & Ranked Duel exclusion tracking",
      keywords: "virtual practice payg portal 13 archive replay mandatory unrated",
      href: "virtual-practice/#virtual-practice-simulator",
      accent: "cyan"
    },
    {
      type: "Mechanic",
      title: "Find the Flaw Hacking & Asymmetric Payoff Matrix",
      subtitle: "Hacking · +5 to +20 bonus vs -5 hacker / +5 victim transfer via Gemini + 42-Node AI",
      keywords: "find the flaw hacking payoff matrix +5 +20 -5/+5 gemini 42-node",
      href: "hacking/#hacking-payoff",
      accent: "cyan"
    },
    {
      type: "Mechanic",
      title: "Prime Sovereign Supreme Appeal & HQ Quorum",
      subtitle: "Hacking · 12h dual-track appeals, 2-officer Tiers 1–3 quorum & Tier 5 final rulings",
      keywords: "prime sovereign supreme appeal hq quorum 12h retroactive credit",
      href: "hacking/#hacking-appeals",
      accent: "amber"
    },
    {
      type: "Mechanic",
      title: "1500+ Forge Eligibility & Portal #10 Total + 1 Audit",
      subtitle: "Problem Setting · Merit setter gate (1500+ ELO & 6 clean), $2.49 token & COI lock",
      keywords: "1500+ forge eligibility portal 10 setter 6 clean token coi",
      href: "problem-setting/#forge-simulator",
      accent: "amber"
    },
    {
      type: "Mechanic",
      title: "QPRT-4 Security, Rolling Last-6 & Early-Bird Badges",
      subtitle: "Governance · P4A tracking, handwritten @handle ink verification & Stacking Medals (×N)",
      keywords: "qprt-4 security p4a rolling last-6 watermark early-bird stacking medals",
      href: "governance/#governance-security-badges",
      accent: "violet"
    },
    {
      type: "Mechanic",
      title: "Complete 20-ELO Telemetry & 5-Tier HQ Merit Ladder",
      subtitle: "Governance · Non-monotonic Tracks 1–20 (Weighted 70/30, RMS TRK-16 Seed 240.00) & 100 Canonical Ranks",
      keywords: "20-elo telemetry non-monotonic track 16 overall all-rounder rms 240 weighted 70/30 0.70 expert 0.30 general arena elo 60 100 ranks hq merit ladder",
      href: "governance/#governance-twenty-elo",
      accent: "cyan"
    },
    {
      type: "Rollout",
      title: "V1.0–V1.3 (Dec 16–19, 2026) · Pure General & Mixed #05 Phase",
      subtitle: "Version Control · Core #00, Mixed #05 General Only (TRK-05 Seed 200), Duels, URL Rival & Shadow Bots",
      keywords: "v1.0 v1.3 dec 16 dec 19 pure general mixed #05 trk-05 seed 200 standings #07",
      href: "version-control/#rollout-waves",
      accent: "cyan"
    },
    {
      type: "Rollout",
      title: "V2.0 (Dec 20, 2026) · Expert Mode & Portal #10 Forge Unlock",
      subtitle: "Version Control · TRK-10 Seed 0, Weighted 70/30 Arena ELO (Seed 60), RMS Track #16 (240.00) & Forge #10",
      keywords: "v2.0 dec 20 expert mode trk-10 forge #10 weighted 70/30 arena elo seed 60 track 16 240 rms",
      href: "version-control/#rollout-waves",
      accent: "violet"
    },
    {
      type: "Rollout",
      title: "V2.1+ (Dec 21–31, 2026) & V3.0 (Mid-Jan–Mar 2027) Sequential Unlocks",
      subtitle: "Version Control · Dec 21–22 BdMO Warm-Up (TRK-17 Seed 0 / 500 provisional) & sequential #01–#04 unlocks",
      keywords: "v2.1 v3.0 dec 21 dec 22 bdmo warm-up mixed-only december mid-jan march 2027 sequential #01 #02 #03 #04",
      href: "version-control/#domain-unlock-schedule",
      accent: "amber"
    }
  ];

  function scoreMatch(item, query) {
    if (!query) return 100;
    var q = query.toLowerCase().trim();
    if (!q) return 100;

    var haystack = (item.title + " " + item.subtitle + " " + item.keywords + " " + item.type).toLowerCase();
    var titleLower = item.title.toLowerCase();

    if (titleLower.indexOf(q) === 0) return 1000;
    if (titleLower.indexOf(q) !== -1) return 800;
    if (haystack.indexOf(q) !== -1) return 600;

    // Multi-word token matching
    var tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.length > 1) {
      var allMatch = true;
      for (var t = 0; t < tokens.length; t++) {
        if (haystack.indexOf(tokens[t]) === -1) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) return 500;
    }

    // Ordered fuzzy subsequence check on condensed string
    var condensedQ = q.replace(/\s+/g, "");
    var qi = 0;
    var streak = 0;
    var bestStreak = 0;
    for (var hi = 0; hi < haystack.length && qi < condensedQ.length; hi++) {
      if (haystack[hi] === condensedQ[qi]) {
        qi++;
        streak++;
        if (streak > bestStreak) bestStreak = streak;
      } else {
        streak = 0;
      }
    }
    if (qi === condensedQ.length) {
      return 200 + bestStreak * 10;
    }
    return 0;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function ensureModalDom() {
    if (doc.getElementById("ae-cmdk-overlay")) return;

    var wrap = doc.createElement("div");
    wrap.id = "ae-cmdk-overlay";
    wrap.className = "ae-cmdk-overlay";
    wrap.setAttribute("role", "dialog");
    wrap.setAttribute("aria-modal", "true");
    wrap.setAttribute("aria-labelledby", "ae-cmdk-label");
    wrap.setAttribute("aria-hidden", "true");

    wrap.innerHTML =
      '<div class="ae-cmdk-modal">' +
      '<div class="ae-cmdk-header">' +
      '<span class="ae-cmdk-search-icon" aria-hidden="true">' +
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>' +
      "</span>" +
      '<label id="ae-cmdk-label" class="sr-only" for="ae-cmdk-input">Search Arithmo-Edge rulebook pages and mechanics</label>' +
      '<input type="search" id="ae-cmdk-input" class="ae-cmdk-input" placeholder="Jump to any page or rule (e.g. +30s, 12 Shadow Bots, 20th ELO, QPRT-4)..." autocomplete="off" spellcheck="false" />' +
      '<button type="button" class="ae-cmdk-esc" id="ae-cmdk-close" aria-label="Close search palette">Esc</button>' +
      "</div>" +
      '<div class="ae-cmdk-list" id="ae-cmdk-results" role="listbox" aria-label="Rulebook search results"></div>' +
      '<div class="ae-cmdk-footer">' +
      '<span><kbd class="ae-kbd">↑</kbd> <kbd class="ae-kbd">↓</kbd> Navigate</span>' +
      '<span><kbd class="ae-kbd">Enter</kbd> Open</span>' +
      '<span><kbd class="ae-kbd">Esc</kbd> Close</span>' +
      "</div>" +
      "</div>";

    doc.body.appendChild(wrap);

    var input = doc.getElementById("ae-cmdk-input");
    var closeBtn = doc.getElementById("ae-cmdk-close");

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) closePalette();
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", closePalette);
    }

    if (input) {
      input.addEventListener("input", function () {
        activeIdx = 0;
        renderResults(this.value);
      });
      input.addEventListener("keydown", function (e) {
        if (e.key === "ArrowDown") {
          e.preventDefault();
          if (filteredItems.length > 0) {
            activeIdx = (activeIdx + 1) % filteredItems.length;
            syncActiveOption(true);
          }
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (filteredItems.length > 0) {
            activeIdx = (activeIdx - 1 + filteredItems.length) % filteredItems.length;
            syncActiveOption(true);
          }
        } else if (e.key === "Enter") {
          e.preventDefault();
          if (filteredItems[activeIdx]) {
            navigateTo(filteredItems[activeIdx].href);
          }
        } else if (e.key === "Escape") {
          e.preventDefault();
          closePalette();
        }
      });
    }
  }

  function renderResults(query) {
    var listEl = doc.getElementById("ae-cmdk-results");
    if (!listEl) return;

    var scored = [];
    for (var i = 0; i < SEARCH_INDEX.length; i++) {
      var s = scoreMatch(SEARCH_INDEX[i], query);
      if (s > 0) {
        scored.push({ item: SEARCH_INDEX[i], score: s, order: i });
      }
    }

    scored.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.order - b.order;
    });

    filteredItems = scored.slice(0, 14).map(function (entry) {
      return entry.item;
    });

    if (activeIdx >= filteredItems.length) {
      activeIdx = 0;
    }

    if (filteredItems.length === 0) {
      listEl.innerHTML =
        '<div class="ae-cmdk-empty">' +
        "No matching rulebook entry found. Try searching <code>ELO</code>, <code>Shadow Bot</code>, <code>Overtime</code>, or <code>Forge</code>." +
        "</div>";
      return;
    }

    listEl.innerHTML = filteredItems
      .map(function (item, idx) {
        var activeClass = idx === activeIdx ? " is-active" : "";
        var accentClass =
          item.accent === "violet"
            ? "ae-accent-violet"
            : item.accent === "amber"
            ? "ae-accent-amber"
            : "ae-accent-cyan";
        return (
          '<button type="button" class="ae-cmdk-item' +
          activeClass +
          '" role="option" aria-selected="' +
          (idx === activeIdx ? "true" : "false") +
          '" data-cmdk-idx="' +
          idx +
          '">' +
          '<div class="ae-cmdk-item-main">' +
          '<div class="ae-cmdk-item-top">' +
          '<span class="ae-cmdk-type ' +
          accentClass +
          '">' +
          esc(item.type) +
          "</span>" +
          '<span class="ae-cmdk-title">' +
          esc(item.title) +
          "</span>" +
          "</div>" +
          '<div class="ae-cmdk-sub">' +
          esc(item.subtitle) +
          "</div>" +
          "</div>" +
          '<span class="ae-cmdk-dest mono">' +
          esc(item.href === "/" ? "/" : "/" + item.href) +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    var optBtns = listEl.querySelectorAll("[data-cmdk-idx]");
    for (var j = 0; j < optBtns.length; j++) {
      optBtns[j].addEventListener("click", function () {
        var idx = parseInt(this.getAttribute("data-cmdk-idx"), 10);
        if (filteredItems[idx]) {
          navigateTo(filteredItems[idx].href);
        }
      });
      optBtns[j].addEventListener("mousemove", function () {
        var idx = parseInt(this.getAttribute("data-cmdk-idx"), 10);
        if (!isNaN(idx) && idx !== activeIdx) {
          activeIdx = idx;
          syncActiveOption(false);
        }
      });
    }
  }

  function syncActiveOption(scrollIntoView) {
    var listEl = doc.getElementById("ae-cmdk-results");
    if (!listEl) return;
    var items = listEl.querySelectorAll(".ae-cmdk-item");
    for (var i = 0; i < items.length; i++) {
      var active = i === activeIdx;
      items[i].classList.toggle("is-active", active);
      items[i].setAttribute("aria-selected", active ? "true" : "false");
      if (active && scrollIntoView && items[i].scrollIntoView) {
        items[i].scrollIntoView({ block: "nearest" });
      }
    }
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

  function normalizeRoute(r) {
    var s = String(r || "").trim();
    if (!s || s === "/" || s === "index.html" || s === "./") return "/";
    s = s.replace(/^\/+/, "").replace(/index\.html$/, "");
    if (!s) return "/";
    if (s.charAt(s.length - 1) !== "/") s += "/";
    return s;
  }

  function resolveRoute(href) {
    var rp = getRootPath();
    var clean = String(href || "").replace(/^\/+/, "");
    return clean ? rp + clean : rp;
  }

  function navigateTo(href) {
    var parts = String(href || "").split("#");
    var targetPage = normalizeRoute(parts[0]);
    var hash = parts[1] || "";
    var currentPage = normalizeRoute(doc.body ? doc.body.getAttribute("data-page") : "");

    closePalette();

    if (targetPage === currentPage && hash) {
      var targetEl = doc.getElementById(hash);
      if (targetEl) {
        var reduced = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;
        targetEl.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
        if (global.history && global.history.replaceState) {
          global.history.replaceState(null, "", "#" + hash);
        }
        return;
      }
    }

    global.location.href = resolveRoute(href);
  }

  function openPalette() {
    ensureModalDom();
    var overlay = doc.getElementById("ae-cmdk-overlay");
    var input = doc.getElementById("ae-cmdk-input");
    if (!overlay) return;

    lastFocusedEl = doc.activeElement;
    isOpen = true;
    activeIdx = 0;
    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    if (doc.body) doc.body.classList.add("ae-cmdk-open");

    if (input) {
      input.value = "";
      renderResults("");
      global.requestAnimationFrame(function () {
        input.focus();
      });
    }
  }

  function closePalette() {
    var overlay = doc.getElementById("ae-cmdk-overlay");
    if (!overlay || !isOpen) return;
    isOpen = false;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    if (doc.body) doc.body.classList.remove("ae-cmdk-open");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function togglePalette() {
    if (isOpen) {
      closePalette();
    } else {
      openPalette();
    }
  }

  function bindGlobalShortcuts() {
    doc.addEventListener("keydown", function (e) {
      if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === "k") {
        e.preventDefault();
        togglePalette();
      } else if (e.key === "Escape" && isOpen) {
        e.preventDefault();
        closePalette();
      }
    });

    doc.addEventListener("click", function (e) {
      var btn = e.target && e.target.closest ? e.target.closest("#ae-cmdk-trigger") : null;
      if (btn) {
        e.preventDefault();
        openPalette();
      }
    });
  }

  global.AE_PALETTE = {
    open: openPalette,
    close: closePalette,
    toggle: togglePalette,
    index: SEARCH_INDEX
  };

  if (doc.readyState === "loading") {
    doc.addEventListener("DOMContentLoaded", bindGlobalShortcuts);
  } else {
    bindGlobalShortcuts();
  }
})(window, document);
