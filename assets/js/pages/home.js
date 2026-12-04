/**
 * Arithmo-Edge: Home Page Controller
 * Dynamically renders Hero, Weekly Rotational Schedule Matrix,
 * 9-Contest Master Directory Grid, Interactive Contest Format Finder,
 * 20-ELO Ecosystem Overview, and Rulebook Pillars.
 */
(function (global, doc) {
  "use strict";

  var state = {
    directoryFilter: "all",
    finderGoal: "all",
    finderCadence: "all",
    finderTeamMode: "all"
  };

  function getFilteredDirectoryContests(contests) {
    if (state.directoryFilter === "all") {
      return contests;
    }
    return contests.filter(function (c) {
      return c.category === state.directoryFilter;
    });
  }

  function getFinderMatches(contests) {
    return contests.filter(function (c) {
      var goalMatch =
        state.finderGoal === "all" || c.goalTags.indexOf(state.finderGoal) !== -1;
      var cadenceMatch =
        state.finderCadence === "all" || c.cadenceGroup === state.finderCadence;
      var teamMatch =
        state.finderTeamMode === "all" || c.teamMode === state.finderTeamMode;
      return goalMatch && cadenceMatch && teamMatch;
    });
  }

  function isHomePageActive() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return (page === "home" || page === "/") && Boolean(doc.getElementById("home-app"));
  }

  function renderHeroSection(data) {
    var arenasText = data.coreArenas
      .map(function (a) {
        return a.code + " " + a.name;
      })
      .join(" · ");

    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Olympiad Edge · Official Arena &amp; Forge Documentation</div>' +
      '<h1 class="ae-h1">Arithmo-Edge: Contest Mechanisms &amp; Problem Setting Rulebook</h1>' +
      '<p class="ae-lead">' +
      "The canonical specification for competitive mathematical arenas powered by Olympiad Edge, " +
      "co-founded by Rayaan Tasnim (@rayaantasnim) and Jalees Habib (@jaleeshabib). " +
      "Covers all 9 standalone contest formats, the weekly rotational schedule, and the 20-ELO ecosystem." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>" +
      global.AE_RENDER.esc(arenasText) +
      "</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#contest-directory">Explore All 9 Contest Modes</a>' +
      '<a class="ae-btn ae-btn--secondary" href="' +
      global.AE_RENDER.esc(data.meta.resolveRoute("contest/general/")) +
      '">01. General Mode Spec</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#format-finder">Contest Format Finder</a>' +
      "</div>" +
      "</div>" +
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Platform Architecture Summary">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">System Architecture Snapshot</div>' +
      '<h2 class="ae-h3">Arena &amp; Forge Structure</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Standalone Contest Modes</span><span class="ae-blueprint-val">01 – 09 Formats</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Core Mathematical Arenas</span><span class="ae-blueprint-val">#01–#04 + Mixed #05</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Rating Architecture</span><span class="ae-blueprint-val ae-accent-cyan">20-ELO Ecosystem</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Mon–Thu Cadence</span><span class="ae-blueprint-val">Domain Rounds (#01–#04)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Friday Flagship</span><span class="ae-blueprint-val ae-accent-violet">Guaranteed Mixed (#05)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Sunday / Saturday</span><span class="ae-blueprint-val ae-accent-amber">Mega / Rest &amp; Seasonal</span></li>' +
      "</ul>" +
      "</aside>" +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Core Ecosystem Counts">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">09</span>' +
      '<span class="ae-kpi-label">Contest Formats</span>' +
      '<span class="ae-kpi-sub">Scheduled, On-Demand &amp; Championship</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">20</span>' +
      '<span class="ae-kpi-label">Independent ELO Tracks</span>' +
      '<span class="ae-kpi-sub">Isolated domain &amp; arena progression</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">#01–#05</span>' +
      '<span class="ae-kpi-label">Core Mathematical Arenas</span>' +
      '<span class="ae-kpi-sub">4 Domain Rounds + Mixed Olympiad</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">Mon–Sun</span>' +
      '<span class="ae-kpi-label">Rotational Cadence</span>' +
      '<span class="ae-kpi-sub">Weekly rounds + 24/7 Arena access</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderScheduleSection(data) {
    return (
      '<section class="ae-section" id="weekly-schedule">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Rotational Calendar</div>' +
      '<h2 class="ae-h2">Weekly Rotational Schedule Matrix</h2>' +
      '<p class="ae-prose">' +
      "Arithmo-Edge structures competitive mathematical activity across a deterministic weekly rhythm, " +
      "pairing frequent Mon–Thu Domain Rounds with the guaranteed Friday Mixed Olympiad, Saturday special event windows, and Periodic Sunday Mega Contests." +
      "</p>" +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Schedule Window</th>' +
      '<th scope="col">Slot / Code</th>' +
      '<th scope="col">Contest Classification</th>' +
      '<th scope="col">Mechanism Scope &amp; Linked Pages</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      global.AE_RENDER.renderScheduleRows(data.weeklySchedule) +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderDirectorySection(data) {
    var filters = [
      { id: "all", label: "All 9 Formats" },
      { id: "scheduled", label: "Scheduled Rounds" },
      { id: "on-demand", label: "On-Demand Arenas" },
      { id: "championship", label: "Championships & Team" }
    ];

    var filterButtonsHtml = filters
      .map(function (f) {
        var active = state.directoryFilter === f.id ? " is-active" : "";
        return (
          '<button type="button" class="ae-seg-btn' +
          active +
          '" data-dir-filter="' +
          f.id +
          '">' +
          global.AE_RENDER.esc(f.label) +
          "</button>"
        );
      })
      .join("");

    var filteredContests = getFilteredDirectoryContests(data.contests);
    var cardsHtml = filteredContests
      .map(function (c) {
        return global.AE_RENDER.renderContestCard(c);
      })
      .join("");

    return (
      '<section class="ae-section" id="contest-directory">' +
      '<div class="ae-container">' +
      '<div class="ae-directory-controls">' +
      '<div class="ae-section-header" style="margin-bottom: 0;">' +
      '<div class="ae-kicker">Complete Competitive Taxonomy</div>' +
      '<h2 class="ae-h2">9-Contest Master Directory</h2>' +
      '<p class="ae-prose">Select any standalone contest specification below to inspect its scoring, rating, and operational rulebook.</p>' +
      "</div>" +
      '<div class="ae-segmented" role="group" aria-label="Filter contest directory">' +
      filterButtonsHtml +
      "</div>" +
      "</div>" +
      '<div class="ae-directory-grid" id="ae-directory-grid">' +
      cardsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderFinderSection(data) {
    var matches = getFinderMatches(data.contests);

    function buildSelectGroup(title, key, options, currentVal) {
      var selectId = "ae-select-" + key;
      var optionTags = options
        .map(function (opt) {
          var selected = currentVal === opt.value ? " selected" : "";
          return (
            '<option value="' +
            global.AE_RENDER.esc(opt.value) +
            '"' +
            selected +
            ">" +
            global.AE_RENDER.esc(opt.label) +
            "</option>"
          );
        })
        .join("");

      return (
        '<div class="ae-filter-group">' +
        '<label class="ae-filter-label" for="' +
        selectId +
        '">' +
        global.AE_RENDER.esc(title) +
        "</label>" +
        '<div class="ae-select-wrap">' +
        '<select class="ae-select" id="' +
        selectId +
        '" data-finder-select="' +
        key +
        '">' +
        optionTags +
        "</select>" +
        '<span class="ae-select-arrow" aria-hidden="true">' +
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
        "</span>" +
        "</div>" +
        "</div>"
      );
    }

    var resultsHtml = "";
    if (matches.length === 0) {
      resultsHtml =
        '<div class="ae-panel">' +
        '<h3 class="ae-h3" style="margin-bottom: 8px;">No single format matches all selected constraints</h3>' +
        '<p class="ae-prose" style="margin-bottom: 14px;">Adjust one of your criteria or reset the filters to view all 9 contest formats.</p>' +
        '<button type="button" class="ae-btn ae-btn--secondary" id="ae-finder-empty-reset">Reset Format Finder</button>' +
        "</div>";
    } else {
      resultsHtml = matches
        .map(function (c) {
          return global.AE_RENDER.renderFinderMatchCard(c);
        })
        .join("");
    }

    return (
      '<section class="ae-section" id="format-finder">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Decision Tool</div>' +
      '<h2 class="ae-h2">Contest Format Finder</h2>' +
      '<p class="ae-prose">Filter Arithmo-Edge’s 9 contest modes by competitive objective, weekly schedule availability, and individual or team structure.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      buildSelectGroup("1. Competitive Objective", "finderGoal", data.finderOptions.goal, state.finderGoal) +
      buildSelectGroup("2. Schedule Window", "finderCadence", data.finderOptions.cadenceGroup, state.finderCadence) +
      buildSelectGroup("3. Participation Mode", "finderTeamMode", data.finderOptions.teamMode, state.finderTeamMode) +
      '<div style="display: flex; align-items: center; justify-content: space-between; padding-top: 8px; border-top: 1px solid var(--border-hairline);">' +
      '<span class="mono" id="ae-finder-count" style="font-size: 0.82rem; color: var(--text-muted);">' +
      matches.length +
      " of 9 formats matched" +
      "</span>" +
      '<button type="button" class="ae-btn ae-btn--secondary" id="ae-finder-reset-btn">Reset Filters</button>' +
      "</div>" +
      "</div>" +
      '<div class="ae-finder-results" id="ae-finder-results" aria-live="polite">' +
      resultsHtml +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderEloAndPillarsSection(data) {
    var eloCardsHtml = data.eloEcosystem.pillars
      .map(function (p) {
        return (
          '<article class="ae-elo-card">' +
          '<span class="mono ae-accent-cyan" style="font-size: 0.8rem;">Track Pillar ' +
          global.AE_RENDER.esc(p.index) +
          "</span>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(p.title) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(p.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var pillarCardsHtml = data.rulebookPillars
      .map(function (item) {
        return (
          '<article class="ae-pillar-card">' +
          "<div>" +
          '<div class="ae-kicker" style="margin-bottom: 6px;">' +
          global.AE_RENDER.esc(item.kicker) +
          "</div>" +
          '<h3 class="ae-h3" style="margin-bottom: 8px;">' +
          global.AE_RENDER.esc(item.title) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.875rem;">' +
          global.AE_RENDER.esc(item.summary) +
          "</p>" +
          "</div>" +
          '<a class="ae-inline-link" href="' +
          global.AE_RENDER.esc(item.href) +
          '">Open ' +
          global.AE_RENDER.esc(item.title) +
          " &rarr;</a>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="elo-ecosystem">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Rating Architecture</div>' +
      '<h2 class="ae-h2">' +
      global.AE_RENDER.esc(data.eloEcosystem.headline) +
      "</h2>" +
      '<p class="ae-prose">' +
      global.AE_RENDER.esc(data.eloEcosystem.summary) +
      "</p>" +
      "</div>" +
      '<div class="ae-elo-grid">' +
      eloCardsHtml +
      "</div>" +
      '<div class="ae-section-header" style="margin-top: 52px; margin-bottom: 20px;">' +
      '<div class="ae-kicker">Rulebook Subsystems</div>' +
      '<h2 class="ae-h2">Practice, Hacking, Forge &amp; Governance</h2>' +
      "</div>" +
      '<div class="ae-pillar-grid">' +
      pillarCardsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateDirectoryInPlace() {
    var data = global.ARITHMO_DATA;
    var grid = doc.getElementById("ae-directory-grid");
    if (!data || !grid) return;

    var dirButtons = doc.querySelectorAll("[data-dir-filter]");
    for (var i = 0; i < dirButtons.length; i++) {
      var val = dirButtons[i].getAttribute("data-dir-filter");
      dirButtons[i].classList.toggle("is-active", val === state.directoryFilter);
    }

    var filteredContests = getFilteredDirectoryContests(data.contests);
    grid.innerHTML = filteredContests
      .map(function (c) {
        return global.AE_RENDER.renderContestCard(c);
      })
      .join("");
  }

  function updateFinderInPlace() {
    var data = global.ARITHMO_DATA;
    var resultsEl = doc.getElementById("ae-finder-results");
    var countEl = doc.getElementById("ae-finder-count");
    if (!data || !resultsEl) return;

    var finderSelects = doc.querySelectorAll("[data-finder-select]");
    for (var i = 0; i < finderSelects.length; i++) {
      var key = finderSelects[i].getAttribute("data-finder-select");
      if (key && state.hasOwnProperty(key)) {
        finderSelects[i].value = state[key];
      }
    }

    var matches = getFinderMatches(data.contests);
    if (countEl) {
      countEl.textContent = matches.length + " of 9 formats matched";
    }

    if (matches.length === 0) {
      resultsEl.innerHTML =
        '<div class="ae-panel">' +
        '<h3 class="ae-h3" style="margin-bottom: 8px;">No single format matches all selected constraints</h3>' +
        '<p class="ae-prose" style="margin-bottom: 14px;">Adjust one of your criteria or reset the filters to view all 9 contest formats.</p>' +
        '<button type="button" class="ae-btn ae-btn--secondary" id="ae-finder-empty-reset">Reset Format Finder</button>' +
        "</div>";
      var emptyResetBtn = doc.getElementById("ae-finder-empty-reset");
      if (emptyResetBtn) {
        emptyResetBtn.addEventListener("click", resetFinder);
      }
    } else {
      resultsEl.innerHTML = matches
        .map(function (c) {
          return global.AE_RENDER.renderFinderMatchCard(c);
        })
        .join("");
    }
  }

  function renderHome() {
    if (!isHomePageActive()) return;
    var root = doc.getElementById("home-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    root.innerHTML =
      renderHeroSection(data) +
      renderScheduleSection(data) +
      renderDirectorySection(data) +
      renderFinderSection(data) +
      renderEloAndPillarsSection(data);

    bindHomeEvents();
  }

  function bindHomeEvents() {
    var root = doc.getElementById("home-app");
    if (!root) return;

    var dirButtons = root.querySelectorAll("[data-dir-filter]");
    for (var i = 0; i < dirButtons.length; i++) {
      dirButtons[i].addEventListener("click", function () {
        state.directoryFilter = this.getAttribute("data-dir-filter") || "all";
        updateDirectoryInPlace();
      });
    }

    var finderSelects = root.querySelectorAll("[data-finder-select]");
    for (var j = 0; j < finderSelects.length; j++) {
      finderSelects[j].addEventListener("change", function () {
        var key = this.getAttribute("data-finder-select");
        var val = this.value;
        if (key && val) {
          state[key] = val;
          updateFinderInPlace();
        }
      });
    }

    var resetBtn = doc.getElementById("ae-finder-reset-btn");
    if (resetBtn) {
      resetBtn.addEventListener("click", resetFinder);
    }

    var emptyResetBtn = doc.getElementById("ae-finder-empty-reset");
    if (emptyResetBtn) {
      emptyResetBtn.addEventListener("click", resetFinder);
    }
  }

  function resetFinder() {
    state.finderGoal = "all";
    state.finderCadence = "all";
    state.finderTeamMode = "all";
    updateFinderInPlace();
  }

  if (isHomePageActive()) {
    if (doc.readyState === "loading") {
      doc.addEventListener("DOMContentLoaded", renderHome);
    } else {
      renderHome();
    }
  }
})(window, document);
