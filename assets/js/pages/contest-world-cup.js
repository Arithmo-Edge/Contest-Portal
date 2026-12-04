/**
 * Arithmo-Edge: 09. Annual World Cup — Top 128 Global Elimination Championship
 * Dynamic specification renderer & Interactive 128 -> 4 Progression Explorer & Qualification Simulator
 */
(function (global, doc) {
  "use strict";

  var uiState = {
    selectedRound: 1,
    ntElo: 1850,
    algElo: 1780,
    geoElo: 1720,
    combElo: 1810,
    mixElo: 1760,
    champElo: 564,
    academyElo: 920,
    cutoffThreshold: 9200
  };

  function computeQualificationStats() {
    var arenaSum =
      uiState.ntElo +
      uiState.algElo +
      uiState.geoElo +
      uiState.combElo +
      uiState.mixElo;
    var champWeighted = Math.round(uiState.champElo * 0.35 * 10) / 10;
    var academyWeighted = Math.round(uiState.academyElo * 0.5 * 10) / 10;
    var overallAllRounder = Math.round((arenaSum + champWeighted + academyWeighted) * 10) / 10;
    var delta = Math.round((overallAllRounder - uiState.cutoffThreshold) * 10) / 10;
    var qualified = overallAllRounder >= uiState.cutoffThreshold;

    return {
      arenaSum: arenaSum,
      champWeighted: champWeighted,
      academyWeighted: academyWeighted,
      overallAllRounder: overallAllRounder,
      delta: delta,
      qualified: qualified
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 09 · Premier Annual Global Elimination</div>' +
      '<h1 class="ae-h1">09. Annual World Cup — Top 128 Global Elimination Championship</h1>' +
      '<p class="ae-lead">' +
      "At the end of the competitive year, the Top 128 solvers on the Overall All-Rounder ELO leaderboard " +
      "(Sum of 5 Arena ELOs + 35% Championship ELO + 50% Member Academy ELO) enter a single open zero-segment " +
      "halving bracket (128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4) with 100% Free entry." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>Top 128 Qualifiers (100% Free)</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Zero Segments (Open Bracket)</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Expert Mode Hybrid Rigor</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Top 8 Printable Certificates</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#world-cup-explorer">Launch 128 &rarr; 4 Explorer &amp; Qualifier</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#world-cup-funnel">Inspect 6-Round Halving Funnel</a>' +
      "</div>" +
      "</div>" +
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Annual World Cup Parameters">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Flagship Tournament Blueprint</div>' +
      '<h2 class="ae-h3">World Cup Architecture</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Qualification Pool</span><span class="ae-blueprint-val ae-accent-amber">Top 128 Overall All-Rounder ELO</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Entry Fee</span><span class="ae-blueprint-val ae-accent-cyan">100% Free for All 128 Qualifiers</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Divisions / Segments</span><span class="ae-blueprint-val">Zero Segments (Single Open Field)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Elimination Format</span><span class="ae-blueprint-val ae-accent-violet">50% Halving (128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; 4)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">ELO Integration</span><span class="ae-blueprint-val">Direct Overall All-Rounder Updates</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Prizes &amp; Prestige</span><span class="ae-blueprint-val">Finalist Medal (128) · PDF Certs (Top 8)</span></li>' +
      "</ul>" +
      "</aside>" +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Annual World Cup Key Metrics">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">128</span>' +
      '<span class="ae-kpi-label">Annual Global Qualifiers</span>' +
      '<span class="ae-kpi-sub">World Cup Finalist Medal unlocked by all</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">6 Rounds</span>' +
      '<span class="ae-kpi-label">Exact 50% Halving Funnel</span>' +
      '<span class="ae-kpi-sub">128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">Top 8</span>' +
      '<span class="ae-kpi-label">Verified Digital Certificates</span>' +
      '<span class="ae-kpi-sub">Quarter-Finalists + Podium Medals (×N)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">100% Free</span>' +
      '<span class="ae-kpi-label">Direct All-Rounder Impact</span>' +
      '<span class="ae-kpi-sub">Round ELO feeds Overall All-Rounder ELO</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderQualificationAndAwardsSection(spec) {
    var cards = spec.qualificationAndAwards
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
      '<section class="ae-section" id="world-cup-qualification">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Seeding, Open Field &amp; Prestige</div>' +
      '<h2 class="ae-h2">Top 128 Qualification, Direct All-Rounder Updates &amp; Prestige Medals</h2>' +
      '<p class="ae-prose">Every aspect of World Cup entry, rating updates, and achievement unlocking connects directly to the global Overall All-Rounder ecosystem.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderEliminationFunnelSection(spec) {
    var rows = spec.eliminationStages
      .map(function (st) {
        var isQuarterOrBetter = st.advancing <= 8;
        var survivalPct = Math.round((st.advancing / 128) * 1000) / 10;
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(st.name) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          st.entrants +
          " Solvers</td>" +
          '<td class="mono ' +
          (isQuarterOrBetter ? "ae-accent-amber" : "ae-accent-violet") +
          '">' +
          global.AE_RENDER.esc(st.advancementText) +
          "</td>" +
          '<td class="mono">' +
          survivalPct +
          "% of 128 Field</td>" +
          "<td>" +
          global.AE_RENDER.esc(st.difficultyNote) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    var stageCards = spec.eliminationStages
      .map(function (st) {
        var accent = st.round >= 4 ? "ae-accent-amber" : "ae-accent-cyan";
        return (
          '<article class="ae-elo-card">' +
          '<div class="ae-finder-result-head">' +
          '<span class="mono ' +
          accent +
          '" style="font-size: 0.82rem;">' +
          global.AE_RENDER.esc(st.code + " · " + st.entrants + " -> " + (st.round === 6 ? "Champion" : st.advancing)) +
          "</span>" +
          '<span class="mono" style="font-size: 0.78rem; color: var(--text-muted);">' +
          st.eliminated +
          " Eliminated</span>" +
          "</div>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(st.name) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.86rem;">' +
          global.AE_RENDER.esc(st.difficultyNote) +
          ".</p>" +
          '<div class="mono" style="font-size: 0.8rem; color: var(--text-primary);">' +
          global.AE_RENDER.esc(st.advancementText + " · " + st.rewardMilestone) +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="world-cup-funnel">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">6-Stage Progressive Halving Elimination</div>' +
      '<h2 class="ae-h2">128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4 Elimination Funnel</h2>' +
      '<p class="ae-prose">Every World Cup round cuts the remaining field in half with zero rating segments, scaling problem counts, time limits, and Olympiad depth at every step.</p>' +
      "</div>" +
      '<div class="ae-bento-3" style="margin-bottom: 24px;">' +
      stageCards +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Championship Stage</th>' +
      '<th scope="col">Field Size</th>' +
      '<th scope="col">Advancement Cutoff</th>' +
      '<th scope="col">Cumulative Survival</th>' +
      '<th scope="col">Dynamic Difficulty Escalation</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      rows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderHybridMechanicsSection(spec) {
    var cards = spec.hybridMechanics
      .map(function (m) {
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(m.label) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(m.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="world-cup-mechanics">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Expert Mode Rigor · Full Hybrid Enforcement</div>' +
      '<h2 class="ae-h2">Checkpoints, Proofs, Overtime Loops &amp; Room-Based Peer Hacking</h2>' +
      '<p class="ae-prose">Styled after Expert Mode rigor, every Annual World Cup round pairs multi-stage mathematical proof writing with post-round adversarial verification.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderExplorerAndSimulatorSection(spec) {
    var st =
      spec.eliminationStages.filter(function (item) {
        return item.round === uiState.selectedRound;
      })[0] || spec.eliminationStages[0];

    var qual = computeQualificationStats();

    var stageOptions = spec.eliminationStages.map(function (item) {
      return {
        value: String(item.round),
        label: item.code + " (" + item.entrants + " -> " + (item.round === 6 ? "4" : item.advancing) + ")"
      };
    });
    var stageSelectHtml = global.AE_RENDER.renderSelect(
      "ae-wc-round-select",
      "",
      stageOptions,
      String(uiState.selectedRound),
      "Elimination Round"
    );

    var barWidthPct = Math.round((st.entrants / 128) * 100);
    var advBarPct = Math.round((st.advancing / 128) * 100);

    return (
      '<section class="ae-section" id="world-cup-explorer">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Annual World Cup 128 &rarr; 4 Progression Explorer &amp; Qualification Simulator</h2>' +
      '<p class="ae-prose">Inspect any of the 6 halving elimination rounds and dial your 5 Core Arena ELOs, Championship ELO (35%), and Member Academy ELO (50%) to check your Overall All-Rounder standing against Top 128 qualification.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-wc-round-select">1. Select Elimination Round (128 &rarr; Final 4)</label>' +
      stageSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. 5 Core Arena ELOs (Sum: <span class="mono ae-accent-cyan" id="ae-wc-arena-sum">' +
      qual.arenaSum +
      "</span>)</div>" +
      '<div class="ae-grid-2x2" style="gap: 10px;">' +
      '<div><div class="ae-spec-key">#01 NT: <span id="ae-wc-nt-val">' +
      uiState.ntElo +
      '</span></div><input type="range" id="ae-wc-nt" min="500" max="3200" step="25" value="' +
      uiState.ntElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Number Theory ELO" /></div>' +
      '<div><div class="ae-spec-key">#02 Alg: <span id="ae-wc-alg-val">' +
      uiState.algElo +
      '</span></div><input type="range" id="ae-wc-alg" min="500" max="3200" step="25" value="' +
      uiState.algElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Algebra ELO" /></div>' +
      '<div><div class="ae-spec-key">#03 Geo: <span id="ae-wc-geo-val">' +
      uiState.geoElo +
      '</span></div><input type="range" id="ae-wc-geo" min="500" max="3200" step="25" value="' +
      uiState.geoElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Geometry ELO" /></div>' +
      '<div><div class="ae-spec-key">#04 Comb: <span id="ae-wc-comb-val">' +
      uiState.combElo +
      '</span></div><input type="range" id="ae-wc-comb" min="500" max="3200" step="25" value="' +
      uiState.combElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Combinatorics ELO" /></div>' +
      "</div>" +
      '<div style="margin-top: 6px;"><div class="ae-spec-key">#05 Mixed Olympiad: <span id="ae-wc-mix-val">' +
      uiState.mixElo +
      '</span></div><input type="range" id="ae-wc-mix" min="500" max="3200" step="25" value="' +
      uiState.mixElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Mixed Mathematical Olympiad ELO" /></div>' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Championship ELO (35%): <span class="mono ae-accent-amber" id="ae-wc-champ-val">' +
      uiState.champElo +
      '</span> · Member Academy ELO (50%): <span class="mono ae-accent-violet" id="ae-wc-acad-val">' +
      uiState.academyElo +
      "</span></div>" +
      '<input type="range" id="ae-wc-champ" min="0" max="1200" step="10" value="' +
      uiState.champElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Championship ELO" />' +
      '<input type="range" id="ae-wc-acad" min="0" max="2000" step="20" value="' +
      uiState.academyElo +
      '" style="width: 100%; accent-color: var(--accent-violet); margin-top: 6px;" aria-label="Member Academy ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. Benchmark Top-128 Cutoff Simulation: <span class="mono" id="ae-wc-cut-val">' +
      uiState.cutoffThreshold +
      " Overall ELO</span></div>" +
      '<input type="range" id="ae-wc-cut" min="6000" max="14000" step="100" value="' +
      uiState.cutoffThreshold +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Benchmark Top 128 Qualification Cutoff" />' +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-wc-results">' +
      '<div style="padding-bottom: 16px; border-bottom: 1px solid var(--border-hairline);">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px;">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc("Stage " + st.round + " of 6 · Open Zero-Segment Bracket") +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.38rem;">' +
      global.AE_RENDER.esc(st.name) +
      "</h3>" +
      "</div>" +
      '<div class="mono ae-accent-amber" style="font-size: 1.25rem; font-weight: 700;">' +
      global.AE_RENDER.esc(st.advancementText) +
      "</div>" +
      "</div>" +
      '<div style="margin-top: 14px;">' +
      '<div style="display: flex; justify-content: space-between; font-size: 0.78rem; color: var(--text-muted); margin-bottom: 6px;">' +
      "<span>Round Field: " +
      st.entrants +
      " / 128 (" +
      barWidthPct +
      "%)</span>" +
      "<span>Advancing Cut: " +
      st.advancing +
      " / 128 (" +
      advBarPct +
      "%)</span>" +
      "</div>" +
      '<div style="height: 10px; background: rgba(255,255,255,0.06); border-radius: 6px; overflow: hidden; position: relative;">' +
      '<div style="position: absolute; inset: 0 auto 0 0; width: ' +
      barWidthPct +
      '%; background: rgba(139, 92, 246, 0.35);"></div>' +
      '<div style="position: absolute; inset: 0 auto 0 0; width: ' +
      advBarPct +
      '%; background: var(--accent-cyan);"></div>' +
      "</div>" +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 14px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Dynamic Escalation</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(st.difficultyNote) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Enforced Hybrid Mechanics</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">Checkpoints · LaTeX/Ink Proofs · Overtime Loops · Peer Hacking</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Achievement &amp; Certificate Milestone</span><span class="ae-blueprint-val ae-accent-amber" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(st.rewardMilestone) +
      "</span></li>" +
      "</ul>" +
      "</div>" +
      '<div style="padding-top: 18px;">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px;">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">Composite Qualification Telemetry</div>' +
      '<h3 class="ae-h3">Overall All-Rounder ELO vs Benchmark Cutoff</h3>' +
      "</div>" +
      '<div class="mono ' +
      (qual.qualified ? "ae-accent-cyan" : "ae-accent-amber") +
      '" style="font-size: 1.45rem; font-weight: 700;" data-count-key="wc-overall" data-count-to="' +
      qual.overallAllRounder +
      '" data-count-decimals="1" data-count-suffix=" ELO">' +
      qual.overallAllRounder +
      " ELO</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        qual.qualified ? "Eligible · Top 128 Free" : "Below Benchmark Cutoff",
        qual.qualified ? "eligible" : "strike"
      ) +
      global.AE_RENDER.statusBadge("Rated · Direct All-Rounder", "rated") +
      global.AE_RENDER.statusBadge("Peer Hacking Active", "unrated") +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 10px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">5 Core Arena Sum (100%)</span><span class="ae-blueprint-val" data-count-key="wc-arena" data-count-to="' +
      qual.arenaSum +
      '" data-count-suffix=" pts">' +
      qual.arenaSum +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">35% Championship Weight</span><span class="ae-blueprint-val ae-accent-amber" data-count-key="wc-champ" data-count-to="' +
      qual.champWeighted +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      qual.champWeighted +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">50% Member Academy Weight</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="wc-acad" data-count-to="' +
      qual.academyWeighted +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      qual.academyWeighted +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">vs Top-128 Benchmark (' +
      uiState.cutoffThreshold +
      ')</span><span class="ae-blueprint-val ' +
      (qual.qualified ? "ae-accent-cyan" : "ae-accent-amber") +
      '">' +
      (qual.qualified
        ? "QUALIFIED (+" + qual.delta + " above cutoff · 100% Free Entry)"
        : "BELOW CUTOFF (" + qual.delta + " ELO needed)") +
      "</span></li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateExplorerInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("world-cup-explorer");
    if (!data || !section) return;

    var qual = computeQualificationStats();
    var temp = doc.createElement("div");
    temp.innerHTML = renderExplorerAndSimulatorSection(data.worldCupSpec);

    var nextRes = temp.querySelector("#ae-wc-results");
    var curRes = section.querySelector("#ae-wc-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      global.AE_RENDER.animateNumbers(curRes);
    }

    var textMap = [
      ["ae-wc-arena-sum", String(qual.arenaSum)],
      ["ae-wc-nt-val", String(uiState.ntElo)],
      ["ae-wc-alg-val", String(uiState.algElo)],
      ["ae-wc-geo-val", String(uiState.geoElo)],
      ["ae-wc-comb-val", String(uiState.combElo)],
      ["ae-wc-mix-val", String(uiState.mixElo)],
      ["ae-wc-champ-val", String(uiState.champElo)],
      ["ae-wc-acad-val", String(uiState.academyElo)],
      ["ae-wc-cut-val", uiState.cutoffThreshold + " Overall ELO"]
    ];
    for (var i = 0; i < textMap.length; i++) {
      var el = doc.getElementById(textMap[i][0]);
      if (el) el.textContent = textMap[i][1];
    }

    var roundSel = doc.getElementById("ae-wc-round-select");
    if (roundSel) roundSel.value = String(uiState.selectedRound);
  }

  function bindEvents() {
    var roundSel = doc.getElementById("ae-wc-round-select");
    if (roundSel) {
      roundSel.addEventListener("change", function () {
        uiState.selectedRound = parseInt(this.value, 10) || 1;
        updateExplorerInPlace();
      });
    }

    var sliders = [
      ["ae-wc-nt", "ntElo"],
      ["ae-wc-alg", "algElo"],
      ["ae-wc-geo", "geoElo"],
      ["ae-wc-comb", "combElo"],
      ["ae-wc-mix", "mixElo"],
      ["ae-wc-champ", "champElo"],
      ["ae-wc-acad", "academyElo"],
      ["ae-wc-cut", "cutoffThreshold"]
    ];
    for (var j = 0; j < sliders.length; j++) {
      (function (id, key) {
        var el = doc.getElementById(id);
        if (el) {
          el.addEventListener("input", function () {
            uiState[key] = parseInt(this.value, 10) || 0;
            updateExplorerInPlace();
          });
        }
      })(sliders[j][0], sliders[j][1]);
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/world-cup/" && Boolean(doc.getElementById("contest-world-cup-app"));
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-world-cup-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.worldCupSpec;
    root.innerHTML =
      renderHeroSection() +
      renderQualificationAndAwardsSection(spec) +
      renderEliminationFunnelSection(spec) +
      renderHybridMechanicsSection(spec) +
      renderExplorerAndSimulatorSection(spec);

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
