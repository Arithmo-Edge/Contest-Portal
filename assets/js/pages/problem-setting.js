/**
 * Arithmo-Edge: Problem Setting & Portal #10 Arithmo Forge Standards
 * Dynamic specification renderer & Interactive Forge Setter Eligibility & Total + 1 Audit Simulator
 */
(function (global, doc) {
  "use strict";

  var simState = {
    overallAllRounderElo: 1620,
    cleanMatchStreak: 6,
    hasAntiCheatFlag: false,
    contributionElo: 210,
    targetProblems: 8,
    minorAutoFixes: 2,
    invalidDropped: 0,
    isHqAuthor: false
  };

  function evaluateForgeAndAudit() {
    var meritUnlocked =
      simState.overallAllRounderElo >= 1500 &&
      simState.cleanMatchStreak >= 6 &&
      !simState.hasAntiCheatFlag;

    var hqTier1Eligible =
      simState.contributionElo >= 200 &&
      simState.cleanMatchStreak >= 6 &&
      !simState.hasAntiCheatFlag;

    var milestones = [50, 100, 250, 500].filter(function (m) {
      return simState.contributionElo >= m;
    });

    var draftedCount = simState.targetProblems + 1;
    var survivingCount = Math.max(0, draftedCount - simState.invalidDropped);
    var backupIncludedInLive = simState.invalidDropped === 0;
    var liveSetCount = Math.min(simState.targetProblems + (backupIncludedInLive ? 1 : 0), survivingCount);

    var eloPenaltyNote =
      simState.invalidDropped > 0
        ? "Setter " +
          (simState.isHqAuthor ? "HQ Merit ELO (TRK-19)" : "Contribution ELO (TRK-18)") +
          " slashed for " +
          simState.invalidDropped +
          " fundamentally invalid draft" +
          (simState.invalidDropped > 1 ? "s" : "")
        : "Zero ELO penalty — +1 Backup problem automatically included in live Sunday Mega round";

    return {
      meritUnlocked: meritUnlocked,
      hqTier1Eligible: hqTier1Eligible,
      milestones: milestones,
      draftedCount: draftedCount,
      survivingCount: survivingCount,
      liveSetCount: liveSetCount,
      backupIncludedInLive: backupIncludedInLive,
      eloPenaltyNote: eloPenaltyNote
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Portal #10 · Arithmo Forge &amp; Audit Architecture</div>' +
      '<h1 class="ae-h1">Problem Setting &amp; Portal #10 Arithmo Forge Standards</h1>' +
      '<p class="ae-lead">' +
      "Structured problem authoring across 4 setter pathways, governed by a 5-pillar symbolic and plagiarism validation pipeline, " +
      "3-Stage Standard and 4-Stage Sunday Mega Total + 1 audits with Gemini Auto-Fix, and Cloudflare Worker COI lock." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>1500+ ELO &amp; 6 Clean Matches</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>5-Pillar Validation Pipeline</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Total + 1 Backup Rule</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Hardware COI Lock</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#forge-simulator">Launch Eligibility &amp; Total + 1 Simulator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#forge-validation">Inspect 5-Pillar Pipeline</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "problem-setting.hero",
        svgType: "matrix",
        accent: "cyan",
        ariaLabel: "Portal #10 Arithmo Forge Validation Pipeline HUD",
        alt: "Neon emerald obsidian cryptographic authoring core",
        liveLabel: "PORTAL #10 · 5 PILLARS",
        tag: "COI HARDWARE LOCK",
        stats: [
          { label: "Merit Gate", value: "1500+ ELO · 6 Clean", accent: "green" },
          { label: "PlagioGuard", value: "<=75% Cutoff", accent: "amber" },
          { label: "Mega Buffer", value: "Total + 1 Rule", accent: "violet" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Problem Setting Key Metrics">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">4 Pathways</span>' +
      '<span class="ae-kpi-label">Authoring Entry Routes</span>' +
      '<span class="ae-kpi-sub">Merit, Guest, HQ T1–T2 &amp; Portal #09 Mentors</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">5 Pillars</span>' +
      '<span class="ae-kpi-label">Automated Validation</span>' +
      '<span class="ae-kpi-sub">PlagioGuard, RedTeam, SymPy, Calibrator, Legal</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">Total + 1</span>' +
      '<span class="ae-kpi-label">Sunday Mega Backup Rule</span>' +
      '<span class="ae-kpi-sub">Auto-fixed by Gemini or +1 enters live set</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">10–50 pts</span>' +
      '<span class="ae-kpi-label">Expert Setter Weights</span>' +
      '<span class="ae-kpi-sub">2–5 max attempts · Checkpoints · +5..+20 Hack</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Portal #10 Specifications",
        title: "Arithmo Forge Parameters",
        ariaLabel: "Arithmo Forge Summary",
        badge: "PORTAL #10",
        rows: [
          { label: "Merit Setter Gate", value: "1500+ ELO · 6 Clean Matches", accent: "cyan" },
          { label: "Custom Contest Host", value: "$2.49 Forge Host Token (or $2.00 Clash)" },
          { label: "PlagioGuard Cutoff", value: ">75% Similarity Blocked", accent: "amber" },
          { label: "Sunday Mega Audit", value: "4-Stage · Total + 1 & Gemini Auto-Fix", accent: "violet" },
          { label: "COI Protection", value: "Cloudflare Worker Token Lock" },
          { label: "Wallet & HQ Thresholds", value: "+50/+100/+250/+500 · HQ T1 at +200" },
          { label: "Portal #10 Launch", value: "Dec 20, 2026 (V2.0 · Pre-BdMO)", accent: "cyan" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderPathwaysAndControlsSection(spec) {
    var pwIcons = ["forge", "spark", "shield", "academy"];
    var pathwayCards = spec.pathways
      .map(function (p, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "problem-setting.card." + idx,
            iconKey: pwIcons[idx % pwIcons.length],
            badge: p.tag,
            alt: p.name + " pathway banner",
            compact: true
          }) +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(p.name) +
          "</h3>" +
          '<div class="mono ae-accent-amber" style="font-size: 0.8rem;">' +
          global.AE_RENDER.esc(p.requirement) +
          "</div>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(p.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var ctrlIcons = ["lock", "shield", "elo", "trophy"];
    var controlCards = spec.controlsAndCoi
      .map(function (c, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: ctrlIcons[idx % ctrlIcons.length],
            kicker: "Forge Control 0" + (idx + 1),
            title: c.label,
            accent: "green"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(c.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="forge-pathways">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Authoring Access &amp; Setter Controls</div>' +
      '<h2 class="ae-h2">4 Pathways to Author Problems &amp; Conflict-of-Interest Safeguards</h2>' +
      '<p class="ae-prose">Access to Portal #10 opens through merit, Tier 4/5 invitation, HQ officer appointment, or verified Portal #09 institutional mentoring, paired with strict Cloudflare Worker COI locks.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 36px;">' +
      pathwayCards +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      controlCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderValidationAndAuditSection(spec) {
    var valIcons = ["shield", "hack", "proof", "elo", "lock"];
    var valDiagrams = ["shield-grid", "radar-matrix", "pipeline-steps", "elo-bars", "split-ratio"];
    var valAccents = ["green", "violet", "cyan", "amber", "green"];
    var pillarCards = spec.validationPillars
      .map(function (v, idx) {
        var accent = valAccents[idx % valAccents.length];
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: valIcons[idx % valIcons.length],
            kicker: v.pillar,
            badge: v.threshold,
            title: v.name,
            accent: accent
          }) +
          '<p class="ae-prose" style="font-size: 0.86rem;">' +
          global.AE_RENDER.esc(v.detail) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(valDiagrams[idx % valDiagrams.length], accent) +
          "</article>"
        );
      })
      .join("");

    var stageIcons = ["forge", "spark", "shield", "trophy"];
    var stageCards = spec.auditPipelines.sundayMegaStages
      .map(function (st, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: stageIcons[idx % stageIcons.length],
            kicker: "Total + 1 Pipeline",
            title: st.stage,
            accent: "amber"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(st.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="forge-validation">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Symbolic, Red-Team &amp; Originality Verification</div>' +
      '<h2 class="ae-h2">5-Pillar Automated Validation Pipeline</h2>' +
      '<p class="ae-prose">Before human test-solving begins, every draft clears automated structural similarity, edge-case attack, symbolic execution, rating mapping, and signed originality checks.</p>' +
      "</div>" +
      '<div class="ae-bento-3" style="margin-bottom: 44px;">' +
      pillarCards +
      "</div>" +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">3-Stage Standard vs 4-Stage Total + 1 Backup</div>' +
      '<h2 class="ae-h2">Standard Rated &amp; Sunday Mega Audit Pipelines</h2>' +
      '<p class="ae-prose">' +
      global.AE_RENDER.esc(spec.auditPipelines.standardRatedSummary) +
      "</p>" +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      stageCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSimulatorSection() {
    var ev = evaluateForgeAndAudit();
    var milestoneLabel =
      ev.milestones.length > 0
        ? ev.milestones.map(function (m) { return "+" + m; }).join(", ") + " Wallet Credit Tiers Unlocked"
        : "No Wallet Credit Milestone Yet (First at +50 Contribution ELO)";

    return (
      '<section class="ae-section" id="forge-simulator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Forge Setter Eligibility &amp; Total + 1 Audit Simulator</h2>' +
      '<p class="ae-prose">Test merit-based Portal #10 Setter eligibility against the 1500+ RMS All-Rounder ELO &amp; 6 clean match gates, inspect non-monotonic TRK-18 Contribution ELO milestones (mutually exclusive with HQ staff TRK-19 HQ Merit ELO), and simulate the 4-Stage Sunday Mega Total + 1 Gemini Auto-Fix pipeline.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Overall All-Rounder ELO (Threshold 1500+): <span class="mono ae-accent-cyan" id="ae-ps-elo-val">' +
      simState.overallAllRounderElo +
      " ELO</span></div>" +
      '<input type="range" id="ae-ps-elo" min="600" max="3200" step="25" value="' +
      simState.overallAllRounderElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Overall All-Rounder ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Consecutive Clean Rated Matches (Threshold 6): <span class="mono ae-accent-violet" id="ae-ps-streak-val">' +
      simState.cleanMatchStreak +
      " matches</span></div>" +
      '<input type="range" id="ae-ps-streak" min="0" max="12" step="1" value="' +
      simState.cleanMatchStreak +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Clean rated match streak" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Current Contribution ELO (+50/+100/+250/+500, HQ +200): <span class="mono ae-accent-amber" id="ae-ps-contrib-val">+' +
      simState.contributionElo +
      " ELO</span></div>" +
      '<input type="range" id="ae-ps-contrib" min="0" max="600" step="10" value="' +
      simState.contributionElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Contribution ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. Integrity &amp; Author Profile</div>' +
      '<div class="ae-sim-btn-grid">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson' +
      (simState.hasAntiCheatFlag ? " is-active" : "") +
      '" id="ae-ps-flag-btn">Active Anti-Cheat Flag</button>' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
      (simState.isHqAuthor ? " is-active" : "") +
      '" id="ae-ps-hq-btn">Internal HQ Officer Author</button>' +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">5. Sunday Mega Target Problems: <span class="mono ae-accent-cyan" id="ae-ps-target-val">' +
      simState.targetProblems +
      " (+1 Backup = " +
      ev.draftedCount +
      " Drafted)</span></div>" +
      '<input type="range" id="ae-ps-target" min="4" max="12" step="1" value="' +
      simState.targetProblems +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Sunday Mega target problems" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">6. Stage 2 Gemini AI Audit Outcomes</div>' +
      '<div class="ae-grid-2x2" style="gap: 10px;">' +
      '<div><div class="ae-spec-key">Minor Auto-Fixed: <span id="ae-ps-fix-val">' +
      simState.minorAutoFixes +
      '</span></div><input type="range" id="ae-ps-fix" min="0" max="3" step="1" value="' +
      simState.minorAutoFixes +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Minor errors auto-fixed by Gemini" /></div>' +
      '<div><div class="ae-spec-key">Invalid Dropped: <span id="ae-ps-drop-val">' +
      simState.invalidDropped +
      '</span></div><input type="range" id="ae-ps-drop" min="0" max="2" step="1" value="' +
      simState.invalidDropped +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Fundamentally invalid problems dropped" /></div>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-ps-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">Portal #10 Merit Gate &amp; Total + 1 Telemetry</div>' +
      '<h3 class="ae-h2" style="font-size: 1.32rem;">' +
      (ev.meritUnlocked ? "Merit Custom Setter UNLOCKED" : "Merit Custom Setter LOCKED") +
      "</h3>" +
      "</div>" +
      '<div class="mono ' +
      (ev.meritUnlocked ? "ae-accent-cyan" : "ae-accent-amber") +
      '" style="font-size: 1.25rem; font-weight: 700;" data-count-key="ps-live-count" data-count-to="' +
      ev.liveSetCount +
      '" data-count-suffix=" Live Problems">' +
      ev.liveSetCount +
      " Live Problems</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        ev.meritUnlocked ? "Eligible · Merit Forge Unlocked" : "Locked (<1500 / Clean Gate)",
        ev.meritUnlocked ? "eligible" : "strike"
      ) +
      global.AE_RENDER.statusBadge(
        ev.hqTier1Eligible ? "Eligible · HQ Tier 1 (+200)" : "HQ T1 Needs +200 Contrib",
        ev.hqTier1Eligible ? "rated" : "unrated"
      ) +
      global.AE_RENDER.statusBadge("COI Locked · Worker Token", "locked") +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Merit Gate (1500+ ELO &amp; 6 Clean)</span><span class="ae-blueprint-val ' +
      (ev.meritUnlocked ? "ae-accent-cyan" : "ae-accent-amber") +
      '" style="font-size: 0.8rem;">' +
      (ev.meritUnlocked
        ? "UNLOCKED — Eligible ($2.49 Host Token for standalone contests)"
        : "LOCKED — Needs 1500+ ELO, 6 clean matches & 0 anti-cheat flags") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">HQ Tier 1 (+200 Contrib + 6 Clean)</span><span class="ae-blueprint-val ' +
      (ev.hqTier1Eligible ? "ae-accent-violet" : "") +
      '" style="font-size: 0.8rem;">' +
      (ev.hqTier1Eligible ? "ELIGIBLE for Tier 1 (Core Sentinel)" : "Not yet eligible (+200 Contrib + 6 clean needed)") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Contribution ELO Wallet Credits</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(milestoneLabel) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Stage 1 -> Stage 2 Gemini Audit</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      ev.draftedCount +
      " authored (Total + 1) · " +
      simState.minorAutoFixes +
      " auto-fixed · " +
      simState.invalidDropped +
      " dropped</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Backup &amp; ELO Outcome</span><span class="ae-blueprint-val ae-accent-amber" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(ev.eloPenaltyNote) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Stage 3–4 &amp; COI Isolation</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">HQ Human Audit &rarr; Tier 4/5 Ratification · Competing Blocked via Cloudflare Worker COI Lock</span></li>' +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateSimulatorInPlace() {
    var section = doc.getElementById("forge-simulator");
    if (!section) return;

    var ev = evaluateForgeAndAudit();
    var temp = doc.createElement("div");
    temp.innerHTML = renderSimulatorSection();

    var nextRes = temp.querySelector("#ae-ps-results");
    var curRes = section.querySelector("#ae-ps-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      global.AE_RENDER.animateNumbers(curRes);
    }

    var map = [
      ["ae-ps-elo-val", simState.overallAllRounderElo + " ELO"],
      ["ae-ps-streak-val", simState.cleanMatchStreak + " matches"],
      ["ae-ps-contrib-val", "+" + simState.contributionElo + " ELO"],
      ["ae-ps-target-val", simState.targetProblems + " (+1 Backup = " + ev.draftedCount + " Drafted)"],
      ["ae-ps-fix-val", String(simState.minorAutoFixes)],
      ["ae-ps-drop-val", String(simState.invalidDropped)]
    ];
    for (var i = 0; i < map.length; i++) {
      var el = doc.getElementById(map[i][0]);
      if (el) el.textContent = map[i][1];
    }

    var flagBtn = doc.getElementById("ae-ps-flag-btn");
    if (flagBtn) flagBtn.classList.toggle("is-active", simState.hasAntiCheatFlag);

    var hqBtn = doc.getElementById("ae-ps-hq-btn");
    if (hqBtn) hqBtn.classList.toggle("is-active", simState.isHqAuthor);
  }

  function bindEvents() {
    var sliders = [
      ["ae-ps-elo", "overallAllRounderElo"],
      ["ae-ps-streak", "cleanMatchStreak"],
      ["ae-ps-contrib", "contributionElo"],
      ["ae-ps-target", "targetProblems"],
      ["ae-ps-fix", "minorAutoFixes"],
      ["ae-ps-drop", "invalidDropped"]
    ];
    for (var i = 0; i < sliders.length; i++) {
      (function (id, key) {
        var el = doc.getElementById(id);
        if (el) {
          el.addEventListener("input", function () {
            simState[key] = parseInt(this.value, 10) || 0;
            updateSimulatorInPlace();
          });
        }
      })(sliders[i][0], sliders[i][1]);
    }

    var flagBtn = doc.getElementById("ae-ps-flag-btn");
    if (flagBtn) {
      flagBtn.addEventListener("click", function () {
        simState.hasAntiCheatFlag = !simState.hasAntiCheatFlag;
        updateSimulatorInPlace();
      });
    }

    var hqBtn = doc.getElementById("ae-ps-hq-btn");
    if (hqBtn) {
      hqBtn.addEventListener("click", function () {
        simState.isHqAuthor = !simState.isHqAuthor;
        updateSimulatorInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "problem-setting/" && Boolean(doc.getElementById("problem-setting-app"));
  }

  function renderForgeTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "forge-pipeline-timeline",
      kicker: "V2.0 Launch (Dec 20, 2026) · Total + 1 Pipeline",
      heading: "From Merit Gate Unlock to Blind Live Ratification",
      intro: "Portal #10 (Arithmo Forge) launches Dec 20, 2026 (V2.0) ahead of the Dec 21–22 BdMO Warm-Up Championship. Every authored problem clears automated and human verification gates before live deployment.",
      steps: [
        {
          step: "01",
          phase: "Merit Gate",
          badge: "1500+ ELO & 6 Clean",
          title: "Setter Eligibility & COI Token Lock",
          detail: "Authors qualify via 1500+ Overall All-Rounder ELO and 6 consecutive clean rated matches, locking competing eligibility on authored rounds via Cloudflare Worker.",
          iconKey: "lock",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Stage 1 · Drafting",
          badge: "Total + 1 Rule",
          title: "Author Target Set + Mandatory Backup #B1",
          detail: "Setters author all planned problems plus 1 full backup problem in LaTeX/SymPy format with rigorous solution proofs.",
          iconKey: "forge",
          accent: "green"
        },
        {
          step: "03",
          phase: "Stage 2 · AI Audit",
          badge: "Gemini Auto-Fix",
          title: "Automated Mathematical Verification",
          detail: "Gemini validates solvability and automatically repairs minor numerical/solution slips with zero setter penalty; fundamental flaws drop the problem cleanly.",
          iconKey: "bot",
          accent: "amber"
        },
        {
          step: "04",
          phase: "Stages 3–4 · HQ Sign-Off",
          badge: "Tier 4/5 Lock",
          title: "Independent Test-Solve & Live Deployment",
          detail: "Uninvolved HQ officers test-solve the full set before Tier 4 Chief Arbiter or Tier 5 Prime Sovereign ratification deploys it to the Arena.",
          iconKey: "shield",
          accent: "violet"
        }
      ]
    });
  }

  function renderForgeDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "forge-mechanics-deep-dive",
      kicker: "Setter Economics & Security",
      heading: "Deep-Dive: Contribution ELO Milestones & Conflict-of-Interest Lock",
      cards: [
        {
          imageKey: "problem-setting.deep.0",
          iconKey: "coin",
          kicker: "Wallet Progression",
          tag: "+50 to +500 ELO",
          title: "Contribution ELO (TRK-18) vs HQ Merit ELO (TRK-19) Dual-Track Rules",
          detail: "Both tracks are non-monotonic and mutually exclusive: regular members hold TRK-18 Contribution ELO (Seed 0; rises on quality problem sets and valid post-contest 'Find the Flaw' hacks, falls on failed hacks without triggering Blackhole flags), while HQ staff hold TRK-19 HQ Merit ELO (Seed 100).",
          bullets: [
            "Wallet credits unlock at +50, +100, +250, and +500 Contribution ELO",
            "HQ Tier 1 eligibility at +200 Contrib + 6 clean matches (Prime Sovereign approves)",
            "System can slash TRK-19 on invalid sets; only Prime Sovereign promotes/expels HQ"
          ],
          diagram: "elo-bars",
          accent: "green"
        },
        {
          imageKey: "problem-setting.deep.1",
          iconKey: "lock",
          kicker: "Edge Isolation",
          tag: "Zero Self-Play",
          title: "Cloudflare Worker Conflict-of-Interest (COI) Enforcement",
          detail: "The moment a problem set enters staging or ratification, the setter's account and linked Academy sub-handles are cryptographically barred from entering that round.",
          bullets: [
            "Blocks main handles and Academy dual-handles simultaneously",
            "Enforced at edge Worker routing before room entry",
            "Zero bypasses even for Tier 4/5 officers"
          ],
          diagram: "pipeline-steps",
          accent: "violet"
        }
      ]
    });
  }

  function renderForgeFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "forge-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Problem Setting, Total + 1 & Setter Payout Edge-Cases",
      items: [
        {
          tag: "Backup Used?",
          question: "What happens to the +1 Backup problem if zero problems fail Stage 2 Gemini or Stage 3 HQ Audit?",
          answer: "If all authored problems pass cleanly (or only require a minor Gemini auto-fix), the +1 Backup problem remains automatically included in the live Sunday Mega contest rather than going unused."
        },
        {
          tag: "Host Token",
          question: "Do I still need to pay the $2.49 Host Token if I already cleared the 1500+ All-Rounder ELO Merit Gate?",
          answer: "Yes for standalone custom-hosted community contests once the Merit Gate unlocks access; official Sunday Mega and HQ Arena rounds authored by inducted officers or selected contributors do not charge the author."
        },
        {
          tag: "Academy $2.00",
          question: "How is Saturday $2.00 Inter-Academy Custom Setting different from Portal #10 standalone setting?",
          answer: "Academy Custom Setting ($2.00) lets verified Academy Admins upload or curate problems specifically for Saturday B2B Clashes or Portal #13 internal academy scrimmages, subject to COI locks on their own squad's match."
        },
        {
          tag: "Dec 20 Launch",
          question: "Why does Portal #10 Arithmo Forge launch on Dec 20 instead of Day 1 (Dec 16)?",
          answer: "Dec 16–19 (V1.0–V1.3) stabilizes Pure General Mixed (#05) speed rounds and ELO telemetry first. Portal #10 Forge opens Dec 20, 2026 (V2.0) alongside Expert Mode so setters and HQ teams can validate 5-pillar problems for the Dec 21–22 BdMO Special Warm-Up Championship, 2027 sequential domain arenas, and Feb 2027 Sunday Mega rounds."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("problem-setting-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.problemSettingSpec;
    root.innerHTML =
      renderHeroSection() +
      renderPathwaysAndControlsSection(spec) +
      renderValidationAndAuditSection(spec) +
      renderSimulatorSection() +
      renderForgeTimelineSection() +
      renderForgeDeepDiveSection() +
      renderForgeFaqSection();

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
