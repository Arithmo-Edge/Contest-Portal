/**
 * Arithmo-Edge: 03. Sunday Mega Contest — Flagship Custom Arena & The Infinite Gauntlet
 * Dynamic specification renderer & Interactive Infinite Gauntlet Stream + Total + 1 Audit Simulator
 */
(function (global, doc) {
  "use strict";

  var DIFFICULTY_POOL = [
    { label: "Tier I · Warm-Up Synthesis", basePoints: 15, mcqPoints: 7.5, hasProof: false },
    { label: "Tier II · Multi-Step Deduction", basePoints: 25, mcqPoints: 12.5, hasProof: false },
    { label: "Tier III · Cross-Domain Gauntlet", basePoints: 35, mcqPoints: 17.5, hasProof: true },
    { label: "Tier IV · High-Order 42-Engine Stress", basePoints: 45, mcqPoints: 22.5, hasProof: true }
  ];

  var simState = {
    activeTab: "gauntlet", // "gauntlet" | "audit"
    gauntlet: createInitialGauntlet(),
    audit: {
      plannedTotal: 10,
      stage2Outcome: "all-valid" // "all-valid" | "minor-autofix" | "fundamental-drop"
    }
  };

  function createInitialGauntlet() {
    return {
      streamNumber: 1,
      attemptsUsed: 0,
      maxAttempts: 3,
      checkpointDone: false,
      mcqUnlocked: false,
      score: 0,
      solvedCount: 0,
      skippedLockedCount: 0,
      exhaustedLockedCount: 0,
      clockSec: 60 * 60,
      lockedProblems: [],
      log: [
        "Sunday Mega #01: The Infinite Gauntlet stream initialized (60:00 clock · 42-Engine AI core)."
      ]
    };
  }

  function getCurrentProblem(streamNumber) {
    var profile = DIFFICULTY_POOL[(streamNumber - 1) % DIFFICULTY_POOL.length];
    return {
      id: "AI-STREAM-#" + (streamNumber < 10 ? "0" + streamNumber : streamNumber),
      label: profile.label,
      basePoints: profile.basePoints,
      mcqPoints: profile.mcqPoints,
      hasProof: profile.hasProof
    };
  }

  function formatClock(totalSec) {
    var clamped = Math.max(0, Math.floor(totalSec));
    var m = Math.floor(clamped / 60);
    var s = clamped % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function addGauntletLog(msg) {
    simState.gauntlet.log.unshift(msg);
    if (simState.gauntlet.log.length > 7) {
      simState.gauntlet.log.length = 7;
    }
  }

  function advanceStream(reasonLabel, lockedStatus) {
    var g = simState.gauntlet;
    var prob = getCurrentProblem(g.streamNumber);
    if (lockedStatus) {
      g.lockedProblems.unshift(prob.id + " (" + lockedStatus + ")");
      if (g.lockedProblems.length > 6) {
        g.lockedProblems.length = 6;
      }
    }
    g.streamNumber += 1;
    g.attemptsUsed = 0;
    g.checkpointDone = false;
    g.mcqUnlocked = false;
    addGauntletLog(reasonLabel + " Streaming " + getCurrentProblem(g.streamNumber).id + ".");
  }

  function renderHeroSection(spec) {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 03 · Periodic Flagship Showcase</div>' +
      '<h1 class="ae-h1">03. Sunday Mega Contest — Flagship Custom Arena &amp; The Infinite Gauntlet</h1>' +
      '<p class="ae-lead">' +
      "Arithmo-Edge's premier customizable flagship event—hosted periodically on Sundays (similar to Codeforces Kotlin Heroes or ICPC warm-ups) where rules evolve per edition. " +
      "Launches in February 2027 with the historic inaugural edition: Sunday Mega #01: The Infinite Gauntlet." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>100% Free Entry</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Feb 2027: The Infinite Gauntlet</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>TRK-17 Championship ELO + 0.075&times; TRK-16 Weight</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#sunday-mega-simulator">Launch Gauntlet &amp; Audit Simulator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#inaugural-gauntlet">Inspect Feb 2027 Edition Rules</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "sunday-mega.hero",
        svgType: "matrix",
        accent: "amber",
        ariaLabel: "Sunday Mega Flagship Infinite Gauntlet Visual",
        alt: "Championship emerald and gold obsidian geometric trophy core",
        liveLabel: "FEB 2027 LAUNCH · 42-ENGINE",
        tag: "TOTAL + 1 AUDIT",
        stats: [
          { label: "Stream Clock", value: "60:00 Speed-Run", accent: "amber" },
          { label: "Attempts", value: "Max 3 · No Return", accent: "cyan" },
          { label: "All-Rounder", value: "0.075× TRK-16 Weight", accent: "green" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Sunday Mega Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">60 min</span>' +
      '<span class="ae-kpi-label">Infinite Gauntlet Clock</span>' +
      '<span class="ae-kpi-sub">Continuous Zero-Dashboard speed-run</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">3 Tries</span>' +
      '<span class="ae-kpi-label">Max Per Problem</span>' +
      '<span class="ae-kpi-sub">Permanent lock on Point-of-No-Return skip</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">Total + 1</span>' +
      '<span class="ae-kpi-label">4-Stage Audit Pipeline</span>' +
      '<span class="ae-kpi-sub">Gemini Auto-Fix + HQ + Tier 4/5 sign-off</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">0.075×</span>' +
      '<span class="ae-kpi-label">TRK-16 All-Rounder Weight</span>' +
      '<span class="ae-kpi-sub">From non-monotonic TRK-17 + ×N Medals</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Flagship Architecture",
        title: "Sunday Mega #01 Blueprint",
        ariaLabel: "Sunday Mega Snapshot",
        badge: "SPEC 03",
        rows: [
          { label: "Inaugural Launch", value: "February 2027 Full Launch", accent: "amber" },
          { label: "Gauntlet Clock & UI", value: "60m · Zero-Dashboard Stream" },
          { label: "AI Authoring Stress-Test", value: "42-Engine Unlimited Stream", accent: "cyan" },
          { label: "Attempt & Skip Rule", value: "Max 3 Tries · Point-of-No-Return" },
          { label: "Audit Buffer Rule", value: "Total + 1 Backup + Gemini Auto-Fix", accent: "violet" },
          { label: "Legacy Achievement", value: "Gauntlet Pioneer Badge" },
          { label: "Release Wave", value: "V4.0+ (Feb 2027 Full Launch)" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderInauguralSection(spec) {
    var ruleIcons = ["gauntlet", "clock", "lock", "trophy"];
    var rulesHtml = spec.inauguralEdition.rules
      .map(function (r, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "sunday-mega.card." + idx,
            iconKey: ruleIcons[idx % ruleIcons.length],
            badge: "Gauntlet Directive 0" + (idx + 1),
            alt: r.label,
            compact: true
          }) +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(r.label) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(r.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="inaugural-gauntlet">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">February 2027 Inaugural Edition</div>' +
      '<h2 class="ae-h2">' +
      global.AE_RENDER.esc(spec.inauguralEdition.name) +
      "</h2>" +
      '<p class="ae-prose">Designed as a 60-minute endurance speed-run powered by the 42-Engine AI core, Sunday Mega #01 awards every participant the historic "Gauntlet Pioneer" legacy badge.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      rulesHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderCustomRulesAndAuditSection(spec) {
    var customIcons = ["spark", "shield", "hack", "elo"];
    var customHtml = spec.customRulesAndSafeguards
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: customIcons[idx % customIcons.length],
            kicker: "Safeguard Rule",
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

    var auditIcons = ["forge", "spark", "shield", "trophy"];
    var auditDiagrams = ["pipeline-steps", "shield-grid", "network-nodes", "tier-pyramid"];
    var auditAccents = ["amber", "cyan", "violet", "green"];
    var auditHtml = spec.auditPipeline
      .map(function (st, idx) {
        var accent = auditAccents[idx % auditAccents.length];
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: auditIcons[idx % auditIcons.length],
            kicker: st.stage,
            title: st.name,
            accent: accent
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(st.detail) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(auditDiagrams[idx % auditDiagrams.length], accent) +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="custom-safeguards">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Governance, Contract &amp; ELO Mechanics</div>' +
      '<h2 class="ae-h2">Setter Customizability, Locked Safeguards &amp; Championship ELO</h2>' +
      '<p class="ae-prose">While edition formats, point scales, rating boundaries, and optional 3–6h Hacking evolve, core anti-cheat and Contract protections never relax.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 52px;">' +
      customHtml +
      "</div>" +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Quality Assurance Protocol</div>' +
      '<h2 class="ae-h2">4-Stage Audit Pipeline &amp; Total + 1 Backup Problem Rule</h2>' +
      '<p class="ae-prose">Every custom Sunday Mega round passes through 4 sequential authoring, AI auto-repair, independent HQ human audit, and senior ratification gates.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      auditHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderGauntletSimulatorPanels() {
    var g = simState.gauntlet;
    var prob = getCurrentProblem(g.streamNumber);
    var outOfTime = g.clockSec <= 0;
    var attemptsRemaining = g.maxAttempts - g.attemptsUsed;
    var potentialPts = g.mcqUnlocked ? prob.mcqPoints : prob.basePoints;

    var lockedHtml =
      g.lockedProblems.length === 0
        ? '<span style="color: var(--text-dim);">None yet</span>'
        : g.lockedProblems
            .map(function (tag) {
              return global.AE_RENDER.esc(tag);
            })
            .join(" · ");

    var logHtml = g.log
      .map(function (line) {
        return (
          '<li style="padding-block: 4px; border-bottom: 1px solid var(--border-hairline);">' +
          global.AE_RENDER.esc(line) +
          "</li>"
        );
      })
      .join("");

    var controlsHtml =
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Mandatory Checkpoint &amp; Answer Mode</div>' +
      '<div class="ae-sim-btn-grid">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
      (g.checkpointDone ? " is-active" : "") +
      '" id="ae-sm-checkpoint"' +
      (outOfTime ? " disabled" : "") +
      ">" +
      (g.checkpointDone ? "Checkpoint Completed" : "Complete Checkpoint (Required)") +
      "</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber' +
      (g.mcqUnlocked ? " is-active" : "") +
      '" id="ae-sm-mcq"' +
      (outOfTime ? " disabled" : "") +
      ">" +
      (g.mcqUnlocked ? "MCQ Unlocked (" + prob.mcqPoints + " pts)" : "Unlock Optional MCQ (" + prob.mcqPoints + " pts)") +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Stream Submission &amp; Point-of-No-Return Skip</div>' +
      '<div class="ae-sim-btn-grid">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green" id="ae-sm-solve"' +
      (outOfTime ? " disabled" : "") +
      ">Submit Correct (+" +
      potentialPts +
      " pts)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson" id="ae-sm-wrong"' +
      (outOfTime ? " disabled" : "") +
      ">Submit Wrong (" +
      attemptsRemaining +
      " left)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber" id="ae-sm-skip"' +
      (outOfTime ? " disabled" : "") +
      ">Skip (Point of No Return)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--glass" id="ae-sm-tick"' +
      (outOfTime ? " disabled" : "") +
      ">Advance Clock (-5m)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson" id="ae-sm-reset">Reset Gauntlet</button>' +
      "</div>" +
      "</div>";

    var outputHtml =
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(prob.label + (prob.hasProof ? " · Proof Required" : " · Numeric")) +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">' +
      (outOfTime ? "60:00 Gauntlet Ended" : global.AE_RENDER.esc(prob.id + " (Live 42-Engine Stream)")) +
      "</h3>" +
      "</div>" +
      '<div class="mono ae-accent-amber" style="font-size: 1.6rem; font-weight: 700;">' +
      formatClock(g.clockSec) +
      "</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge("Rated · +25% K-Boost", "rated") +
      global.AE_RENDER.statusBadge(outOfTime ? "60m Expired" : "Active 42-Engine Stream", outOfTime ? "locked" : "eligible") +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Gauntlet Score</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="sm-score" data-count-decimals="1" data-count-to="' +
      g.score +
      '" data-count-suffix=" pts">' +
      g.score +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Attempts on Current Problem</span><span class="ae-blueprint-val">' +
      g.attemptsUsed +
      " / " +
      g.maxAttempts +
      " used</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Solved / Skipped / Exhausted</span><span class="ae-blueprint-val">' +
      g.solvedCount +
      " / " +
      g.skippedLockedCount +
      " / " +
      g.exhaustedLockedCount +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Permanently Locked (No Return)</span><span class="ae-blueprint-val" style="font-size: 0.78rem;">' +
      lockedHtml +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Legacy Achievement</span><span class="ae-blueprint-val ae-accent-amber">Gauntlet Pioneer (Feb 2027)</span></li>' +
      "</ul>" +
      '<div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label" style="margin-bottom: 8px; font-size: 0.8rem;">Live Stream Event Log</div>' +
      '<ul class="mono" style="list-style: none; margin: 0; padding: 0; font-size: 0.76rem; color: var(--text-muted);">' +
      logHtml +
      "</ul>" +
      "</div>";

    return { controlsHtml: controlsHtml, outputHtml: outputHtml };
  }

  function renderAuditSimulatorPanels() {
    var a = simState.audit;
    var authoredCount = a.plannedTotal + 1;
    var liveCount = authoredCount;
    var droppedCount = 0;
    var backupStatus = "Automatically included in live contest";
    var setterEloImpact = "Zero penalty (100% clean audit)";
    var stage2Summary =
      "All " + authoredCount + " problems passed Gemini AI checks cleanly. Backup problem #B1 stays in the live contest.";

    if (a.stage2Outcome === "minor-autofix") {
      liveCount = authoredCount;
      droppedCount = 0;
      backupStatus = "Automatically included (no problem dropped)";
      setterEloImpact = "Zero penalty (Gemini auto-fixed minor flaw)";
      stage2Summary =
        "Gemini detected a minor numerical/solution flaw on 1 problem and auto-fixed it rather than discarding it. Backup #B1 remains included.";
    } else if (a.stage2Outcome === "fundamental-drop") {
      liveCount = a.plannedTotal;
      droppedCount = 1;
      backupStatus = "Activated to replace dropped problem";
      setterEloImpact = "System slash to non-monotonic TRK-18 Contribution / TRK-19 HQ Merit ELO";
      stage2Summary =
        "Gemini dropped 1 fundamentally invalid problem (TRK-18/TRK-19 ELO slash). The +1 Backup problem replaces it so " +
        a.plannedTotal +
        " problems advance to HQ Human Audit.";
    }

    var totalOptions = [6, 8, 10, 12].map(function (n) {
      return {
        value: String(n),
        label: "Planned Total: " + n + " (+1 Backup = " + (n + 1) + ")"
      };
    });
    var totalSelectHtml = global.AE_RENDER.renderSelect(
      "ae-sm-total-select",
      "",
      totalOptions,
      String(a.plannedTotal),
      "Planned Contest Problem Count"
    );

    var outcomeBtns = [
      { id: "all-valid", label: "All Valid (No Drops)" },
      { id: "minor-autofix", label: "Minor Flaw -> Gemini Auto-Fix" },
      { id: "fundamental-drop", label: "Fundamental Invalidity -> Dropped" }
    ]
      .map(function (opt) {
        var active = a.stage2Outcome === opt.id ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-sm-audit-outcome="' +
          opt.id +
          '">' +
          global.AE_RENDER.esc(opt.label) +
          "</button>"
        );
      })
      .join("");

    var controlsHtml =
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-sm-total-select">1. Planned Contest Problem Count (Total + 1 Rule)</label>' +
      totalSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Stage 2 Gemini AI Audit Outcome</div>' +
      '<div class="ae-sim-btn-grid">' +
      outcomeBtns +
      "</div>" +
      "</div>";

    var outputHtml =
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">4-Stage Audit Pipeline Output</div>' +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">Final Live Contest Problem Count</h3>' +
      "</div>" +
      '<div class="mono ae-accent-violet" style="font-size: 1.6rem; font-weight: 700;" data-count-key="sm-live" data-count-to="' +
      liveCount +
      '" data-count-suffix=" Problems">' +
      liveCount +
      " Problems</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge("Total + 1 Ratified", "eligible") +
      global.AE_RENDER.statusBadge("COI Locked · Setter Blind", "locked") +
      "</div>" +
      '<p class="ae-prose" style="margin-top: 12px; font-size: 0.875rem;">' +
      global.AE_RENDER.esc(stage2Summary) +
      "</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Stage 1 · Authored Set (Total + 1)</span><span class="ae-blueprint-val">' +
      authoredCount +
      " problems (" +
      a.plannedTotal +
      " + 1 Backup)</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Stage 2 · Gemini AI Drops</span><span class="ae-blueprint-val ae-accent-cyan">' +
      droppedCount +
      " dropped</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Backup Problem Resolution</span><span class="ae-blueprint-val ae-accent-amber">' +
      global.AE_RENDER.esc(backupStatus) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Setter TRK-18 / TRK-19 ELO</span><span class="ae-blueprint-val">' +
      global.AE_RENDER.esc(setterEloImpact) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Stage 3 · Independent HQ Audit</span><span class="ae-blueprint-val">Human test-solve of ' +
      liveCount +
      " problems</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Stage 4 · Final Ratification</span><span class="ae-blueprint-val">Tier 4 (Chief Arbiter) or Tier 5 (Prime Sovereign)</span></li>' +
      "</ul>";

    return { controlsHtml: controlsHtml, outputHtml: outputHtml };
  }

  function renderSimulatorSection() {
    var activePanels =
      simState.activeTab === "gauntlet"
        ? renderGauntletSimulatorPanels()
        : renderAuditSimulatorPanels();

    return (
      '<section class="ae-section" id="sunday-mega-simulator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Infinite Gauntlet Stream &amp; Audit Simulator</h2>' +
      '<p class="ae-prose">Switch between the 60-minute Infinite Gauntlet AI stream (3 attempts, Checkpoint gate, Point-of-No-Return skip) and the Total + 1 Gemini Auto-Fix Audit Pipeline.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">Simulator Mode</div>' +
      '<div class="ae-segmented">' +
      '<button type="button" class="ae-seg-btn' +
      (simState.activeTab === "gauntlet" ? " is-active" : "") +
      '" data-sm-tab="gauntlet">Infinite Gauntlet Stream</button>' +
      '<button type="button" class="ae-seg-btn' +
      (simState.activeTab === "audit" ? " is-active" : "") +
      '" data-sm-tab="audit">Total + 1 &amp; Gemini Audit</button>' +
      "</div>" +
      "</div>" +
      activePanels.controlsHtml +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-sm-results">' +
      activePanels.outputHtml +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateSimulatorInPlace() {
    var simSection = doc.getElementById("sunday-mega-simulator");
    if (!simSection) return;
    var temp = doc.createElement("div");
    temp.innerHTML = renderSimulatorSection();
    var nextSection = temp.firstElementChild;
    if (nextSection) {
      simSection.innerHTML = nextSection.innerHTML;
      bindSimulatorEvents();
      var resEl = doc.getElementById("ae-sm-results");
      if (resEl && global.AE_RENDER.animateNumbers) {
        global.AE_RENDER.animateNumbers(resEl);
      }
    }
  }

  function bindSimulatorEvents() {
    var simSection = doc.getElementById("sunday-mega-simulator");
    if (!simSection) return;

    var tabBtns = simSection.querySelectorAll("[data-sm-tab]");
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener("click", function () {
        simState.activeTab = this.getAttribute("data-sm-tab") || "gauntlet";
        updateSimulatorInPlace();
      });
    }

    var checkpointBtn = doc.getElementById("ae-sm-checkpoint");
    if (checkpointBtn) {
      checkpointBtn.addEventListener("click", function () {
        simState.gauntlet.checkpointDone = true;
        addGauntletLog(
          getCurrentProblem(simState.gauntlet.streamNumber).id + " intermediate Checkpoint verified."
        );
        updateSimulatorInPlace();
      });
    }

    var mcqBtn = doc.getElementById("ae-sm-mcq");
    if (mcqBtn) {
      mcqBtn.addEventListener("click", function () {
        simState.gauntlet.mcqUnlocked = !simState.gauntlet.mcqUnlocked;
        addGauntletLog(
          getCurrentProblem(simState.gauntlet.streamNumber).id +
            (simState.gauntlet.mcqUnlocked ? " MCQ mode unlocked." : " switched back to full numeric/proof mode.")
        );
        updateSimulatorInPlace();
      });
    }

    var solveBtn = doc.getElementById("ae-sm-solve");
    if (solveBtn) {
      solveBtn.addEventListener("click", function () {
        var g = simState.gauntlet;
        if (g.clockSec <= 0) return;
        if (!g.checkpointDone) {
          addGauntletLog(
            "Checkpoint required before final submission on " + getCurrentProblem(g.streamNumber).id + "."
          );
          updateSimulatorInPlace();
          return;
        }
        var prob = getCurrentProblem(g.streamNumber);
        var pts = g.mcqUnlocked ? prob.mcqPoints : prob.basePoints;
        g.score += pts;
        g.solvedCount += 1;
        advanceStream(prob.id + " solved (+" + pts + " pts).", null);
        updateSimulatorInPlace();
      });
    }

    var wrongBtn = doc.getElementById("ae-sm-wrong");
    if (wrongBtn) {
      wrongBtn.addEventListener("click", function () {
        var g = simState.gauntlet;
        if (g.clockSec <= 0) return;
        var prob = getCurrentProblem(g.streamNumber);
        g.attemptsUsed += 1;
        if (g.attemptsUsed >= g.maxAttempts) {
          g.exhaustedLockedCount += 1;
          advanceStream(
            prob.id + " exhausted 3/3 attempts and locked.",
            "3/3 Failed"
          );
        } else {
          addGauntletLog(
            prob.id +
              " wrong submission (Attempt " +
              g.attemptsUsed +
              " of 3). Immediate retry permitted."
          );
        }
        updateSimulatorInPlace();
      });
    }

    var skipBtn = doc.getElementById("ae-sm-skip");
    if (skipBtn) {
      skipBtn.addEventListener("click", function () {
        var g = simState.gauntlet;
        if (g.clockSec <= 0) return;
        var prob = getCurrentProblem(g.streamNumber);
        g.skippedLockedCount += 1;
        advanceStream(
          prob.id + " permanently locked via Point-of-No-Return skip.",
          "Skipped · Locked"
        );
        updateSimulatorInPlace();
      });
    }

    var tickBtn = doc.getElementById("ae-sm-tick");
    if (tickBtn) {
      tickBtn.addEventListener("click", function () {
        var g = simState.gauntlet;
        g.clockSec = Math.max(0, g.clockSec - 300);
        addGauntletLog(
          g.clockSec === 0
            ? "60:00 Gauntlet clock expired — stream ended."
            : "Simulated -5m elapsed (" + formatClock(g.clockSec) + " remaining)."
        );
        updateSimulatorInPlace();
      });
    }

    var resetBtn = doc.getElementById("ae-sm-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        simState.gauntlet = createInitialGauntlet();
        updateSimulatorInPlace();
      });
    }

    var totalSel = doc.getElementById("ae-sm-total-select");
    if (totalSel) {
      totalSel.addEventListener("change", function () {
        simState.audit.plannedTotal = parseInt(this.value, 10) || 10;
        updateSimulatorInPlace();
      });
    }

    var outcomeBtns = simSection.querySelectorAll("[data-sm-audit-outcome]");
    for (var k = 0; k < outcomeBtns.length; k++) {
      outcomeBtns[k].addEventListener("click", function () {
        simState.audit.stage2Outcome =
          this.getAttribute("data-sm-audit-outcome") || "all-valid";
        updateSimulatorInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/sunday-mega/" && Boolean(doc.getElementById("contest-sunday-mega-app"));
  }

  function renderSundayMegaTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "sunday-mega-workflow",
      kicker: "Sunday Arena Rhythm",
      heading: "Rotating Weekly Mega Lifecycle & +25% K-Factor Settlement",
      intro: "From Inaugural Infinite Gauntlet streams to 4-Stage Total + 1 custom events, every Sunday culminates in high-weight All-Rounder rating updates.",
      steps: [
        {
          step: "01",
          phase: "Weekly Theme Reveal",
          badge: "Every Sunday",
          title: "Gauntlet Stream or Custom Sunday Mega",
          detail: "Sunday rotates between the 42-Engine Infinite Gauntlet AI stream and community-voted or Total + 1 HQ custom-authored Mega contests.",
          iconKey: "spark",
          accent: "amber"
        },
        {
          step: "02",
          phase: "4-Stage Audit",
          badge: "Total + 1",
          title: "Gemini Auto-Fix + HQ Independent Solve",
          detail: "Custom Mega sets require +1 Backup authoring; Gemini fixes minor slips with 0 penalty while HQ officers test-solve before deployment.",
          iconKey: "forge",
          accent: "cyan"
        },
        {
          step: "03",
          phase: "Live 60m Stream",
          badge: "Checkpoint Gate",
          title: "Mandatory Checkpoint & Point-of-No-Return",
          detail: "In Infinite Gauntlet, every problem requires completing an intermediate checkpoint before final submission, with permanent lock on skip.",
          iconKey: "timeline",
          accent: "green"
        },
        {
          step: "04",
          phase: "Rating & Legacy",
          badge: "+25% K-Boost",
          title: "High-Leverage Settlement & Gauntlet Pioneer",
          detail: "Sunday Mega delivers a +25% K-Factor boost on rating movement; the Inaugural event awards the exclusive Gauntlet Pioneer badge.",
          iconKey: "trophy",
          accent: "violet"
        }
      ]
    });
  }

  function renderSundayMegaDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "sunday-mega-deep-dive",
      kicker: "Mechanics Deep-Dive",
      heading: "Deep-Dive: Infinite Gauntlet Decision Theory & +25% K-Boost",
      cards: [
        {
          imageKey: "sunday-mega.deep.0",
          iconKey: "spark",
          kicker: "Stream Strategy",
          tag: "3 Attempts Max",
          title: "Point-of-No-Return Skipping vs Exhaustion Risk",
          detail: "Because skipped problems lock permanently and cannot be revisited later in the 60-minute Gauntlet, deciding when to commit attempts 2/3 or cut losses drives top-tier finish separation.",
          bullets: [
            "Optional MCQ cuts points but protects against 3/3 lockout",
            "Checkpoint must be cleared before final answer unlocks",
            "Live 42-Engine AI scales difficulty across stream steps"
          ],
          diagram: "pipeline-steps",
          accent: "amber"
        },
        {
          imageKey: "sunday-mega.deep.1",
          iconKey: "elo",
          kicker: "Rating Leverage",
          tag: "+25% K-Boost",
          title: "Accelerated Arena Movement Without Cross-Track Leakage",
          detail: "Sunday Mega amplifies K-factor by +25% for faster rating discovery while keeping all updates strictly compliant with QPRT-4 ink watermarks and peer hacking rules.",
          bullets: [
            "Top-100 community format vote shapes custom Mega Sundays",
            "Peer Hacking active during post-contest window",
            "COI lock bars problem authors from competing"
          ],
          diagram: "elo-bars",
          accent: "green"
        }
      ]
    });
  }

  function renderSundayMegaFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "sunday-mega-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Sunday Mega, Infinite Gauntlet & Voting Edge-Cases",
      items: [
        {
          tag: "No Return",
          question: "Can I revisit a skipped problem during Overtime in the Infinite Gauntlet?",
          answer: "No. Unlike General Mode's Overtime Loop, skipping a problem in Infinite Gauntlet triggers a Point-of-No-Return permanent lock and advances the 42-Engine AI stream immediately."
        },
        {
          tag: "K-Factor",
          question: "Does +25% K-Boost apply to negative rating changes if I underperform?",
          answer: "Yes. A +25% K-Factor scales expectation sensitivity symmetrically for both positive gains above expectation and drops below expectation."
        },
        {
          tag: "Voting Rule",
          question: "Who gets to vote on the custom Sunday Mega theme?",
          answer: "Verified Top-100 ranked competitors propose and vote on custom Sunday Mega format variations whenever a non-Gauntlet community Sunday Mega is scheduled."
        },
        {
          tag: "V4.0+ Wave",
          question: "Why does Sunday Mega #01 launch in February 2027 instead of December 2026?",
          answer: "December 2026 focuses on V1.0 Pure General (#05 Mixed), V2.0 Expert Mode + Portal #10 Forge (Dec 20), and the Dec 21–22 BdMO Warm-Up Championship, while Mid-Jan–Mar 2027 rolls out single-domain #01–#04 arenas. V4.0+ in Feb 2027 unleashes the full 42-Engine AI Sunday Mega #01: The Infinite Gauntlet."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-sunday-mega-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.sundayMegaSpec;

    root.innerHTML =
      renderHeroSection(spec) +
      renderInauguralSection(spec) +
      renderCustomRulesAndAuditSection(spec) +
      renderSimulatorSection() +
      renderSundayMegaTimelineSection() +
      renderSundayMegaDeepDiveSection() +
      renderSundayMegaFaqSection();

    bindSimulatorEvents();
  }

  if (isExpectedPage()) {
    if (doc.readyState === "loading") {
      doc.addEventListener("DOMContentLoaded", renderPage);
    } else {
      renderPage();
    }
  }
})(window, document);
