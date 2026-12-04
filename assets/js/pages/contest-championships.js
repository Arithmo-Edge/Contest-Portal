/**
 * Arithmo-Edge: 07. National & Seasonal Championships — BdMO Warm-Up & Championship ELO
 * Dynamic specification renderer, Animated SVG 500-Seed Calibration Curve & Hybrid Score Calculator
 */
(function (global, doc) {
  "use strict";

  var uiState = {
    selectedMilestoneIdx: 5,
    arenaFiveSum: 7200,
    championshipElo: 564,
    memberAcademyElo: 820,
    calcCategoryId: "secondary",
    primarySolved: 6,
    juniorNumericSolved: 4,
    juniorMcqSolved: 2,
    hybridNumericCheckpoints: 3,
    hybridMcqCheckpoints: 2,
    hybridProofPoints: 26,
    hybridWatermarkVerified: true,
    hybridWithinGrace: true
  };

  function renderHeroSection(spec) {
    var ev = spec.inauguralEvent;
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 07 · Saturday Seasonal &amp; Sponsored Window</div>' +
      '<h1 class="ae-h1">07. National &amp; Seasonal Championships — BdMO Warm-Up &amp; Championship ELO</h1>' +
      '<p class="ae-lead">' +
      "Scheduled on non-weekly Saturday seasonal or corporate-sponsored flagship dates rather than routine weekly slots. " +
      "Entry is 100% Free for all students and modeled after Expert-grade Olympiad rigor, inaugurating with the " +
      global.AE_RENDER.esc(ev.name + " (" + ev.dates + ")") +
      " across 4 standalone academic category rooms." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>100% Free Entry</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>4 Standalone Categories</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>QPRT-4 Anti-Cheat</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Top 10 Medals &amp; Certificates</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#championship-elo-curve">Inspect 500-Seed ELO Curve</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#championship-score-calculator">Open Hybrid Score Calculator</a>' +
      "</div>" +
      "</div>" +
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Inaugural BdMO Warm-Up Blueprint">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Inaugural Championship</div>' +
      '<h2 class="ae-h3">' +
      global.AE_RENDER.esc(ev.name) +
      "</h2>" +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Event Window</span><span class="ae-blueprint-val ae-accent-amber">' +
      global.AE_RENDER.esc(ev.dates) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Entry Fee</span><span class="ae-blueprint-val ae-accent-cyan">' +
      global.AE_RENDER.esc(ev.entryFee) +
      " (All Students)</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Academic Divisions</span><span class="ae-blueprint-val">4 Standalone Rooms (No Shared Dropdown)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Security &amp; Gate</span><span class="ae-blueprint-val">QPRT-4 &rarr; All Papers Passed</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Top-10 Awards</span><span class="ae-blueprint-val ae-accent-violet">Medals (×N) + Printable Certificates</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Participant Badge</span><span class="ae-blueprint-val">' +
      global.AE_RENDER.esc(ev.badge) +
      "</span></li>" +
      "</ul>" +
      "</aside>" +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Championship Key Figures">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">4</span>' +
      '<span class="ae-kpi-label">Standalone Grade Categories</span>' +
      '<span class="ae-kpi-sub">Primary through Higher Secondary (Grades 3–12)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">500</span>' +
      '<span class="ae-kpi-label">System Expectation Seed</span>' +
      '<span class="ae-kpi-sub">Calibrates 0 &rarr; 564 across Contests #1–#6</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">35%</span>' +
      '<span class="ae-kpi-label">All-Rounder ELO Integration</span>' +
      '<span class="ae-kpi-sub">Directly weights Top 128 World Cup seeding</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">Top 10</span>' +
      '<span class="ae-kpi-label">Medals &amp; Digital Certificates</span>' +
      '<span class="ae-kpi-sub">Stacking (×N) + Verified Printable PDFs</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderCategoriesSection(spec) {
    var cardsHtml = spec.categories
      .map(function (c, idx) {
        var accentClass = idx % 2 === 0 ? "ae-accent-cyan" : "ae-accent-amber";
        return (
          '<article class="ae-elo-card">' +
          '<div class="ae-finder-result-head">' +
          '<span class="mono ' +
          accentClass +
          '" style="font-size: 0.82rem;">Standalone Contest 0' +
          (idx + 1) +
          "</span>" +
          '<span class="mono" style="font-size: 0.82rem; color: var(--text-muted);">' +
          global.AE_RENDER.esc(c.durationMinutes + " min · " + c.problems + " Problems") +
          "</span>" +
          "</div>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(c.name) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(c.detail) +
          "</p>" +
          '<ul class="ae-blueprint-list" style="margin-top: 4px;">' +
          '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Submission Engine</span><span class="ae-blueprint-val" style="font-size: 0.78rem;">' +
          global.AE_RENDER.esc(c.modeLabel) +
          "</span></li>" +
          '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Upload Window</span><span class="ae-blueprint-val" style="font-size: 0.78rem;">' +
          global.AE_RENDER.esc(c.uploadGrace) +
          "</span></li>" +
          "</ul>" +
          "</article>"
        );
      })
      .join("");

    var tableRows = spec.categories
      .map(function (c) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(c.name) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(c.durationMinutes + " Minutes") +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(c.problems + " Problems") +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(c.modeLabel) +
          "</td>" +
          '<td class="mono ae-accent-amber">' +
          global.AE_RENDER.esc(c.uploadGrace) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="championship-categories">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">4 Standalone Academic Contests · No Shared Dropdown</div>' +
      '<h2 class="ae-h2">BdMO Warm-Up Championship Category Divisions (Dec 21–22, 2026)</h2>' +
      '<p class="ae-prose">Each division runs as an isolated standalone contest room tailored to grade-appropriate computational, risk-reward, and Olympiad proof verification formats.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 24px;">' +
      cardsHtml +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Standalone Category</th>' +
      '<th scope="col">Duration</th>' +
      '<th scope="col">Problems</th>' +
      '<th scope="col">Grading &amp; Checkpoint Mechanics</th>' +
      '<th scope="col">Proof Grace Rule</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      tableRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderIntegritySection(spec) {
    var cards = spec.integrityAndAwards
      .map(function (item) {
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(item.label) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(item.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="championship-integrity">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Governance, QPRT-4 &amp; Top-10 Distinction</div>' +
      '<h2 class="ae-h2">Human-Authored Integrity, All Papers Passed &amp; Top-10 Awards</h2>' +
      '<p class="ae-prose">Championship rounds combine human-authored problem security with strict post-contest audit gates and elevated podium awards.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function buildCalibrationSvg(curve, selectedIdx) {
    var width = 680;
    var height = 270;
    var padLeft = 58;
    var padRight = 38;
    var padTop = 32;
    var padBottom = 46;
    var plotW = width - padLeft - padRight;
    var plotH = height - padTop - padBottom;
    var maxY = 620;

    function xFor(i) {
      return padLeft + (plotW * i) / (curve.length - 1);
    }
    function yFor(elo) {
      return padTop + plotH - (elo / maxY) * plotH;
    }

    var seedY = yFor(500);
    var gridLines = [0, 150, 300, 450, 600]
      .map(function (val) {
        var gy = yFor(val);
        return (
          '<line x1="' +
          padLeft +
          '" y1="' +
          gy.toFixed(1) +
          '" x2="' +
          (width - padRight) +
          '" y2="' +
          gy.toFixed(1) +
          '" stroke="rgba(148,163,184,0.14)" stroke-width="1" />' +
          '<text x="' +
          (padLeft - 10) +
          '" y="' +
          (gy + 4).toFixed(1) +
          '" text-anchor="end" fill="#8b9cc2" font-family="JetBrains Mono, monospace" font-size="11">' +
          val +
          "</text>"
        );
      })
      .join("");

    var pointsStr = curve
      .map(function (pt, idx) {
        return xFor(idx).toFixed(1) + "," + yFor(pt.elo).toFixed(1);
      })
      .join(" ");

    var areaPath =
      "M " +
      xFor(0).toFixed(1) +
      " " +
      yFor(0).toFixed(1) +
      " " +
      curve
        .map(function (pt, idx) {
          return "L " + xFor(idx).toFixed(1) + " " + yFor(pt.elo).toFixed(1);
        })
        .join(" ") +
      " L " +
      xFor(curve.length - 1).toFixed(1) +
      " " +
      yFor(0).toFixed(1) +
      " Z";

    var linePath =
      "M " +
      curve
        .map(function (pt, idx) {
          return xFor(idx).toFixed(1) + " " + yFor(pt.elo).toFixed(1);
        })
        .join(" L ");

    var nodesHtml = curve
      .map(function (pt, idx) {
        var cx = xFor(idx);
        var cy = yFor(pt.elo);
        var isActive = idx === selectedIdx;
        return (
          '<g class="ae-curve-node" data-curve-idx="' +
          idx +
          '" tabindex="0" role="button" aria-label="' +
          global.AE_RENDER.esc(pt.label) +
          '">' +
          '<circle cx="' +
          cx.toFixed(1) +
          '" cy="' +
          cy.toFixed(1) +
          '" r="' +
          (isActive ? "9" : "6") +
          '" fill="' +
          (isActive ? "#f59e0b" : "#00f0ff") +
          '" stroke="#050814" stroke-width="2.5" />' +
          '<text x="' +
          cx.toFixed(1) +
          '" y="' +
          (cy - 14).toFixed(1) +
          '" text-anchor="middle" fill="' +
          (isActive ? "#fbbf24" : "#e2e8f0") +
          '" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">' +
          pt.elo +
          "</text>" +
          '<text x="' +
          cx.toFixed(1) +
          '" y="' +
          (height - 16) +
          '" text-anchor="middle" fill="#9fb0d6" font-family="JetBrains Mono, monospace" font-size="11">' +
          global.AE_RENDER.esc(pt.step) +
          "</text>" +
          "</g>"
        );
      })
      .join("");

    return (
      '<div class="ae-svg-chart-wrap">' +
      '<svg class="ae-svg-chart" viewBox="0 0 ' +
      width +
      " " +
      height +
      '" role="img" aria-label="Championship ELO 500-Seed Calibration Curve from 0 to 564 across Pre-Round through Contest 6">' +
      "<defs>" +
      '<linearGradient id="aeChampAreaGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#00f0ff" stop-opacity="0.28" />' +
      '<stop offset="100%" stop-color="#00f0ff" stop-opacity="0.01" />' +
      "</linearGradient>" +
      "</defs>" +
      gridLines +
      '<line x1="' +
      padLeft +
      '" y1="' +
      seedY.toFixed(1) +
      '" x2="' +
      (width - padRight) +
      '" y2="' +
      seedY.toFixed(1) +
      '" stroke="#f59e0b" stroke-width="1.5" stroke-dasharray="6 5" />' +
      '<text x="' +
      (width - padRight) +
      '" y="' +
      (seedY - 7).toFixed(1) +
      '" text-anchor="end" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="11">Hidden Backend 500 System Expectation Seed</text>' +
      '<path d="' +
      areaPath +
      '" fill="url(#aeChampAreaGrad)" />' +
      '<path class="ae-curve-path" d="' +
      linePath +
      '" fill="none" stroke="#00f0ff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" data-points="' +
      pointsStr +
      '" />' +
      nodesHtml +
      "</svg>" +
      "</div>"
    );
  }

  function computeOverallAllRounder() {
    var arenaSum = uiState.arenaFiveSum;
    var champPart = Math.round(uiState.championshipElo * 0.35 * 10) / 10;
    var academyPart = Math.round(uiState.memberAcademyElo * 0.5 * 10) / 10;
    var overall = Math.round((arenaSum + champPart + academyPart) * 10) / 10;
    return {
      arenaSum: arenaSum,
      champPart: champPart,
      academyPart: academyPart,
      overall: overall
    };
  }

  function renderCurveSection(spec) {
    var curve = spec.calibrationCurve;
    var pt = curve[uiState.selectedMilestoneIdx] || curve[curve.length - 1];
    var seedGap = pt.elo - 500;
    var overallInfo = computeOverallAllRounder();

    var stepBtns = curve
      .map(function (c, idx) {
        var active = idx === uiState.selectedMilestoneIdx ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-curve-btn="' +
          idx +
          '">' +
          global.AE_RENDER.esc(c.step + " (" + c.elo + ")") +
          "</button>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="championship-elo-curve">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">500 System Expectation Seed &amp; 35% World Cup Bonus</div>' +
      '<h2 class="ae-h2">Championship ELO Calibration Curve &amp; All-Rounder Formula</h2>' +
      '<p class="ae-prose">Visible Championship ELO begins at 0 and calibrates over Contests #1–#6 against a hidden 500 System Expectation Seed (expectation = Overall All-Rounder ELO + Championship ELO). Exactly 35% feeds Overall All-Rounder ELO.</p>' +
      "</div>" +
      '<div class="ae-panel" style="margin-bottom: 24px;">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px;">' +
      '<div class="ae-filter-options" id="ae-curve-btn-row">' +
      stepBtns +
      "</div>" +
      '<button type="button" class="ae-choice-btn" id="ae-replay-curve-btn">Replay SVG Draw</button>' +
      "</div>" +
      '<div id="ae-curve-svg-mount">' +
      buildCalibrationSvg(curve, uiState.selectedMilestoneIdx) +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-top: 18px;" id="ae-curve-inspector">' +
      '<div class="ae-elo-card">' +
      '<span class="ae-kicker">Selected Calibration Stage</span>' +
      '<h3 class="ae-h3">' +
      global.AE_RENDER.esc(pt.label) +
      "</h3>" +
      '<p class="ae-prose" style="font-size: 0.88rem;">' +
      global.AE_RENDER.esc(pt.note) +
      "</p>" +
      "</div>" +
      '<div class="ae-elo-card">' +
      '<span class="ae-kicker">35% Integration &amp; 500-Seed Delta</span>' +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Visible Championship ELO</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="champ-curve-elo" data-count-to="' +
      pt.elo +
      '">' +
      pt.elo +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">35% All-Rounder Contribution</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="champ-curve-part" data-count-to="' +
      (Math.round(pt.elo * 0.35 * 10) / 10) +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      (Math.round(pt.elo * 0.35 * 10) / 10) +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">vs 500 System Expectation Seed</span><span class="ae-blueprint-val ' +
      (seedGap >= 0 ? "ae-accent-cyan" : "ae-accent-amber") +
      '">' +
      (seedGap >= 0 ? "+" + seedGap + " above seed" : seedGap + " below seed") +
      "</span></li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" id="ae-allrounder-preview">' +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Top 128 Annual World Cup Seeding Formula Preview</div>' +
      '<h3 class="ae-h3" style="margin-bottom: 14px;">Overall = Sum of 5 Arena ELOs + 35% Championship ELO + 50% Member Academy ELO</h3>' +
      '<div class="ae-bento-3" style="margin-bottom: 18px;">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Sum of 5 Arena ELOs: <span class="mono ae-accent-cyan" id="ae-ar-sum-val">' +
      uiState.arenaFiveSum +
      "</span></div>" +
      '<input type="range" id="ae-ar-sum" min="2500" max="15000" step="100" value="' +
      uiState.arenaFiveSum +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Sum of 5 Arena ELOs" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Championship ELO (35%): <span class="mono ae-accent-amber" id="ae-ar-champ-val">' +
      uiState.championshipElo +
      "</span></div>" +
      '<input type="range" id="ae-ar-champ" min="0" max="1200" step="10" value="' +
      uiState.championshipElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Championship ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Member Academy ELO (50%): <span class="mono ae-accent-violet" id="ae-ar-acad-val">' +
      uiState.memberAcademyElo +
      "</span></div>" +
      '<input type="range" id="ae-ar-acad" min="0" max="2000" step="20" value="' +
      uiState.memberAcademyElo +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Member Academy ELO" />' +
      "</div>" +
      "</div>" +
      '<div class="ae-kpi-strip" style="margin-top: 0;" id="ae-allrounder-output">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums" data-count-key="champ-ar-sum" data-count-to="' +
      overallInfo.arenaSum +
      '">' +
      overallInfo.arenaSum +
      "</span>" +
      '<span class="ae-kpi-label">5 Core Arena Sum</span>' +
      '<span class="ae-kpi-sub">100% weight</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber" data-count-key="champ-ar-champ" data-count-to="' +
      overallInfo.champPart +
      '" data-count-decimals="1" data-count-prefix="+">+' +
      overallInfo.champPart +
      "</span>" +
      '<span class="ae-kpi-label">35% Championship Weight</span>' +
      '<span class="ae-kpi-sub">From isolated Championship ELO</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet" data-count-key="champ-ar-acad" data-count-to="' +
      overallInfo.academyPart +
      '" data-count-decimals="1" data-count-prefix="+">+' +
      overallInfo.academyPart +
      "</span>" +
      '<span class="ae-kpi-label">50% Academy Weight</span>' +
      '<span class="ae-kpi-sub">From Member Academy ELO</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan" data-count-key="champ-ar-overall" data-count-to="' +
      overallInfo.overall +
      '" data-count-decimals="1">' +
      overallInfo.overall +
      "</span>" +
      '<span class="ae-kpi-label">Overall All-Rounder ELO</span>' +
      '<span class="ae-kpi-sub">World Cup Top 128 Seeding Input</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function evaluateScoreCalculator(spec) {
    var cat =
      spec.categories.filter(function (c) {
        return c.id === uiState.calcCategoryId;
      })[0] || spec.categories[2];

    if (cat.id === "primary") {
      var solved = Math.max(0, Math.min(8, uiState.primarySolved));
      return {
        category: cat,
        numericScore: solved,
        maxScore: 8,
        scoreUnit: "Problems",
        proofValid: true,
        requiresProof: false,
        headlineScore: solved + " / 8 Problems",
        subHeadline: Math.round((solved / 8) * 100) + "% Auto-Graded Pure Integer Accuracy",
        rows: [
          { k: "Contest Duration & Room", v: "60 Minutes · Standalone Primary Room" },
          { k: "Input Mode", v: "100% Auto-Graded Pure Integer (Numeric Only)" },
          { k: "Correct Pure Integer Solves", v: solved + " / 8 problems" },
          { k: "Proof Upload / Grace", v: "None Required (Instant Auto-Grading)" }
        ]
      };
    }

    if (cat.id === "junior") {
      var num = Math.max(0, Math.min(8, uiState.juniorNumericSolved));
      var mcq = Math.max(0, Math.min(8 - num, uiState.juniorMcqSolved));
      var totalPts = num * 10 + mcq * 5;
      return {
        category: cat,
        numericScore: totalPts,
        maxScore: 80,
        scoreUnit: "pts",
        proofValid: true,
        requiresProof: false,
        headlineScore: totalPts + " / 80 pts",
        subHeadline: num + " Direct Numeric (10 pts) + " + mcq + " Unlocked 4-Option MCQ (5 pts)",
        rows: [
          { k: "Contest Duration & Room", v: "75 Minutes · Standalone Junior Room" },
          { k: "Direct Numeric Points", v: num + " × 10 pts = " + num * 10 + " pts" },
          { k: "Locked Numeric -> 4-Option MCQ", v: mcq + " × 5 pts = " + mcq * 5 + " pts" },
          { k: "Problems Solved / Attempted", v: num + mcq + " / 8 Problems · Zero Proof Upload" }
        ]
      };
    }

    var hNum = Math.max(0, Math.min(6, uiState.hybridNumericCheckpoints));
    var hMcq = Math.max(0, Math.min(6 - hNum, uiState.hybridMcqCheckpoints));
    var checkpointPts = hNum * 5 + hMcq * 3;
    var proofPts = Math.max(0, Math.min(42, uiState.hybridProofPoints));
    var maxTotal = 30 + 42;
    var validScript = uiState.hybridWatermarkVerified && uiState.hybridWithinGrace;
    var grandTotal = validScript ? checkpointPts + proofPts : checkpointPts;

    return {
      category: cat,
      numericScore: grandTotal,
      maxScore: maxTotal,
      scoreUnit: "pts",
      proofValid: validScript,
      requiresProof: true,
      headlineScore: grandTotal + " / " + maxTotal + " pts",
      subHeadline:
        checkpointPts +
        " Checkpoint pts (" +
        hNum +
        " Numeric × 5 + " +
        hMcq +
        " MCQ × 3) + " +
        (validScript ? proofPts : 0) +
        " Proof pts",
      rows: [
        { k: "Contest Duration & Room", v: cat.durationMinutes + " Minutes · Standalone " + cat.name.split(" ")[0] + " Room" },
        { k: "Numeric Checkpoints (5 pts)", v: hNum + " × 5 pts = " + hNum * 5 + " pts" },
        { k: "MCQ Checkpoints (3 pts)", v: hMcq + " × 3 pts = " + hMcq * 3 + " pts" },
        {
          k: "Handwritten Proof & QPRT-4",
          v: validScript
            ? proofPts + " / 42 pts ACCEPTED (ink @handle + 2m Grace OK)"
            : "REJECTED / LOCKED (Requires ink @handle watermark & 2-Min Grace)"
        }
      ]
    };
  }

  function renderCalculatorControls(spec) {
    var catBtns = spec.categories
      .map(function (c) {
        var active = uiState.calcCategoryId === c.id ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-calc-cat="' +
          c.id +
          '">' +
          global.AE_RENDER.esc(c.name.replace(" Category", "")) +
          "</button>"
        );
      })
      .join("");

    var bodyControls = "";
    if (uiState.calcCategoryId === "primary") {
      bodyControls =
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">Pure Integer Correct Solves (0–8): <span class="mono ae-accent-cyan" id="ae-calc-p-val">' +
        uiState.primarySolved +
        " / 8</span></div>" +
        '<input type="range" id="ae-calc-p-solved" min="0" max="8" step="1" value="' +
        uiState.primarySolved +
        '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Primary solved problems" />' +
        "</div>";
    } else if (uiState.calcCategoryId === "junior") {
      var remainingJ = 8 - uiState.juniorNumericSolved;
      var clampedMcqJ = Math.min(remainingJ, uiState.juniorMcqSolved);
      bodyControls =
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">Direct Numeric Solves (10 pts each): <span class="mono ae-accent-cyan" id="ae-calc-j-num-val">' +
        uiState.juniorNumericSolved +
        "</span></div>" +
        '<input type="range" id="ae-calc-j-num" min="0" max="8" step="1" value="' +
        uiState.juniorNumericSolved +
        '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Junior direct numeric solves" />' +
        "</div>" +
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">Unlocked 4-Option MCQ Solves (5 pts each, max ' +
        remainingJ +
        '): <span class="mono ae-accent-amber" id="ae-calc-j-mcq-val">' +
        clampedMcqJ +
        "</span></div>" +
        '<input type="range" id="ae-calc-j-mcq" min="0" max="' +
        remainingJ +
        '" step="1" value="' +
        clampedMcqJ +
        '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Junior MCQ solves" />' +
        "</div>";
    } else {
      var remainingH = 6 - uiState.hybridNumericCheckpoints;
      var clampedMcqH = Math.min(remainingH, uiState.hybridMcqCheckpoints);
      bodyControls =
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">Numeric Checkpoints (5 pts each): <span class="mono ae-accent-cyan" id="ae-calc-h-num-val">' +
        uiState.hybridNumericCheckpoints +
        "</span></div>" +
        '<input type="range" id="ae-calc-h-num" min="0" max="6" step="1" value="' +
        uiState.hybridNumericCheckpoints +
        '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Hybrid numeric checkpoints" />' +
        "</div>" +
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">MCQ Checkpoints (3 pts each, max ' +
        remainingH +
        '): <span class="mono ae-accent-amber" id="ae-calc-h-mcq-val">' +
        clampedMcqH +
        "</span></div>" +
        '<input type="range" id="ae-calc-h-mcq" min="0" max="' +
        remainingH +
        '" step="1" value="' +
        clampedMcqH +
        '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Hybrid MCQ checkpoints" />' +
        "</div>" +
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">Handwritten Proof Score (0–42 across 6 problems): <span class="mono ae-accent-violet" id="ae-calc-h-proof-val">' +
        uiState.hybridProofPoints +
        " pts</span></div>" +
        '<input type="range" id="ae-calc-h-proof" min="0" max="42" step="1" value="' +
        uiState.hybridProofPoints +
        '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Handwritten proof score" />' +
        "</div>" +
        '<div class="ae-filter-group">' +
        '<div class="ae-filter-label">Proof Compliance &amp; Grace Check</div>' +
        '<div class="ae-filter-options">' +
        '<button type="button" class="ae-choice-btn' +
        (uiState.hybridWatermarkVerified ? " is-active" : "") +
        '" id="ae-calc-watermark-btn">Ink @handle Watermark Verified</button>' +
        '<button type="button" class="ae-choice-btn' +
        (uiState.hybridWithinGrace ? " is-active" : "") +
        '" id="ae-calc-grace-btn">Within 2-Min Upload Grace Window</button>' +
        "</div>" +
        "</div>";
    }

    return (
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Select Standalone Academic Category</div>' +
      '<div class="ae-filter-options">' +
      catBtns +
      "</div>" +
      "</div>" +
      bodyControls
    );
  }

  function renderScoreCalculatorSection(spec) {
    var calc = evaluateScoreCalculator(spec);
    var rowsHtml = calc.rows
      .map(function (r) {
        return (
          '<li class="ae-blueprint-row"><span class="ae-blueprint-label">' +
          global.AE_RENDER.esc(r.k) +
          '</span><span class="ae-blueprint-val" style="font-size: 0.82rem;">' +
          global.AE_RENDER.esc(r.v) +
          "</span></li>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="championship-score-calculator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Hybrid Checkpoint &amp; Dual-Mode Score Calculator</h2>' +
      '<p class="ae-prose">Switch between Primary Pure Integer, Junior Dual-Mode Risk-Reward (10 vs 5 pts), and Secondary / Higher Secondary Hybrid Checkpoints (5 vs 3 pts) + handwritten ink @handle proof uploads.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky" id="ae-champ-calc-controls">' +
      renderCalculatorControls(spec) +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-champ-calc-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(calc.category.name) +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.4rem;">Calculated Contest Score</h3>' +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.5rem; font-weight: 700;">' +
      '<span data-count-key="champ-calc-num" data-count-to="' +
      calc.numericScore +
      '">' +
      calc.numericScore +
      "</span> / " +
      calc.maxScore +
      " " +
      global.AE_RENDER.esc(calc.scoreUnit) +
      "</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge("Rated · 35% Weight", "rated") +
      global.AE_RENDER.statusBadge(
        calc.requiresProof
          ? calc.proofValid
            ? "Eligible · QPRT-4 Proof OK"
            : "Proof Rejected · Missing Watermark/Grace"
          : "Auto-Graded Numeric",
        calc.requiresProof ? (calc.proofValid ? "eligible" : "strike") : "eligible"
      ) +
      global.AE_RENDER.statusBadge("COI Locked · Free Entry", "locked") +
      "</div>" +
      '<p class="ae-prose" style="margin-top: 12px; font-size: 0.9rem;">' +
      global.AE_RENDER.esc(calc.subHeadline) +
      "</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      rowsHtml +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Official ELO Settlement</span><span class="ae-blueprint-val ae-accent-amber" style="font-size: 0.8rem;">Updates ONLY after All Papers Passed</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Top-10 Finish Reward</span><span class="ae-blueprint-val ae-accent-violet" style="font-size: 0.8rem;">Stacking Medal (×N) + Printable Certificate</span></li>' +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateCurveInPlace(replaySvg) {
    var data = global.ARITHMO_DATA;
    if (!data) return;
    var spec = data.championshipsSpec;
    var curve = spec.calibrationCurve;
    var pt = curve[uiState.selectedMilestoneIdx] || curve[curve.length - 1];

    var btnRow = doc.getElementById("ae-curve-btn-row");
    if (btnRow) {
      var btns = btnRow.querySelectorAll("[data-curve-btn]");
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle(
          "is-active",
          parseInt(btns[i].getAttribute("data-curve-btn"), 10) === uiState.selectedMilestoneIdx
        );
      }
    }

    var svgMount = doc.getElementById("ae-curve-svg-mount");
    if (svgMount) {
      svgMount.innerHTML = buildCalibrationSvg(curve, uiState.selectedMilestoneIdx);
      if (!replaySvg) {
        var p = svgMount.querySelector(".ae-curve-path");
        if (p) p.style.animation = "none";
      }
      bindCurveNodes();
    }

    var inspector = doc.getElementById("ae-curve-inspector");
    if (inspector) {
      var seedGap = pt.elo - 500;
      inspector.innerHTML =
        '<div class="ae-elo-card">' +
        '<span class="ae-kicker">Selected Calibration Stage</span>' +
        '<h3 class="ae-h3">' +
        global.AE_RENDER.esc(pt.label) +
        "</h3>" +
        '<p class="ae-prose" style="font-size: 0.88rem;">' +
        global.AE_RENDER.esc(pt.note) +
        "</p>" +
        "</div>" +
        '<div class="ae-elo-card">' +
        '<span class="ae-kicker">35% Integration &amp; 500-Seed Delta</span>' +
        '<ul class="ae-blueprint-list">' +
        '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Visible Championship ELO</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="champ-curve-elo" data-count-to="' +
        pt.elo +
        '">' +
        pt.elo +
        "</span></li>" +
        '<li class="ae-blueprint-row"><span class="ae-blueprint-label">35% All-Rounder Contribution</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="champ-curve-part" data-count-to="' +
        (Math.round(pt.elo * 0.35 * 10) / 10) +
        '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
        Math.round(pt.elo * 0.35 * 10) / 10 +
        " pts</span></li>" +
        '<li class="ae-blueprint-row"><span class="ae-blueprint-label">vs 500 System Expectation Seed</span><span class="ae-blueprint-val ' +
        (seedGap >= 0 ? "ae-accent-cyan" : "ae-accent-amber") +
        '">' +
        (seedGap >= 0 ? "+" + seedGap + " above seed" : seedGap + " below seed") +
        "</span></li>" +
        "</ul>" +
        "</div>";
      global.AE_RENDER.animateNumbers(inspector);
    }
  }

  function updateAllRounderInPlace() {
    var out = computeOverallAllRounder();
    var sumVal = doc.getElementById("ae-ar-sum-val");
    if (sumVal) sumVal.textContent = String(uiState.arenaFiveSum);
    var cVal = doc.getElementById("ae-ar-champ-val");
    if (cVal) cVal.textContent = String(uiState.championshipElo);
    var aVal = doc.getElementById("ae-ar-acad-val");
    if (aVal) aVal.textContent = String(uiState.memberAcademyElo);

    var strip = doc.getElementById("ae-allrounder-output");
    if (strip) {
      strip.innerHTML =
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums" data-count-key="champ-ar-sum" data-count-to="' +
        out.arenaSum +
        '">' +
        out.arenaSum +
        "</span>" +
        '<span class="ae-kpi-label">5 Core Arena Sum</span>' +
        '<span class="ae-kpi-sub">100% weight</span>' +
        "</div>" +
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums ae-accent-amber" data-count-key="champ-ar-champ" data-count-to="' +
        out.champPart +
        '" data-count-decimals="1" data-count-prefix="+">+' +
        out.champPart +
        "</span>" +
        '<span class="ae-kpi-label">35% Championship Weight</span>' +
        '<span class="ae-kpi-sub">From isolated Championship ELO</span>' +
        "</div>" +
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums ae-accent-violet" data-count-key="champ-ar-acad" data-count-to="' +
        out.academyPart +
        '" data-count-decimals="1" data-count-prefix="+">+' +
        out.academyPart +
        "</span>" +
        '<span class="ae-kpi-label">50% Academy Weight</span>' +
        '<span class="ae-kpi-sub">From Member Academy ELO</span>' +
        "</div>" +
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums ae-accent-cyan" data-count-key="champ-ar-overall" data-count-to="' +
        out.overall +
        '" data-count-decimals="1">' +
        out.overall +
        "</span>" +
        '<span class="ae-kpi-label">Overall All-Rounder ELO</span>' +
        '<span class="ae-kpi-sub">World Cup Top 128 Seeding Input</span>' +
        "</div>";
      global.AE_RENDER.animateNumbers(strip);
    }
  }

  function updateCalculatorResultsOnly() {
    var data = global.ARITHMO_DATA;
    if (!data) return;
    var temp = doc.createElement("div");
    temp.innerHTML = renderScoreCalculatorSection(data.championshipsSpec);
    var nextRes = temp.querySelector("#ae-champ-calc-results");
    var curRes = doc.getElementById("ae-champ-calc-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      global.AE_RENDER.animateNumbers(curRes);
    }
  }

  function rebuildCalculatorControlsAndResults() {
    var data = global.ARITHMO_DATA;
    if (!data) return;
    var controlsMount = doc.getElementById("ae-champ-calc-controls");
    if (controlsMount) {
      controlsMount.innerHTML = renderCalculatorControls(data.championshipsSpec);
      bindCalculatorInputs();
    }
    updateCalculatorResultsOnly();
  }

  function bindCurveNodes() {
    var nodes = doc.querySelectorAll("[data-curve-idx]");
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].addEventListener("click", function () {
        uiState.selectedMilestoneIdx = parseInt(this.getAttribute("data-curve-idx"), 10) || 0;
        var curve = global.ARITHMO_DATA.championshipsSpec.calibrationCurve;
        uiState.championshipElo = curve[uiState.selectedMilestoneIdx].elo;
        var slider = doc.getElementById("ae-ar-champ");
        if (slider) slider.value = String(uiState.championshipElo);
        updateCurveInPlace(false);
        updateAllRounderInPlace();
      });
    }
  }

  function bindCalculatorInputs() {
    var catBtns = doc.querySelectorAll("[data-calc-cat]");
    for (var i = 0; i < catBtns.length; i++) {
      catBtns[i].addEventListener("click", function () {
        uiState.calcCategoryId = this.getAttribute("data-calc-cat") || "secondary";
        rebuildCalculatorControlsAndResults();
      });
    }

    var pSlider = doc.getElementById("ae-calc-p-solved");
    if (pSlider) {
      pSlider.addEventListener("input", function () {
        uiState.primarySolved = parseInt(this.value, 10) || 0;
        var lbl = doc.getElementById("ae-calc-p-val");
        if (lbl) lbl.textContent = uiState.primarySolved + " / 8";
        updateCalculatorResultsOnly();
      });
    }

    var jNum = doc.getElementById("ae-calc-j-num");
    if (jNum) {
      jNum.addEventListener("input", function () {
        uiState.juniorNumericSolved = parseInt(this.value, 10) || 0;
        if (uiState.juniorNumericSolved + uiState.juniorMcqSolved > 8) {
          uiState.juniorMcqSolved = 8 - uiState.juniorNumericSolved;
        }
        rebuildCalculatorControlsAndResults();
      });
    }

    var jMcq = doc.getElementById("ae-calc-j-mcq");
    if (jMcq) {
      jMcq.addEventListener("input", function () {
        uiState.juniorMcqSolved = parseInt(this.value, 10) || 0;
        var lbl = doc.getElementById("ae-calc-j-mcq-val");
        if (lbl) lbl.textContent = String(uiState.juniorMcqSolved);
        updateCalculatorResultsOnly();
      });
    }

    var hNum = doc.getElementById("ae-calc-h-num");
    if (hNum) {
      hNum.addEventListener("input", function () {
        uiState.hybridNumericCheckpoints = parseInt(this.value, 10) || 0;
        if (uiState.hybridNumericCheckpoints + uiState.hybridMcqCheckpoints > 6) {
          uiState.hybridMcqCheckpoints = 6 - uiState.hybridNumericCheckpoints;
        }
        rebuildCalculatorControlsAndResults();
      });
    }

    var hMcq = doc.getElementById("ae-calc-h-mcq");
    if (hMcq) {
      hMcq.addEventListener("input", function () {
        uiState.hybridMcqCheckpoints = parseInt(this.value, 10) || 0;
        var lbl = doc.getElementById("ae-calc-h-mcq-val");
        if (lbl) lbl.textContent = String(uiState.hybridMcqCheckpoints);
        updateCalculatorResultsOnly();
      });
    }

    var hProof = doc.getElementById("ae-calc-h-proof");
    if (hProof) {
      hProof.addEventListener("input", function () {
        uiState.hybridProofPoints = parseInt(this.value, 10) || 0;
        var lbl = doc.getElementById("ae-calc-h-proof-val");
        if (lbl) lbl.textContent = uiState.hybridProofPoints + " pts";
        updateCalculatorResultsOnly();
      });
    }

    var wmBtn = doc.getElementById("ae-calc-watermark-btn");
    if (wmBtn) {
      wmBtn.addEventListener("click", function () {
        uiState.hybridWatermarkVerified = !uiState.hybridWatermarkVerified;
        this.classList.toggle("is-active", uiState.hybridWatermarkVerified);
        updateCalculatorResultsOnly();
      });
    }

    var grBtn = doc.getElementById("ae-calc-grace-btn");
    if (grBtn) {
      grBtn.addEventListener("click", function () {
        uiState.hybridWithinGrace = !uiState.hybridWithinGrace;
        this.classList.toggle("is-active", uiState.hybridWithinGrace);
        updateCalculatorResultsOnly();
      });
    }
  }

  function bindEvents() {
    var btns = doc.querySelectorAll("[data-curve-btn]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () {
        uiState.selectedMilestoneIdx = parseInt(this.getAttribute("data-curve-btn"), 10) || 0;
        var curve = global.ARITHMO_DATA.championshipsSpec.calibrationCurve;
        uiState.championshipElo = curve[uiState.selectedMilestoneIdx].elo;
        var slider = doc.getElementById("ae-ar-champ");
        if (slider) slider.value = String(uiState.championshipElo);
        updateCurveInPlace(false);
        updateAllRounderInPlace();
      });
    }

    var replayBtn = doc.getElementById("ae-replay-curve-btn");
    if (replayBtn) {
      replayBtn.addEventListener("click", function () {
        updateCurveInPlace(true);
      });
    }

    var sumSlider = doc.getElementById("ae-ar-sum");
    if (sumSlider) {
      sumSlider.addEventListener("input", function () {
        uiState.arenaFiveSum = parseInt(this.value, 10) || 2500;
        updateAllRounderInPlace();
      });
    }

    var champSlider = doc.getElementById("ae-ar-champ");
    if (champSlider) {
      champSlider.addEventListener("input", function () {
        uiState.championshipElo = parseInt(this.value, 10) || 0;
        updateAllRounderInPlace();
      });
    }

    var acadSlider = doc.getElementById("ae-ar-acad");
    if (acadSlider) {
      acadSlider.addEventListener("input", function () {
        uiState.memberAcademyElo = parseInt(this.value, 10) || 0;
        updateAllRounderInPlace();
      });
    }

    bindCurveNodes();
    bindCalculatorInputs();
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/championships/" && Boolean(doc.getElementById("contest-championships-app"));
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-championships-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.championshipsSpec;
    root.innerHTML =
      renderHeroSection(spec) +
      renderCategoriesSection(spec) +
      renderIntegritySection(spec) +
      renderCurveSection(spec) +
      renderScoreCalculatorSection(spec);

    bindEvents();
  }

  if (isExpectedPage()) {
    if (doc.readyState === "loading") {
      doc.addEventListener("DOMContentLoaded", renderPage);
    } else {
      renderPage();
    }
  }
})(window, document);
