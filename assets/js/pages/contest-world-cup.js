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
    cutoffThreshold: 1980
  };

  function computeQualificationStats() {
    var sqSum =
      Math.pow(Math.max(0, uiState.ntElo - 60), 2) +
      Math.pow(Math.max(0, uiState.algElo - 60), 2) +
      Math.pow(Math.max(0, uiState.geoElo - 60), 2) +
      Math.pow(Math.max(0, uiState.combElo - 60), 2) +
      Math.pow(Math.max(0, uiState.mixElo - 60), 2);
    var rmsPart = Math.round(Math.sqrt(sqSum / 5) * 100) / 100;
    var arenaBasePlusRms = Math.round((240 + rmsPart) * 100) / 100;
    var champWeighted = Math.round(uiState.champElo * 0.075 * 100) / 100;
    var academyWeighted = Math.round(uiState.academyElo * 0.075 * 100) / 100;
    var overallAllRounder =
      Math.round((240 + Math.sqrt(sqSum / 5) + 0.075 * (uiState.champElo + uiState.academyElo)) * 100) / 100;
    var delta = Math.round((overallAllRounder - uiState.cutoffThreshold) * 100) / 100;
    var qualified = overallAllRounder >= uiState.cutoffThreshold;

    return {
      rmsPart: rmsPart,
      arenaBasePlusRms: arenaBasePlusRms,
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
      "At the end of the competitive year, the Top 128 solvers on the TRK-16 Overall All-Rounder ELO leaderboard " +
      "(Seed 240.00 + RMS of 5 Weighted (70/30) Arena ELOs + 0.075 &times; (Championship + Active Member Academy)) enter a single open zero-segment " +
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
      global.AE_RENDER.renderHeroVisual({
        imageKey: "world-cup.hero",
        svgType: "bracket",
        accent: "amber",
        ariaLabel: "Annual World Cup 128-to-4 Global Elimination Bracket",
        alt: "Annual World Cup obsidian and emerald crown bracket visualization",
        liveLabel: "TOP 128 GLOBAL ELIMINATION",
        tag: "50% HALVING FUNNEL",
        stats: [
          { label: "Bracket", value: "128 -> Final 4", accent: "amber" },
          { label: "Certificates", value: "Top 8 PDF", accent: "cyan" },
          { label: "Entry", value: "100% Free", accent: "green" }
        ]
      }) +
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
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Flagship Tournament Blueprint",
        title: "World Cup Architecture",
        ariaLabel: "Annual World Cup Parameters",
        badge: "SPEC 09",
        rows: [
          { label: "Qualification Pool", value: "Top 128 Overall All-Rounder ELO", accent: "amber" },
          { label: "Entry Fee", value: "100% Free for All 128 Qualifiers", accent: "cyan" },
          { label: "Divisions / Segments", value: "Zero Segments (Single Open Field)" },
          { label: "Elimination Format", value: "50% Halving (128 -> 64 -> 32 -> 16 -> 8 -> 4)", accent: "violet" },
          { label: "ELO Integration", value: "Direct Overall All-Rounder Updates" },
          { label: "Prizes & Prestige", value: "Finalist Medal (128) · PDF Certs (Top 8)" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderQualificationAndAwardsSection(spec) {
    var wcIcons = ["worldcup", "trophy", "elo", "spark"];
    var cards = spec.qualificationAndAwards
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "world-cup.card." + idx,
            iconKey: wcIcons[idx % wcIcons.length],
            badge: "Qualification Pillar 0" + (idx + 1),
            alt: item.label,
            compact: true
          }) +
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

    var wcDiagrams = ["bracket-mini", "radial-gauge", "elo-bars", "network-nodes", "tier-pyramid", "curve-mini"];
    var stageCards = spec.eliminationStages
      .map(function (st, idx) {
        var accent = st.round >= 4 ? "amber" : "green";
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: st.round === 6 ? "trophy" : "worldcup",
            kicker: st.code + " · " + st.entrants + " -> " + (st.round === 6 ? "Champion" : st.advancing),
            badge: st.eliminated + " Eliminated",
            title: st.name,
            accent: accent
          }) +
          '<p class="ae-prose" style="font-size: 0.86rem;">' +
          global.AE_RENDER.esc(st.difficultyNote) +
          ".</p>" +
          '<div class="mono" style="font-size: 0.8rem; color: var(--text-primary);">' +
          global.AE_RENDER.esc(st.advancementText + " · " + st.rewardMilestone) +
          "</div>" +
          global.AE_RENDER.renderCardMiniDiagram(wcDiagrams[idx % wcDiagrams.length], accent) +
          "</article>"
        );
      })
      .join("");

    var bracketTreeSvg =
      '<div class="ae-panel" style="margin-bottom: 24px; padding: 20px;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
      '<div><div class="ae-kicker" style="margin-bottom:4px;">Live Elimination Bracket Tree</div>' +
      '<h3 class="ae-h3">128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4 Progressive Halving</h3></div>' +
      '<span class="ae-card-banner-badge">OPEN ZERO-SEGMENT BRACKET</span>' +
      "</div>" +
      '<div class="ae-svg-chart-wrap">' +
      '<svg class="ae-svg-chart" viewBox="0 0 860 220" role="img" aria-label="Annual World Cup elimination bracket tree from 128 qualifiers to Final 4">' +
      '<rect x="10" y="10" width="840" height="200" rx="12" fill="rgba(6,9,19,0.72)" stroke="rgba(255,255,255,0.08)"/>' +
      '<path d="M90 52 H155 V84 H90 M90 136 H155 V168 H90 M155 68 H245 V152 H155 M245 110 H340" fill="none" stroke="#00ff88" stroke-width="2" stroke-linecap="round"/>' +
      '<path d="M770 52 H705 V84 H770 M770 136 H705 V168 H770 M705 68 H615 V152 H705 M615 110 H520" fill="none" stroke="#f59e0b" stroke-width="2" stroke-linecap="round"/>' +
      '<line x1="340" y1="110" x2="395" y2="110" stroke="#00ff88" stroke-width="2.4"/>' +
      '<line x1="520" y1="110" x2="465" y2="110" stroke="#f59e0b" stroke-width="2.4"/>' +
      '<rect x="24" y="36" width="66" height="32" rx="6" fill="rgba(0,255,136,0.12)" stroke="#00ff88"/><text x="57" y="56" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">128</text>' +
      '<rect x="24" y="152" width="66" height="32" rx="6" fill="rgba(0,255,136,0.12)" stroke="#00ff88"/><text x="57" y="172" text-anchor="middle" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">64</text>' +
      '<rect x="170" y="94" width="64" height="32" rx="6" fill="rgba(0,255,136,0.16)" stroke="#00ff88"/><text x="202" y="114" text-anchor="middle" fill="#00ff88" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">32 -> 16</text>' +
      '<rect x="395" y="76" width="70" height="68" rx="10" fill="rgba(0,255,136,0.18)" stroke="#00ff88" stroke-width="2"/><text x="430" y="106" text-anchor="middle" fill="#00ff88" font-family="JetBrains Mono, monospace" font-size="13" font-weight="700">FINAL 4</text><text x="430" y="124" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="9.5">PODIUM</text>' +
      '<rect x="626" y="94" width="64" height="32" rx="6" fill="rgba(245,158,11,0.16)" stroke="#f59e0b"/><text x="658" y="114" text-anchor="middle" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">Top 8</text>' +
      '<rect x="770" y="36" width="66" height="32" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="803" y="56" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">PDF CERT</text>' +
      '<rect x="770" y="152" width="66" height="32" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b"/><text x="803" y="172" text-anchor="middle" fill="#fde68a" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700">MEDAL ×N</text>' +
      '<text x="430" y="30" text-anchor="middle" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="10">EXACT 50% HALVING ELIMINATION PER ROUND · EXPERT HYBRID RIGOR</text>' +
      "</svg>" +
      "</div>" +
      "</div>";

    return (
      '<section class="ae-section" id="world-cup-funnel">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">6-Stage Progressive Halving Elimination</div>' +
      '<h2 class="ae-h2">128 &rarr; 64 &rarr; 32 &rarr; 16 &rarr; 8 &rarr; Final 4 Elimination Funnel</h2>' +
      '<p class="ae-prose">Every World Cup round cuts the remaining field in half with zero rating segments, scaling problem counts, time limits, and Olympiad depth at every step.</p>' +
      "</div>" +
      bracketTreeSvg +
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
    var hmIcons = ["proof", "clock", "hack", "shield"];
    var cards = spec.hybridMechanics
      .map(function (m, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: hmIcons[idx % hmIcons.length],
            kicker: "Hybrid Rigor 0" + (idx + 1),
            title: m.label,
            accent: "amber"
          }) +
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
      '<p class="ae-prose">Inspect any of the 6 halving elimination rounds and dial your 5 Weighted (70/30) Arena ELOs (Math.round(0.70 &times; Expert + 0.30 &times; General), Seed 60), Championship ELO (0.075&times;), and Active Member Academy ELO (0.075&times;) to check your RMS TRK-16 standing against Top 128 qualification.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-wc-round-select">1. Select Elimination Round (128 &rarr; Final 4)</label>' +
      stageSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. 5 Weighted (70/30) Arena ELOs (RMS &Delta;: <span class="mono ae-accent-cyan" id="ae-wc-arena-sum">' +
      qual.rmsPart +
      "</span>)</div>" +
      '<div class="ae-grid-2x2" style="gap: 10px;">' +
      '<div><div class="ae-spec-key">#01 NT: <span id="ae-wc-nt-val">' +
      uiState.ntElo +
      '</span></div><input type="range" id="ae-wc-nt" min="60" max="3200" step="10" value="' +
      uiState.ntElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Number Theory ELO" /></div>' +
      '<div><div class="ae-spec-key">#02 Alg: <span id="ae-wc-alg-val">' +
      uiState.algElo +
      '</span></div><input type="range" id="ae-wc-alg" min="60" max="3200" step="10" value="' +
      uiState.algElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Algebra ELO" /></div>' +
      '<div><div class="ae-spec-key">#03 Geo: <span id="ae-wc-geo-val">' +
      uiState.geoElo +
      '</span></div><input type="range" id="ae-wc-geo" min="60" max="3200" step="10" value="' +
      uiState.geoElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Geometry ELO" /></div>' +
      '<div><div class="ae-spec-key">#04 Comb: <span id="ae-wc-comb-val">' +
      uiState.combElo +
      '</span></div><input type="range" id="ae-wc-comb" min="60" max="3200" step="10" value="' +
      uiState.combElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Combinatorics ELO" /></div>' +
      "</div>" +
      '<div style="margin-top: 6px;"><div class="ae-spec-key">#05 Mixed Olympiad: <span id="ae-wc-mix-val">' +
      uiState.mixElo +
      '</span></div><input type="range" id="ae-wc-mix" min="60" max="3200" step="10" value="' +
      uiState.mixElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Mixed Mathematical Olympiad ELO" /></div>' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Championship ELO (0.075&times;): <span class="mono ae-accent-amber" id="ae-wc-champ-val">' +
      uiState.champElo +
      '</span> · Active Member Academy (0.075&times;): <span class="mono ae-accent-violet" id="ae-wc-acad-val">' +
      uiState.academyElo +
      "</span></div>" +
      '<input type="range" id="ae-wc-champ" min="0" max="1200" step="10" value="' +
      uiState.champElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Championship ELO" />' +
      '<input type="range" id="ae-wc-acad" min="0" max="2000" step="20" value="' +
      uiState.academyElo +
      '" style="width: 100%; accent-color: var(--accent-violet); margin-top: 6px;" aria-label="Active Member Academy ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. Benchmark Top-128 Cutoff Simulation: <span class="mono" id="ae-wc-cut-val">' +
      uiState.cutoffThreshold +
      " Overall ELO</span></div>" +
      '<input type="range" id="ae-wc-cut" min="240" max="3600" step="20" value="' +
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
      '" data-count-decimals="2" data-count-suffix=" ELO">' +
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
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">240 Base + 5-Arena RMS (Weighted 70/30)</span><span class="ae-blueprint-val" data-count-key="wc-arena" data-count-to="' +
      qual.arenaBasePlusRms +
      '" data-count-decimals="2" data-count-suffix=" pts">' +
      qual.arenaBasePlusRms +
      " pts (240 + " +
      qual.rmsPart +
      ")</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">0.075× Championship Weight</span><span class="ae-blueprint-val ae-accent-amber" data-count-key="wc-champ" data-count-to="' +
      qual.champWeighted +
      '" data-count-decimals="2" data-count-prefix="+" data-count-suffix=" pts">+' +
      qual.champWeighted +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">0.075× Active Member Academy Weight</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="wc-acad" data-count-to="' +
      qual.academyWeighted +
      '" data-count-decimals="2" data-count-prefix="+" data-count-suffix=" pts">+' +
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
      ["ae-wc-arena-sum", String(qual.rmsPart)],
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

  function renderWorldCupTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "world-cup-workflow",
      kicker: "Annual Championship Funnel",
      heading: "From Top-128 Track 16 Snapshot to Global Final 4 Crown",
      intro: "Every December's Annual World Cup filters 128 unsegmented All-Rounders across six escalating knockout rounds.",
      steps: [
        {
          step: "01",
          phase: "Track 16 Snapshot",
          badge: "Top 128 Free",
          title: "Composite Overall All-Rounder Cut",
          detail: "Qualification uses the RMS TRK-16 formula (Seed 240.00 + RMS of 5 Weighted (70/30) Arena ELOs above 60 + 0.075 × (Championship + Active Member Academy)); Top 128 enter 100% free.",
          iconKey: "elo",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Rounds 1–3",
          badge: "128 -> 16",
          title: "Zero-Segment Open Elimination Gauntlets",
          detail: "Entrants face unsegmented cross-domain problem sets integrating mandatory Checkpoints, Overtime Loops, and Peer Hacking.",
          iconKey: "bracket",
          accent: "violet"
        },
        {
          step: "03",
          phase: "Quarter & Semis",
          badge: "16 -> 4",
          title: "QPRT-4 Handwritten Proofs & Counterexamples",
          detail: "Long-form IMO-level proofs require ink @handle verification alongside live 6-hour Find the Flaw room challenges.",
          iconKey: "proof",
          accent: "amber"
        },
        {
          step: "04",
          phase: "Grand Final 4",
          badge: "Sovereign Crown",
          title: "World Champion Settlement & Permanent Badges",
          detail: "Finalists compete under Tier 5 Sovereign oversight for permanent Stacking Medals, World Cup Certificates, and Champion honors.",
          iconKey: "crown",
          accent: "green"
        }
      ]
    });
  }

  function renderWorldCupDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "world-cup-deep-dive",
      kicker: "Open Zero-Segment Rules",
      heading: "Deep-Dive: Hybrid World Cup Format & Elimination Escalation",
      cards: [
        {
          imageKey: "world-cup.deep.0",
          iconKey: "trophy",
          kicker: "Total Synthesis",
          tag: "All 5 Arenas",
          title: "Why Every Round Combines Checkpoints, Overtime, Proofs & Hacking",
          detail: "Unlike General or Expert weekly brackets, the World Cup merges fast numeric checkpointing, strategic overtime recovery, QPRT-4 ink proofs, and live peer hacking into a single pinnacle gauntlet.",
          bullets: [
            "Zero category segmentation—Top 128 face identical benchmarks",
            "Overtime rescues skipped checkpoints when clock remains",
            "Peer Hacking exposes subtle proof flaws under pressure"
          ],
          diagram: "bracket-mini",
          accent: "amber"
        },
        {
          imageKey: "world-cup.deep.1",
          iconKey: "elo",
          kicker: "RMS Seeding Formula",
          tag: "RMS + 0.075× Weights",
          title: "Balanced Qualification Across Solo, Seasonal & Active Academy Play",
          detail: "By uniting all 5 Weighted (70/30) Arenas via RMS from Seed 240.00 alongside 0.075× Championship ELO and 0.075× Active Member Academy ELO, qualification rewards versatile mastery.",
          bullets: [
            "Rewards both speed (General) and proof depth (Expert)",
            "Championship & Active Academy add 0.075× weight",
            "100% free entry—zero tickets or paywalls"
          ],
          diagram: "elo-bars",
          accent: "cyan"
        }
      ]
    });
  }

  function renderWorldCupFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "world-cup-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Annual World Cup Seeding, Elimination & Hacking Edge-Cases",
      items: [
        {
          tag: "No Tiers",
          question: "Are there separate Primary or Junior brackets in the Annual World Cup?",
          answer: "No. Unlike National & Seasonal Championships, the Annual World Cup is strictly Open Zero-Segment: the Top 128 Overall All-Rounders worldwide compete in one unified bracket."
        },
        {
          tag: "Setters COI",
          question: "What if a Top-128 qualifier authored a problem for one of the World Cup rounds?",
          answer: "Strict Conflict-of-Interest (COI) enforcement via Cloudflare Worker blocks any author from competing in a round containing their material; World Cup sets are authored by non-competing HQ Grandmasters."
        },
        {
          tag: "Tie-Breaks",
          question: "How are exact score ties broken during elimination cutoffs (128 -> 64 -> 32 -> 16 -> 8 -> 4)?",
          answer: "Ties break deterministically by 1st-attempt clean proof priority, followed by cumulative penalty time and higher Track 16 seeding rank."
        }
      ]
    });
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
      renderExplorerAndSimulatorSection(spec) +
      renderWorldCupTimelineSection() +
      renderWorldCupDeepDiveSection() +
      renderWorldCupFaqSection();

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
