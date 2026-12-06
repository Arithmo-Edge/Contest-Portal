/**
 * Arithmo-Edge: 07. National & Seasonal Championships — BdMO Warm-Up & Championship ELO
 * Dynamic specification renderer, Animated SVG 500-Baseline Calibration Curve & Hybrid Score Calculator
 */
(function (global, doc) {
  "use strict";

  var uiState = {
    selectedMilestoneIdx: 5,
    arenaFiveSum: 1500,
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
      '<a class="ae-btn ae-btn--primary" href="#championship-elo-curve">Inspect 500-Baseline Curve</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#championship-score-calculator">Open Hybrid Score Calculator</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "championships.hero",
        svgType: "matrix",
        accent: "amber",
        ariaLabel: "National Championships 500-Baseline Provisional Calibration Preview",
        alt: "Golden and neon emerald championship trophy geometry",
        liveLabel: "BDMO WARM-UP · DEC 21–22",
        tag: "SEED 0 · 0.075× WEIGHT",
        stats: [
          { label: "Divisions", value: "4 Standalone", accent: "amber" },
          { label: "Provisional", value: "0 -> 500+ (6 Rounds)", accent: "green" },
          { label: "Awards", value: "Top 10 Medals", accent: "cyan" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Championship Key Figures">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">4</span>' +
      '<span class="ae-kpi-label">Standalone Grade Categories</span>' +
      '<span class="ae-kpi-sub">Primary through Higher Secondary (Grades 3–12)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">Seed 0</span>' +
      '<span class="ae-kpi-label">500 Provisional First 6 Contests</span>' +
      '<span class="ae-kpi-sub">Reverts to standard deltas at 500+ or 6 contests</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">0.075×</span>' +
      '<span class="ae-kpi-label">TRK-16 All-Rounder Weight</span>' +
      '<span class="ae-kpi-sub">Feeds RMS TRK-16 Top 128 World Cup seeding</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">Top 10</span>' +
      '<span class="ae-kpi-label">Medals &amp; Digital Certificates</span>' +
      '<span class="ae-kpi-sub">Stacking (×N) + Verified Printable PDFs</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Inaugural Championship",
        title: ev.name,
        ariaLabel: "Inaugural BdMO Warm-Up Blueprint",
        badge: "SPEC 07",
        rows: [
          { label: "Event Window", value: ev.dates, accent: "amber" },
          { label: "Entry Fee", value: ev.entryFee + " (All Students)", accent: "cyan" },
          { label: "Academic Divisions", value: "4 Standalone Rooms (No Shared Dropdown)" },
          { label: "Security & Gate", value: "QPRT-4 -> All Papers Passed" },
          { label: "Top-10 Awards", value: "Medals (×N) + Printable Certificates", accent: "violet" },
          { label: "Participant Badge", value: ev.badge },
          { label: "December Scope", value: "V2.1+ · Mixed & Seasonal Only (No #01–#04)" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderCategoriesSection(spec) {
    var catIcons = ["spark", "velocity", "proof", "trophy"];
    var cardsHtml = spec.categories
      .map(function (c, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "championships.cat." + idx,
            iconKey: catIcons[idx % catIcons.length],
            badge: "Standalone 0" + (idx + 1),
            tag: c.durationMinutes + "m · " + c.problems + "P",
            alt: c.name + " banner",
            compact: true
          }) +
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
    var intIcons = ["shield", "lock", "trophy", "elo"];
    var cards = spec.integrityAndAwards
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: intIcons[idx % intIcons.length],
            kicker: "Governance Gate 0" + (idx + 1),
            title: item.label,
            accent: "amber"
          }) +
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
          (isActive ? "#f59e0b" : "#00ff88") +
          '" stroke="#060913" stroke-width="2.5" />' +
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
      '" role="img" aria-label="Championship ELO 500-Baseline Provisional Calibration Curve from Seed 0 to 564 across Pre-Round through Contest 6">' +
      "<defs>" +
      '<linearGradient id="aeChampAreaGrad" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0%" stop-color="#00ff88" stop-opacity="0.32" />' +
      '<stop offset="100%" stop-color="#00ff88" stop-opacity="0.01" />' +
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
      '" text-anchor="end" fill="#f59e0b" font-family="JetBrains Mono, monospace" font-size="11">500-Baseline Provisional Calibration Target (First 6 Contests)</text>' +
      '<path d="' +
      areaPath +
      '" fill="url(#aeChampAreaGrad)" />' +
      '<path class="ae-curve-path" d="' +
      linePath +
      '" fill="none" stroke="#00ff88" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" data-points="' +
      pointsStr +
      '" />' +
      nodesHtml +
      "</svg>" +
      "</div>"
    );
  }

  function computeOverallAllRounder() {
    var rmsPart = Math.max(0, uiState.arenaFiveSum - 60);
    var champPart = Math.round(uiState.championshipElo * 0.075 * 100) / 100;
    var academyPart = Math.round(uiState.memberAcademyElo * 0.075 * 100) / 100;
    var overall = Math.round((240 + rmsPart + 0.075 * (uiState.championshipElo + uiState.memberAcademyElo)) * 100) / 100;
    return {
      rmsBaseTotal: Math.round((240 + rmsPart) * 100) / 100,
      rmsPart: rmsPart,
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
      '<div class="ae-kicker">Seed 0 · 500-Baseline Provisional Calibration (First 6 Contests) &amp; 0.075× Weight</div>' +
      '<h2 class="ae-h2">Championship ELO Calibration Curve &amp; RMS All-Rounder Formula</h2>' +
      '<p class="ae-prose">Actual TRK-17 Championship ELO starting seed is 0 (non-monotonic), while the backend applies a Codeforces-style 500-baseline provisional calibration for the first 6 contests (reverting to standard rating deltas at 500+ or after 6 contests). Exactly 0.075&times; integrates into TRK-16 Overall All-Rounder ELO.</p>' +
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
      global.AE_RENDER.renderCardSideHeader({
        iconKey: "curve",
        kicker: "Selected Calibration Stage",
        title: pt.label,
        accent: "amber"
      }) +
      '<p class="ae-prose" style="font-size: 0.88rem;">' +
      global.AE_RENDER.esc(pt.note) +
      "</p>" +
      "</div>" +
      '<div class="ae-elo-card">' +
      global.AE_RENDER.renderCardSideHeader({
        iconKey: "elo",
        kicker: "0.075× Integration & 500-Baseline Delta",
        title: "All-Rounder Telemetry",
        accent: "cyan"
      }) +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">TRK-17 Championship ELO</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="champ-curve-elo" data-count-to="' +
      pt.elo +
      '">' +
      pt.elo +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">0.075× All-Rounder Contribution</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="champ-curve-part" data-count-to="' +
      (Math.round(pt.elo * 0.075 * 100) / 100) +
      '" data-count-decimals="2" data-count-prefix="+" data-count-suffix=" pts">+' +
      (Math.round(pt.elo * 0.075 * 100) / 100) +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">vs 500 Provisional Threshold</span><span class="ae-blueprint-val ' +
      (seedGap >= 0 ? "ae-accent-cyan" : "ae-accent-amber") +
      '">' +
      (seedGap >= 0 ? "+" + seedGap + " (Reverted to standard deltas)" : seedGap + " below 500 provisional threshold") +
      "</span></li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" id="ae-allrounder-preview">' +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Top 128 Annual World Cup Seeding Formula Preview</div>' +
      '<h3 class="ae-h3" style="margin-bottom: 14px;">TRK-16 = round(240 + sqrt(sum(max(0, Arena_i - 60)^2)/5) + 0.075 × (Championship + Active Academy), 2)</h3>' +
      '<div class="ae-bento-3" style="margin-bottom: 18px;">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Weighted (70/30) Arena RMS ELO: <span class="mono ae-accent-cyan" id="ae-ar-sum-val">' +
      uiState.arenaFiveSum +
      "</span></div>" +
      '<input type="range" id="ae-ar-sum" min="60" max="3200" step="20" value="' +
      uiState.arenaFiveSum +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Weighted Arena RMS ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Championship ELO (0.075&times;): <span class="mono ae-accent-amber" id="ae-ar-champ-val">' +
      uiState.championshipElo +
      "</span></div>" +
      '<input type="range" id="ae-ar-champ" min="0" max="1200" step="10" value="' +
      uiState.championshipElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Championship ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Active Member Academy (0.075&times;): <span class="mono ae-accent-violet" id="ae-ar-acad-val">' +
      uiState.memberAcademyElo +
      "</span></div>" +
      '<input type="range" id="ae-ar-acad" min="0" max="2000" step="20" value="' +
      uiState.memberAcademyElo +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Active Member Academy ELO" />' +
      "</div>" +
      "</div>" +
      '<div class="ae-kpi-strip" style="margin-top: 0;" id="ae-allrounder-output">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums" data-count-key="champ-ar-sum" data-count-to="' +
      overallInfo.rmsBaseTotal +
      '">' +
      overallInfo.rmsBaseTotal +
      "</span>" +
      '<span class="ae-kpi-label">240 Base + Arena RMS</span>' +
      '<span class="ae-kpi-sub">240.00 seed + RMS above 60 (' +
      overallInfo.rmsPart +
      ")</span>" +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber" data-count-key="champ-ar-champ" data-count-to="' +
      overallInfo.champPart +
      '" data-count-decimals="2" data-count-prefix="+">+' +
      overallInfo.champPart +
      "</span>" +
      '<span class="ae-kpi-label">0.075× Championship</span>' +
      '<span class="ae-kpi-sub">From TRK-17 Championship ELO</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet" data-count-key="champ-ar-acad" data-count-to="' +
      overallInfo.academyPart +
      '" data-count-decimals="2" data-count-prefix="+">+' +
      overallInfo.academyPart +
      "</span>" +
      '<span class="ae-kpi-label">0.075× Active Academy</span>' +
      '<span class="ae-kpi-sub">Freezes immediately on leave/removal</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan" data-count-key="champ-ar-overall" data-count-to="' +
      overallInfo.overall +
      '" data-count-decimals="2">' +
      overallInfo.overall +
      "</span>" +
      '<span class="ae-kpi-label">TRK-16 All-Rounder ELO</span>' +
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
        '<div class="ae-sim-btn-grid">' +
        '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
        (uiState.hybridWatermarkVerified ? " is-active" : "") +
        '" id="ae-calc-watermark-btn">Ink @handle Watermark Verified</button>' +
        '<button type="button" class="ae-choice-btn ae-sim-btn--amber' +
        (uiState.hybridWithinGrace ? " is-active" : "") +
        '" id="ae-calc-grace-btn">Within 2-Min Upload Grace Window</button>' +
        "</div>" +
        "</div>";
    }

    return (
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Select Standalone Academic Category</div>' +
      '<div class="ae-sim-btn-grid">' +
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
      global.AE_RENDER.statusBadge("Rated · 0.075× TRK-16 Weight", "rated") +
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
        global.AE_RENDER.renderCardSideHeader({
          iconKey: "curve",
          kicker: "Selected Calibration Stage",
          title: pt.label,
          accent: "amber"
        }) +
        '<p class="ae-prose" style="font-size: 0.88rem;">' +
        global.AE_RENDER.esc(pt.note) +
        "</p>" +
        "</div>" +
        '<div class="ae-elo-card">' +
        global.AE_RENDER.renderCardSideHeader({
          iconKey: "elo",
          kicker: "0.075× Integration & 500-Baseline Delta",
          title: "All-Rounder Telemetry",
          accent: "cyan"
        }) +
        '<ul class="ae-blueprint-list">' +
        '<li class="ae-blueprint-row"><span class="ae-blueprint-label">TRK-17 Championship ELO</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="champ-curve-elo" data-count-to="' +
        pt.elo +
        '">' +
        pt.elo +
        "</span></li>" +
        '<li class="ae-blueprint-row"><span class="ae-blueprint-label">0.075× All-Rounder Contribution</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="champ-curve-part" data-count-to="' +
        (Math.round(pt.elo * 0.075 * 100) / 100) +
        '" data-count-decimals="2" data-count-prefix="+" data-count-suffix=" pts">+' +
        Math.round(pt.elo * 0.075 * 100) / 100 +
        " pts</span></li>" +
        '<li class="ae-blueprint-row"><span class="ae-blueprint-label">vs 500 Provisional Threshold</span><span class="ae-blueprint-val ' +
        (seedGap >= 0 ? "ae-accent-cyan" : "ae-accent-amber") +
        '">' +
        (seedGap >= 0 ? "+" + seedGap + " (Reverted to standard deltas)" : seedGap + " below 500 provisional threshold") +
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
        out.rmsBaseTotal +
        '">' +
        out.rmsBaseTotal +
        "</span>" +
        '<span class="ae-kpi-label">240 Base + Arena RMS</span>' +
        '<span class="ae-kpi-sub">240.00 seed + RMS above 60 (' +
        out.rmsPart +
        ")</span>" +
        "</div>" +
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums ae-accent-amber" data-count-key="champ-ar-champ" data-count-to="' +
        out.champPart +
        '" data-count-decimals="2" data-count-prefix="+">+' +
        out.champPart +
        "</span>" +
        '<span class="ae-kpi-label">0.075× Championship</span>' +
        '<span class="ae-kpi-sub">From TRK-17 Championship ELO</span>' +
        "</div>" +
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums ae-accent-violet" data-count-key="champ-ar-acad" data-count-to="' +
        out.academyPart +
        '" data-count-decimals="2" data-count-prefix="+">+' +
        out.academyPart +
        "</span>" +
        '<span class="ae-kpi-label">0.075× Active Academy</span>' +
        '<span class="ae-kpi-sub">Freezes immediately on leave/removal</span>' +
        "</div>" +
        '<div class="ae-kpi-cell">' +
        '<span class="ae-kpi-num tabular-nums ae-accent-cyan" data-count-key="champ-ar-overall" data-count-to="' +
        out.overall +
        '" data-count-decimals="2">' +
        out.overall +
        "</span>" +
        '<span class="ae-kpi-label">TRK-16 All-Rounder ELO</span>' +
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
        uiState.arenaFiveSum = parseInt(this.value, 10) || 60;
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

  function renderChampionshipsTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "championships-workflow",
      kicker: "Seasonal & National Protocol",
      heading: "4-Category Championship Lifecycle & Sequential All-Papers Ratification",
      intro: "Championship ELO (Track 17) unlocks and updates only after every standalone room clears watermark, grace-window, and multi-paper audit verification.",
      steps: [
        {
          step: "01",
          phase: "Room Isolation",
          badge: "4 Categories",
          title: "Enter Standalone Academic Room",
          detail: "Primary, Junior, Secondary, and Higher Secondary compete in strictly separated rooms tailored to their age/curriculum grading format.",
          iconKey: "shield",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Hybrid Scoring",
          badge: "5 / 3 + Proof",
          title: "Numeric Checkpoints, MCQ Fallback & Ink Proofs",
          detail: "Primary runs pure integer; Junior mixes 10pt numeric / 5pt MCQ; Secondary & Higher Secondary pair 5pt/3pt checkpoints with 42pt handwritten proofs.",
          iconKey: "proof",
          accent: "amber"
        },
        {
          step: "03",
          phase: "2-Min Grace",
          badge: "QPRT-4 Watermark",
          title: "Verify Handwritten Ink @handle & Grace Window",
          detail: "Every uploaded proof sheet must carry a physical ink @handle watermark and clear submission within the 2-minute post-clock grace period.",
          iconKey: "clock",
          accent: "green"
        },
        {
          step: "04",
          phase: "All-Papers Lock",
          badge: "0.075× Track 17",
          title: "Settle Track 17 ELO & Stacking Medals",
          detail: "Rating updates trigger strictly after All Papers Passed; Top-10 finishers collect stacking Medal (×N) badges and printable certificates.",
          iconKey: "trophy",
          accent: "violet"
        }
      ]
    });
  }

  function renderChampionshipsDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "championships-deep-dive",
      kicker: "Scoring & Calibration Design",
      heading: "Deep-Dive: 500-Baseline Provisional Calibration & Dual-Mode Risk-Reward",
      cards: [
        {
          imageKey: "championships.deep.0",
          iconKey: "curve",
          kicker: "Provisional Calibration",
          tag: "Seed 0 (500 Provisional)",
          title: "Why Championship ELO Starts at 0 With 500-Baseline Provisional Calibration",
          detail: "Track 17 actual starting seed is 0 (non-monotonic), while the backend applies a Codeforces-style 500-baseline provisional calibration for the first 6 contests—reverting to standard deltas once a solver crosses 500+ or completes 6 contests.",
          bullets: [
            "0.075× of Track 17 feeds directly into RMS TRK-16 Overall All-Rounder ELO",
            "Updates wait until every paper across all rooms is audited",
            "100% Free Entry with zero ticket barriers"
          ],
          diagram: "curve-mini",
          accent: "amber"
        },
        {
          imageKey: "championships.deep.1",
          iconKey: "proof",
          kicker: "Checkpoint Economics",
          tag: "10/5 & 5/3 Splits",
          title: "Why Hybrid Checkpoints & Watermarked Proofs Stop Guesswork",
          detail: "Secondary and Higher Secondary rooms split points between verifiable numeric/MCQ checkpoints (30 pts max) and deep proof grading (42 pts max) requiring ink @handle telemetry.",
          bullets: [
            "Missing ink @handle zeroes the 42-pt proof segment automatically",
            "Primary & Junior stay 100% auto-graded for rapid results",
            "Top-10 stacking medals track multi-season dominance"
          ],
          diagram: "pipeline-steps",
          accent: "cyan"
        }
      ]
    });
  }

  function renderChampionshipsFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "championships-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "National & Seasonal Championships Edge-Cases",
      items: [
        {
          tag: "2-Min Grace",
          question: "What happens if my handwritten proof uploads 20 seconds after the 2-minute grace window closes?",
          answer: "Late uploads past the 2-minute post-clock grace window—or pages missing the physical ink @handle watermark—are rejected on the 42-pt proof portion while preserving valid auto-graded checkpoints."
        },
        {
          tag: "All Papers",
          question: "Why does my Track 17 Championship ELO stay pending after Primary results are already posted?",
          answer: "Official Championship ELO settlement waits until all four standalone categories (Primary, Junior, Secondary, and Higher Secondary) complete proof grading and appeals so global expectation calibration stays consistent."
        },
        {
          tag: "Stacking Medals",
          question: "Do Top-10 Stacking Medals carry across different seasonal cycles?",
          answer: "Yes. Every Top-10 finish across National and Seasonal Championships increments your permanent Medal (×N) counter alongside downloadable cryptographic certificates."
        },
        {
          tag: "Dec Rollout",
          question: "Do isolated single-subject domain arenas run during December alongside BdMO Warm-Up?",
          answer: "No. Following the Dec 20 (V2.0) unlock of Expert Mode and Portal #10 Arithmo Forge, the Dec 21–22 BdMO Special Warm-Up Championship and the rest of December run strictly Mixed Olympiad (#05) and seasonal formats; #01–#04 domain arenas unlock sequentially Mid-Jan–Mar 2027."
        }
      ]
    });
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
      renderScoreCalculatorSection(spec) +
      renderChampionshipsTimelineSection() +
      renderChampionshipsDeepDiveSection() +
      renderChampionshipsFaqSection();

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
