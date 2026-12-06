/**
 * Arithmo-Edge: Version Control — Platform Rollout Timeline & Release Waves
 * Dynamic specification renderer, Interactive Release Wave Explorer & Comparison Matrix
 */
(function (global, doc) {
  "use strict";

  var uiState = {
    selectedPhaseId: "v1-0-general-mixed",
    matrixFilter: "all"
  };

  function buildTimelineHeroSvg() {
    return (
      '<svg viewBox="0 0 420 190" role="img" aria-label="Arithmo-Edge Release Wave Timeline Schematic">' +
      '<rect x="16" y="18" width="388" height="154" rx="12" fill="rgba(6,9,19,0.62)" stroke="rgba(255,255,255,0.09)"/>' +
      '<line x1="46" y1="98" x2="374" y2="98" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>' +
      '<line x1="46" y1="98" x2="292" y2="98" stroke="#00ff88" stroke-width="2.4"/>' +
      '<circle cx="46" cy="98" r="10" fill="#060913" stroke="#22d3ee" stroke-width="2.4"/>' +
      '<circle cx="128" cy="98" r="10" fill="#060913" stroke="#a855f7" stroke-width="2.4"/>' +
      '<circle cx="210" cy="98" r="10" fill="#060913" stroke="#f59e0b" stroke-width="2.4"/>' +
      '<circle cx="292" cy="98" r="10" fill="#060913" stroke="#00ff88" stroke-width="2.4"/>' +
      '<circle cx="374" cy="98" r="10" fill="#060913" stroke="#22d3ee" stroke-width="2.4"/>' +
      '<text x="32" y="74" fill="#22d3ee" font-family="JetBrains Mono, monospace" font-size="9.5">V1.0</text>' +
      '<text x="24" y="128" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">Dec 16</text>' +
      '<text x="114" y="74" fill="#c084fc" font-family="JetBrains Mono, monospace" font-size="9.5">V2.0</text>' +
      '<text x="106" y="128" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">Dec 20</text>' +
      '<text x="193" y="74" fill="#fbbf24" font-family="JetBrains Mono, monospace" font-size="9.5">V2.1+</text>' +
      '<text x="184" y="128" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">Dec 21</text>' +
      '<text x="278" y="74" fill="#00ff88" font-family="JetBrains Mono, monospace" font-size="9.5">V3.0</text>' +
      '<text x="266" y="128" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">Mid-Jan</text>' +
      '<text x="357" y="74" fill="#22d3ee" font-family="JetBrains Mono, monospace" font-size="9.5">V4.0+</text>' +
      '<text x="350" y="128" fill="#94a3b8" font-family="JetBrains Mono, monospace" font-size="8.5">Feb+</text>' +
      '<text x="32" y="40" fill="#a7f3d0" font-family="JetBrains Mono, monospace" font-size="10">RELEASE WAVES · GENERAL -> FORGE -> DOMAINS</text>' +
      "</svg>"
    );
  }

  function renderHeroSection(spec) {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Platform Release Registry · Rollout Architecture</div>' +
      '<h1 class="ae-h1">Version Control — Release Waves, Format Shifts &amp; Arena Unlocks</h1>' +
      '<p class="ae-lead">' +
      global.AE_RENDER.esc(spec.subtitle) +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>Dec 16–19: General + #05</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Dec 20: Expert + Forge #10</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Dec 21–22: BdMO Warm-Up</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Mid-Jan–Mar: #01–#04 Unlocks</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#version-explorer">Launch Release Wave Explorer</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#release-comparison">Inspect Comparison Matrix</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "version-control.hero",
        customSvg: buildTimelineHeroSvg(),
        accent: "cyan",
        ariaLabel: "Arithmo-Edge Version Control Release Wave Schematic",
        alt: "Futuristic cyan digital timeline corridor representing release waves",
        liveLabel: "CANONICAL ROLLOUT · V1–V4+",
        tag: "SEQUENTIAL UNLOCKS",
        stats: [
          { label: "V1.0–V1.3", value: "Dec 16–19 Gen", accent: "cyan" },
          { label: "V2.0 Unlock", value: "Dec 20 Exp+Forge", accent: "violet" },
          { label: "Domain Rollout", value: "Mid-Jan–Mar 2027", accent: "green" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Version Control Rollout Milestones">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">Dec 16–19</span>' +
      '<span class="ae-kpi-label">V1.0–V1.3 Launch Window</span>' +
      '<span class="ae-kpi-sub">Core #00 · Mixed #05 General · Duels &amp; Bots</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">Dec 20</span>' +
      '<span class="ae-kpi-label">V2.0 Expert + Forge #10</span>' +
      '<span class="ae-kpi-sub">TRK-10 (0) · Weighted (70/30) Seed 60 · TRK-16 240.00</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">Dec 21–31</span>' +
      '<span class="ae-kpi-label">BdMO &amp; Mixed-Only Dec</span>' +
      '<span class="ae-kpi-sub">Dec 21–22 BdMO · TRK-17 Seed 0 (500 Provisional)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">Mid-Jan–Mar</span>' +
      '<span class="ae-kpi-label">2-Month Domain Rollout</span>' +
      '<span class="ae-kpi-sub">#01 NT &rarr; #02 Alg &rarr; #03 Geo &rarr; #04 Comb</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Rollout & Rating Continuity",
        title: "Release Governance Snapshot",
        ariaLabel: "Version Control Rollout Blueprint",
        badge: "V1.0–V4.0+",
        rows: [
          { label: "Dec 16–19 (V1.0–V1.3)", value: "Core #00 + #05 General + Duels + Bots", accent: "cyan" },
          { label: "Dec 20 (V2.0 Unlock)", value: "Expert Mode (TRK-10) + Forge #10", accent: "violet" },
          { label: "Dec 21–22 (V2.1+)", value: "BdMO Warm-Up (TRK-17 Seed 0, 500 Prov.)", accent: "amber" },
          { label: "December Policy Lock", value: "Strictly Mixed #05 & Seasonal Only" },
          { label: "Mid-Jan–Mar 2027 (V3.0)", value: "Sequential #01–#04 Domain Unlocks", accent: "green" },
          { label: "Weighted & RMS Math", value: "Arena Seed 60 · RMS Track #16 Baseline 240.00" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function getSelectedPhase(spec) {
    for (var i = 0; i < spec.phases.length; i++) {
      if (spec.phases[i].id === uiState.selectedPhaseId) {
        return spec.phases[i];
      }
    }
    return spec.phases[0];
  }

  function renderExplorerSection(spec) {
    var selected = getSelectedPhase(spec);

    var waveButtons = spec.phases
      .map(function (ph) {
        var active = ph.id === selected.id ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-vc-phase="' +
          global.AE_RENDER.esc(ph.id) +
          '">' +
          global.AE_RENDER.esc(ph.version + " · " + ph.dates) +
          "</button>"
        );
      })
      .join("");

    var deltasHtml = selected.deltas
      .map(function (d) {
        return "<li>" + global.AE_RENDER.esc(d) + "</li>";
      })
      .join("");

    var expertVariant =
      selected.id === "v1-0-general-mixed" ? "locked" : "eligible";
    var forgeVariant =
      selected.id === "v1-0-general-mixed" ? "locked" : "rated";

    return (
      '<section class="ae-section" id="version-explorer">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Release Wave Inspector</div>' +
      '<h2 class="ae-h2">Inspect Active Formats, Arenas &amp; ELO Tracks by Release Wave</h2>' +
      '<p class="ae-prose">Select any release wave below to inspect exactly which portals, Core Arenas (#01–#05), rating engines, and authoring systems operate during that window.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Select Release Wave</div>' +
      '<div style="display: flex; flex-direction: column; gap: 8px;">' +
      waveButtons +
      "</div>" +
      "</div>" +
      '<div style="padding-top: 10px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-spec-key">Canonical Seed Baseline (Post-V2.0)</div>' +
      '<div class="mono ae-accent-cyan" style="font-size: 0.8rem; margin-top: 4px;">' +
      "Weighted (70/30): Math.round(0.70 &times; Expert + 0.30 &times; General) = 60 &middot; RMS TRK-16 = 240.00 &middot; TRK-17 Seed 0 (500 Provisional)" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-vc-inspector">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(selected.dates + " · " + selected.status) +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.38rem;">' +
      global.AE_RENDER.esc(selected.version + " · " + selected.name) +
      "</h3>" +
      "</div>" +
      '<span class="ae-card-banner-badge">' +
      global.AE_RENDER.esc(selected.badge) +
      "</span>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        selected.id === "v1-0-general-mixed"
          ? "Expert Mode Locked (Until Dec 20)"
          : "Expert Mode Active (TRK-10)",
        expertVariant
      ) +
      global.AE_RENDER.statusBadge(
        selected.id === "v1-0-general-mixed"
          ? "Portal #10 Forge Locked (Until Dec 20)"
          : "Portal #10 Forge Active",
        forgeVariant
      ) +
      global.AE_RENDER.statusBadge(selected.activeArenas, "unrated") +
      "</div>" +
      '<p class="ae-prose" style="margin-top: 14px; font-size: 0.92rem;">' +
      global.AE_RENDER.esc(selected.summary) +
      "</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 14px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Active Portals</span><span class="ae-blueprint-val">' +
      global.AE_RENDER.esc(selected.activePortals) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Active Core Arenas</span><span class="ae-blueprint-val ae-accent-cyan">' +
      global.AE_RENDER.esc(selected.activeArenas) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Contest Formats</span><span class="ae-blueprint-val">' +
      global.AE_RENDER.esc(selected.activeFormats) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Active ELO Tracks</span><span class="ae-blueprint-val ae-accent-violet">' +
      global.AE_RENDER.esc(selected.activeTracks) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Expert Proof Status</span><span class="ae-blueprint-val">' +
      global.AE_RENDER.esc(selected.expertState) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Arithmo Forge (#10)</span><span class="ae-blueprint-val ae-accent-amber">' +
      global.AE_RENDER.esc(selected.forgeState) +
      "</span></li>" +
      "</ul>" +
      '<div style="margin-top: 16px; padding-top: 14px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label" style="margin-bottom: 8px; font-size: 0.82rem;">Key Engineering &amp; Rulebook Changes</div>' +
      '<ul style="margin: 0; padding-left: 18px; color: var(--text-muted); font-size: 0.87rem; display: flex; flex-direction: column; gap: 6px;">' +
      deltasHtml +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function metricPillTone(accent) {
    if (accent === "green" || accent === "emerald") return "emerald";
    if (accent === "violet") return "violet";
    if (accent === "amber") return "amber";
    return "cyan";
  }

  function renderComparisonSection(spec) {
    var filterOptions = [
      { id: "all", label: "All 5 Release Waves" },
      { id: "december", label: "December 2026 Launch Waves" },
      { id: "2027", label: "2027 Expansion Waves" }
    ];

    var filterButtons = filterOptions
      .map(function (opt) {
        var active = uiState.matrixFilter === opt.id ? " is-active" : "";
        return (
          '<button type="button" class="ae-seg-btn' +
          active +
          '" data-vc-matrix-filter="' +
          opt.id +
          '">' +
          global.AE_RENDER.esc(opt.label) +
          "</button>"
        );
      })
      .join("");

    var visiblePhases = spec.phases.filter(function (ph) {
      if (uiState.matrixFilter === "december") {
        return ph.id.indexOf("v1-") === 0 || ph.id.indexOf("v2-") === 0;
      }
      if (uiState.matrixFilter === "2027") {
        return ph.id.indexOf("v3-") === 0 || ph.id.indexOf("v4-") === 0;
      }
      return true;
    });

    var phaseCards = visiblePhases
      .map(function (ph) {
        var dateTone = metricPillTone(ph.accent);
        var trackTone = ph.id === "v1-0-general-mixed" ? "cyan" : "violet";
        return (
          '<article class="ae-split-card">' +
          '<div class="ae-split-card-left">' +
          '<h3 class="ae-split-card-title">' +
          global.AE_RENDER.esc(ph.version + " · " + ph.name) +
          "</h3>" +
          '<span class="ae-metric-pill ae-metric-pill--' +
          dateTone +
          ' ae-split-pill">' +
          global.AE_RENDER.esc(ph.dates) +
          "</span>" +
          "</div>" +
          '<div class="ae-split-card-right">' +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">ACTIVE ARENAS</span>' +
          '<div class="ae-split-value">' +
          global.AE_RENDER.esc(ph.activeArenas) +
          "</div>" +
          "</div>" +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">CONTEST FORMATS</span>' +
          '<div class="ae-split-value">' +
          global.AE_RENDER.esc(ph.activeFormats) +
          "</div>" +
          "</div>" +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">ACTIVE ELO TRACKS</span>' +
          '<span class="ae-metric-pill ae-metric-pill--' +
          trackTone +
          ' ae-split-badge">' +
          global.AE_RENDER.esc(ph.activeTracks) +
          "</span>" +
          "</div>" +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">ARITHMO FORGE (#10)</span>' +
          '<div class="ae-split-value">' +
          global.AE_RENDER.esc(ph.forgeState) +
          "</div>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    var domainCards = spec.domainUnlockSchedule
      .map(function (d) {
        return (
          '<article class="ae-split-card">' +
          '<div class="ae-split-card-left">' +
          '<h3 class="ae-split-card-title">' +
          global.AE_RENDER.esc(d.arena) +
          "</h3>" +
          '<span class="ae-metric-pill ae-metric-pill--cyan ae-split-pill">' +
          global.AE_RENDER.esc(d.unlockWindow) +
          "</span>" +
          "</div>" +
          '<div class="ae-split-card-right">' +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">GENERAL TRACK</span>' +
          '<div class="ae-split-value">' +
          global.AE_RENDER.esc(d.generalLaunch) +
          "</div>" +
          "</div>" +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">EXPERT TRACK</span>' +
          '<div class="ae-split-value">' +
          global.AE_RENDER.esc(d.expertLaunch) +
          "</div>" +
          "</div>" +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">WEIGHTED (70/30) ARENA SEED</span>' +
          '<span class="ae-metric-pill ae-metric-pill--amber ae-split-badge">' +
          global.AE_RENDER.esc(d.arenaSeed) +
          "</span>" +
          "</div>" +
          '<div class="ae-split-cell">' +
          '<span class="ae-split-micro-label">ROLLOUT POLICY NOTE</span>' +
          '<div class="ae-split-value">' +
          global.AE_RENDER.esc(d.notes) +
          "</div>" +
          "</div>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="release-comparison">' +
      '<div class="ae-container">' +
      '<div class="ae-directory-controls">' +
      '<div class="ae-section-header" style="margin-bottom: 0;">' +
      '<div class="ae-kicker">Structured Release Comparison Matrix</div>' +
      '<h2 class="ae-h2">Format, Rating &amp; Infrastructure Matrix Across All Waves</h2>' +
      '<p class="ae-prose">Compare Dec 16–19 launch constraints, Dec 20 Expert + Forge activation, Dec 21–31 Mixed-only championships, and 2027 sequential domain expansions side-by-side.</p>' +
      "</div>" +
      '<div class="ae-segmented" role="group" aria-label="Filter comparison matrix">' +
      filterButtons +
      "</div>" +
      "</div>" +
      '<div class="ae-table-block" style="margin-bottom: 40px;">' +
      '<div class="ae-split-card-list" id="ae-vc-matrix-body">' +
      phaseCards +
      "</div>" +
      "</div>" +
      '<div class="ae-section-header" id="domain-unlock-schedule">' +
      '<div class="ae-kicker">Mid-January – March 2027 Sequential Rollout</div>' +
      '<h2 class="ae-h2">5 Core Arenas Unlock Schedule (#05 Mixed First &rarr; #01–#04 Sequential)</h2>' +
      '<p class="ae-prose">December runs strictly Mixed Olympiad (#05) and seasonal championships; the 4 single-domain Subject Arenas unlock one by one sequentially across a 2-month window starting Mid-January 2027.</p>' +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="ae-split-card-list">' +
      domainCards +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderTimelineSection(spec) {
    var iconMap = ["velocity", "forge", "trophy", "curve", "worldcup"];
    var steps = spec.phases.map(function (ph, idx) {
      return {
        step: "0" + (idx + 1),
        phase: ph.dates,
        badge: ph.version,
        title: ph.name,
        detail: ph.summary,
        iconKey: iconMap[idx % iconMap.length],
        accent: ph.accent
      };
    });

    return global.AE_RENDER.renderTimelineSection({
      id: "rollout-waves",
      kicker: "Chronological Changelog",
      heading: "Five-Wave Platform Rollout Sequence (Dec 2026 &rarr; 2027)",
      intro: "Every milestone preserves ELO isolation, 70/30 Arena weighting, and Zero Pay-to-Win safeguards as portals and arenas unlock.",
      steps: steps
    });
  }

  function renderDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "rollout-deep-dive",
      kicker: "Architecture Rationale",
      heading: "Deep-Dive: Staged Format Activation & 70/30 Rating Continuity",
      cards: [
        {
          imageKey: "version-control.deep.0",
          iconKey: "forge",
          kicker: "Dec 16–20 Split",
          tag: "General -> Expert + Forge",
          title: "Why General Mode + Mixed #05 Launch Before Expert Mode & Forge #10",
          detail: "Running Dec 16–19 purely on General Mode (#05 Mixed, TRK-05 Seed 200), 2–10p Arena Duels, 15-min URL Rivals, 12 Shadow Bots, and Public Standings (#07) stress-tests live scoring telemetry before Dec 20 unlocks 0–7 proof grading (TRK-10) and 5-Pillar Portal #10 authoring ahead of the Dec 21–22 BdMO Warm-Up.",
          bullets: [
            "Dec 16–19: Zero proof grading load while validating live standings",
            "Dec 20: Expert T+12h cycle (6h Hack + 6h Grade) + Forge #10 open together",
            "Dec 21–31: Strictly Mixed #05 & custom seasonal rounds (zero #01–#04 splits)"
          ],
          diagram: "pipeline-steps",
          accent: "cyan"
        },
        {
          imageKey: "version-control.deep.1",
          iconKey: "elo",
          kicker: "Rating Math Continuity",
          tag: "Weighted 70/30 · TRK-16 = 240.00",
          title: "Preserving Weighted (70/30) & RMS Seeds Across Unlocks",
          detail: "As soon as Expert Mode unlocks on Dec 20, the canonical Weighted (70/30) formula (Math.round(0.70 × Expert + 0.30 × General), Seed 60) governs Arena ELO. Across all 5 Arenas (#01–#05), Track #16 starts at its canonical RMS baseline of 240.00, while non-monotonic Track #17 Championship ELO starts at actual Seed 0 with 500-baseline provisional calibration for the first 6 contests.",
          bullets: [
            "General Seed 200 + Expert Seed 0 = 60 initial Weighted (70/30) Arena ELO",
            "Track #16 RMS Overall All-Rounder baseline starts at 240.00",
            "Track #17 Seed 0 uses 500-baseline provisional calibration for 6 contests"
          ],
          diagram: "elo-bars",
          accent: "violet"
        }
      ]
    });
  }

  function renderFaqSection(spec) {
    return global.AE_RENDER.renderFaqSection({
      id: "version-control-faq",
      kicker: "Rollout Clarifications",
      heading: "Version Control, Domain Unlock & Rating Edge-Cases",
      items: spec.faqs
    });
  }

  function updateExplorerInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("version-explorer");
    if (!data || !section) return;

    var temp = doc.createElement("div");
    temp.innerHTML = renderExplorerSection(data.versionControlSpec);

    var nextInspector = temp.querySelector("#ae-vc-inspector");
    var curInspector = section.querySelector("#ae-vc-inspector");
    if (nextInspector && curInspector) {
      curInspector.innerHTML = nextInspector.innerHTML;
    }

    var btns = section.querySelectorAll("[data-vc-phase]");
    for (var i = 0; i < btns.length; i++) {
      var pid = btns[i].getAttribute("data-vc-phase");
      btns[i].classList.toggle("is-active", pid === uiState.selectedPhaseId);
    }
  }

  function updateComparisonInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("release-comparison");
    if (!data || !section) return;

    var temp = doc.createElement("div");
    temp.innerHTML = renderComparisonSection(data.versionControlSpec);

    var nextBody = temp.querySelector("#ae-vc-matrix-body");
    var curBody = section.querySelector("#ae-vc-matrix-body");
    if (nextBody && curBody) {
      curBody.innerHTML = nextBody.innerHTML;
    }

    var btns = section.querySelectorAll("[data-vc-matrix-filter]");
    for (var i = 0; i < btns.length; i++) {
      var val = btns[i].getAttribute("data-vc-matrix-filter");
      btns[i].classList.toggle("is-active", val === uiState.matrixFilter);
    }
  }

  function bindEvents() {
    var phaseBtns = doc.querySelectorAll("[data-vc-phase]");
    for (var i = 0; i < phaseBtns.length; i++) {
      phaseBtns[i].addEventListener("click", function () {
        uiState.selectedPhaseId = this.getAttribute("data-vc-phase") || "v1-0-general-mixed";
        updateExplorerInPlace();
      });
    }

    var matrixBtns = doc.querySelectorAll("[data-vc-matrix-filter]");
    for (var j = 0; j < matrixBtns.length; j++) {
      matrixBtns[j].addEventListener("click", function () {
        uiState.matrixFilter = this.getAttribute("data-vc-matrix-filter") || "all";
        updateComparisonInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "version-control/" && Boolean(doc.getElementById("version-control-app"));
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("version-control-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !data.versionControlSpec || !global.AE_RENDER) return;

    var spec = data.versionControlSpec;
    root.innerHTML =
      renderHeroSection(spec) +
      renderExplorerSection(spec) +
      renderComparisonSection(spec) +
      renderTimelineSection(spec) +
      renderDeepDiveSection() +
      renderFaqSection(spec);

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
