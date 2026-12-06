/**
 * Arithmo-Edge: 02. Expert Mode — Deductive Proof Arena
 * Dynamic specification renderer & Interactive Proof Score, Attempt Decay & Hack Impact Calculator
 */
(function (global, doc) {
  "use strict";

  var calcState = {
    segmentIndex: 0,
    arenaCode: "#01",
    basePoints: 30,
    rubricScore: 7,
    attemptNumber: 1,
    hackRewardPreset: 10,
    hackEvents: []
  };

  function getDecayInfo(attemptNumber) {
    if (attemptNumber === 1) {
      return { label: "1st Submission", pct: "100%", factor: 1 };
    }
    if (attemptNumber === 2) {
      return { label: "2nd Submission", pct: "50%", factor: 0.5 };
    }
    return {
      label: attemptNumber + "th Submission (3rd–5th)",
      pct: "33.3% (1/3)",
      factor: 1 / 3
    };
  }

  function formatPoints(num) {
    var rounded = Math.round(num * 100) / 100;
    return rounded % 1 === 0 ? String(rounded) : rounded.toFixed(2);
  }

  function computeCalcBreakdown() {
    var decay = getDecayInfo(calcState.attemptNumber);
    var rubricFactor = calcState.rubricScore / 7;
    var proofScore = calcState.basePoints * rubricFactor * decay.factor;
    var hackNet = calcState.hackEvents.reduce(function (sum, ev) {
      return sum + ev.delta;
    }, 0);
    return {
      decay: decay,
      rubricFactor: rubricFactor,
      proofScore: proofScore,
      hackNet: hackNet,
      totalScore: proofScore + hackNet
    };
  }

  function renderHeroSection(arenas) {
    var arenasChips = arenas
      .map(function (a) {
        return a.code + " " + a.name;
      })
      .join(" · ");

    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 02 · Deductive Proof Arena</div>' +
      '<h1 class="ae-h1">02. Expert Mode — Deductive Proof Arena</h1>' +
      '<p class="ae-lead">' +
      "100% Free Olympiad-grade deductive proof arena across all 5 Core Arenas. " +
      "Operates inside a 3-column workspace featuring A–Z problem navigation, a built-in GeoGebra studio, " +
      "LaTeX or rolling Last-6 watermarked handwritten proofs, IMO 0–7 rubric grading, and Room-based Hacking." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>" +
      global.AE_RENDER.esc(arenasChips) +
      "</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#expert-calculator">Launch Score &amp; Hack Calculator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#expert-segments">View 4 Proof Segments</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "expert.hero",
        svgType: "proof",
        accent: "violet",
        ariaLabel: "Expert Mode Deductive Proof Lattice",
        alt: "Olympiad proof verification geometry crystal on obsidian grid",
        liveLabel: "0–7 IMO RUBRIC · SYMPY",
        tag: "T+0–6h HACKING",
        stats: [
          { label: "Problem Value", value: "10–50 pts", accent: "violet" },
          { label: "Watermark", value: "Rolling Last-6", accent: "green" },
          { label: "Settlement", value: "T+12h Final", accent: "amber" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Expert Mode Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">4</span>' +
      '<span class="ae-kpi-label">Rated Proof Segments</span>' +
      '<span class="ae-kpi-sub">Apprentice, Intermediate, Vanguard, Apex</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">10–50 pts</span>' +
      '<span class="ae-kpi-label">Dynamic Problem Weight</span>' +
      '<span class="ae-kpi-sub">0–7 ProofGrader AI + SymPy Rubric</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">T+0–6h</span>' +
      '<span class="ae-kpi-label">Room-Based Hacking</span>' +
      '<span class="ae-kpi-sub">Gemini + 42-Node AI Engine Verdicts</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">T+12h</span>' +
      '<span class="ae-kpi-label">Total Settlement &amp; Appeals</span>' +
      '<span class="ae-kpi-sub">HQ Certified · Prime Sovereign Oversight</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Core Constraint Summary",
        title: "Deductive Arena Blueprint",
        ariaLabel: "Expert Mode Snapshot",
        badge: "SPEC 02",
        rows: [
          { label: "Entry & Rating", value: "100% Free · Rated / Unrated", accent: "cyan" },
          { label: "Contract & Late Lock", value: "T-5m Contract · 1m Late Lock" },
          { label: "Problem Value & Rubric", value: "10–50 pts · 0–7 IMO Rubric", accent: "violet" },
          { label: "Submission Bonus", value: "+1m Increment + Upload Pause" },
          { label: "Tab-Switch Security", value: "5-Strike Tolerance Rule", accent: "amber" },
          { label: "Expert ELO Baseline", value: "Non-monotonic · Starts at 0 (T+12h)" },
          { label: "Release Unlock", value: "Dec 20, 2026 (V2.0) · #05 Dec / #01–#04 Jan–Mar" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderSegmentsAndWorkspace(spec, arenas) {
    var segmentRows = spec.segments
      .map(function (s) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(s.code + " — " + s.name) +
          "</td>" +
          '<td class="mono ae-accent-violet">' +
          global.AE_RENDER.esc(s.maxCap) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(s.problems + " Problems") +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(s.durationMinutes + " Minutes") +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    var wsIcons = ["proof", "lock", "shield", "clock"];
    var workspaceCards = spec.workspaceFeatures
      .map(function (f, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: wsIcons[idx % wsIcons.length],
            kicker: "Workspace Layer 0" + (idx + 1),
            title: f.label,
            accent: "violet"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(f.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var arenaIcons = ["spark", "elo", "proof", "velocity", "trophy"];
    var arenaDiagrams = ["radar-matrix", "elo-bars", "network-nodes", "pipeline-steps", "curve-mini"];
    var arenaAccents = ["violet", "cyan", "green", "violet", "amber"];
    var arenaCards = arenas
      .map(function (a, idx) {
        var accent = arenaAccents[idx % arenaAccents.length];
        return (
          '<div class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: arenaIcons[idx % arenaIcons.length],
            kicker: a.code + " · " + a.scope,
            title: a.name,
            accent: accent
          }) +
          global.AE_RENDER.renderCardMiniDiagram(arenaDiagrams[idx % arenaDiagrams.length], accent) +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="expert-segments">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Divisions, Workspace &amp; Integrity</div>' +
      '<h2 class="ae-h2">4 Proof Segments, Contract Rules &amp; Workspace Architecture</h2>' +
      '<p class="ae-prose">Every Expert Mode division scales problem count and clock duration across the 5 Core Arenas while enforcing mandatory Checkpoints, 2–5 setter-defined submission limits, and rolling Last-6 ink watermark verification.</p>' +
      "</div>" +
      '<div class="ae-table-block" style="margin-bottom: 28px;">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Segment Tier</th>' +
      '<th scope="col">Upper Rating Cap</th>' +
      '<th scope="col">Problem Count</th>' +
      '<th scope="col">Base Clock Duration</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      segmentRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 24px;">' +
      workspaceCards +
      "</div>" +
      '<div class="ae-bento-3">' +
      arenaCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderScoringAndTieBreakers(spec) {
    var decayRows = spec.attemptDecay
      .map(function (d) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(d.attempt) +
          "</td>" +
          '<td class="mono ae-accent-violet">' +
          global.AE_RENDER.esc(d.multiplier) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(d.note) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    var tieRows = spec.tieBreakers
      .map(function (t) {
        return (
          "<tr>" +
          '<td class="mono ae-accent-cyan" style="white-space: nowrap;">' +
          global.AE_RENDER.esc(t.rank) +
          "</td>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(t.rule) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(t.detail) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="expert-scoring">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Rubric, Decay &amp; Standings Resolution</div>' +
      '<h2 class="ae-h2">0–7 Olympiad Rubric, Attempt Decay &amp; 5-Level Tie-Breakers</h2>' +
      '<p class="ae-prose">Problem setters assign 10 to 50 points per problem based on difficulty, evaluated by ProofGrader AI + SymPy and Sentinel Audit on an IMO-style 0–7 step-by-step rubric.</p>' +
      "</div>" +
      '<div class="ae-table-stack">' +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Submission Attempt</th>' +
      '<th scope="col">Point Multiplier</th>' +
      '<th scope="col">Rule Note</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      decayRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Order</th>' +
      '<th scope="col">Tie-Breaker Criterion</th>' +
      '<th scope="col">Resolution Rule</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      tieRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderPostContestAndAppeals(spec) {
    var phaseIcons = ["hack", "elo", "shield", "trophy"];
    var phaseDiagrams = ["shield-grid", "pipeline-steps", "radial-gauge", "tier-pyramid"];
    var phaseAccents = ["amber", "cyan", "violet", "green"];
    var phaseCards = spec.postContestPhases
      .map(function (p, idx) {
        var accent = phaseAccents[idx % phaseAccents.length];
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: phaseIcons[idx % phaseIcons.length],
            kicker: p.window,
            title: p.phase,
            accent: accent
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(p.detail) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(phaseDiagrams[idx % phaseDiagrams.length], accent) +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="expert-pipeline">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Post-Contest Pipeline &amp; Supreme Accountability</div>' +
      '<h2 class="ae-h2">Room-Based Hacking (T+0–6h), Server Grading &amp; T+12h Settlement</h2>' +
      '<p class="ae-prose">After the live clock ends, Expert Mode executes a structured 12-hour verification pipeline uniting Room-based peer flaw discovery, Gemini + 42-Node AI Engine verdicts, HQ-certified appeals, and Prime Sovereign accountability.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      phaseCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderCalculatorSection(spec, arenas) {
    var breakdown = computeCalcBreakdown();
    var seg = spec.segments[calcState.segmentIndex] || spec.segments[0];

    var segButtons = spec.segments
      .map(function (s, idx) {
        var active = calcState.segmentIndex === idx ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-exp-seg="' +
          idx +
          '">' +
          global.AE_RENDER.esc(s.name + " (" + s.problems + "P · " + s.durationMinutes + "m)") +
          "</button>"
        );
      })
      .join("");

    var arenaButtons = arenas
      .map(function (a) {
        var active = calcState.arenaCode === a.code ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-exp-arena="' +
          global.AE_RENDER.esc(a.code) +
          '">' +
          global.AE_RENDER.esc(a.code + " " + a.name) +
          "</button>"
        );
      })
      .join("");

    var basePresets = [10, 20, 30, 40, 50]
      .map(function (val) {
        var active = calcState.basePoints === val ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-exp-base="' +
          val +
          '">' +
          val +
          " pts</button>"
        );
      })
      .join("");

    var rubricOptions = [0, 1, 2, 3, 4, 5, 6, 7].map(function (r) {
      return { value: String(r), label: r + " / 7 Rubric Score" };
    });
    var rubricSelectHtml = global.AE_RENDER.renderSelect(
      "ae-exp-rubric-select",
      "",
      rubricOptions,
      String(calcState.rubricScore),
      "IMO-Style Rubric Score"
    );

    var attemptOptions = [1, 2, 3, 4, 5].map(function (att) {
      var label =
        att === 1
          ? "1st Attempt (100%)"
          : att === 2
          ? "2nd Attempt (50%)"
          : att + (att === 3 ? "rd" : "th") + " Attempt (33.3% Cap)";
      return { value: String(att), label: label };
    });
    var attemptSelectHtml = global.AE_RENDER.renderSelect(
      "ae-exp-attempt-select",
      "",
      attemptOptions,
      String(calcState.attemptNumber),
      "Submission Attempt and Decay"
    );

    var segOptions = spec.segments.map(function (s, idx) {
      return {
        value: String(idx),
        label: s.name + " (" + s.problems + "P · " + s.durationMinutes + "m)"
      };
    });
    var segSelectHtml = global.AE_RENDER.renderSelect(
      "ae-exp-seg-select",
      "",
      segOptions,
      String(calcState.segmentIndex),
      "Expert Segment"
    );

    var arenaOptions = arenas.map(function (a) {
      return { value: a.code, label: a.code + " " + a.name };
    });
    var arenaSelectHtml = global.AE_RENDER.renderSelect(
      "ae-exp-arena-select",
      "",
      arenaOptions,
      calcState.arenaCode,
      "Core Arena Context"
    );

    var hackPresets = [5, 10, 15, 20]
      .map(function (hp) {
        var active = calcState.hackRewardPreset === hp ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn' +
          active +
          '" data-exp-hack-val="' +
          hp +
          '">+' +
          hp +
          " pts</button>"
        );
      })
      .join("");

    var hackLogHtml =
      calcState.hackEvents.length === 0
        ? '<li style="color: var(--text-dim);">No Room-based hack events added yet. Use the Hack Impact controls to test +5 to +20 successful hacks or ±5 failed hack swings.</li>'
        : calcState.hackEvents
            .map(function (ev) {
              return (
                '<li style="padding-block: 4px; border-bottom: 1px solid var(--border-hairline);">' +
                global.AE_RENDER.esc(ev.summary) +
                "</li>"
              );
            })
            .join("");

    var expectFormula =
      calcState.arenaCode === "#05"
        ? "Overall All-Rounder ELO + Championship ELO"
        : calcState.arenaCode + " Arena ELO (0.70×Exp + 0.30×Gen) + Overall All-Rounder ELO";

    return (
      '<section class="ae-section" id="expert-calculator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Expert Proof Score, Attempt Decay &amp; Hack Impact Calculator</h2>' +
      '<p class="ae-prose">Configure problem point weight (10–50 pts), IMO 0–7 rubric evaluation, submission attempt decay (100% / 50% / 33.3%), and Room-based Find the Flaw hack swings.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Problem Base Weight (10–50 pts): <span class="mono ae-accent-violet">' +
      calcState.basePoints +
      " pts</span></div>" +
      '<input type="range" id="ae-exp-base-range" min="10" max="50" step="1" value="' +
      calcState.basePoints +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Problem base points 10 to 50" />' +
      '<div class="ae-filter-options">' +
      basePresets +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-exp-rubric-select">2. IMO-Style Rubric Score (ProofGrader AI + SymPy)</label>' +
      rubricSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-exp-attempt-select">3. Submission Attempt &amp; Decay</label>' +
      attemptSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-exp-seg-select">4. Segment &amp; Core Arena Context</label>' +
      segSelectHtml +
      '<div style="margin-top: 8px;">' +
      arenaSelectHtml +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group" style="padding-top: 10px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label">5. Room Hacking Impact (T+0 to T+6h) · Successful Hack Reward</div>' +
      '<div class="ae-filter-options">' +
      hackPresets +
      "</div>" +
      '<div class="ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green" id="ae-exp-add-success">Add Successful Hack (+' +
      calcState.hackRewardPreset +
      " pts)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson" id="ae-exp-add-fail">Add Failed Hack (-5 pts)</button>' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber" id="ae-exp-add-defend">Defend Failed Hack (+5 pts)</button>' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--glass" id="ae-exp-reset-hacks">Reset Hacks</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-exp-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(seg.code + " · " + seg.name + " (" + seg.maxCap + ")") +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">Total Simulated Problem + Hack Score</h3>' +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.65rem; font-weight: 700;" data-count-key="exp-total" data-count-decimals="2" data-count-to="' +
      breakdown.totalScore +
      '" data-count-suffix=" pts">' +
      formatPoints(breakdown.totalScore) +
      " pts</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge("Rated · Expert ELO", "rated") +
      global.AE_RENDER.statusBadge("5-Min Contract & COI", "locked") +
      global.AE_RENDER.statusBadge(
        calcState.attemptNumber === 1 ? "Eligible · Priority 1" : "Attempt " + calcState.attemptNumber + "/5 Decay",
        calcState.attemptNumber === 1 ? "eligible" : "strike"
      ) +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Effective Proof Score Formula</span><span class="ae-blueprint-val ae-accent-violet">' +
      calcState.basePoints +
      " × (" +
      calcState.rubricScore +
      "/7) × " +
      breakdown.decay.pct +
      " = " +
      formatPoints(breakdown.proofScore) +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Room-Based Hacking Net Delta</span><span class="ae-blueprint-val ae-accent-amber">' +
      (breakdown.hackNet >= 0 ? "+" : "") +
      formatPoints(breakdown.hackNet) +
      " pts (" +
      calcState.hackEvents.length +
      " events)</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Multi-Attempt Tie-Breaker Impact</span><span class="ae-blueprint-val">' +
      (calcState.attemptNumber === 1
        ? "Clean 1st-Attempt Solve (Priority 1 advantage)"
        : "Counts as 2–5 Multi-Attempt Submission") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Submission Clock &amp; Watermark Rule</span><span class="ae-blueprint-val">+1m increment · Upload Pauses Timer · Rolling Last-6</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">T+12h Isolated Expert ELO Basis</span><span class="ae-blueprint-val" style="font-size: 0.78rem;">Starts at 0 · ' +
      global.AE_RENDER.esc(expectFormula) +
      "</span></li>" +
      "</ul>" +
      '<div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label" style="margin-bottom: 8px; font-size: 0.8rem;">Room-Based Hack Event Ledger</div>' +
      '<ul class="mono" style="list-style: none; margin: 0; padding: 0; font-size: 0.76rem; color: var(--text-muted);">' +
      hackLogHtml +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/expert/" && Boolean(doc.getElementById("contest-expert-app"));
  }

  function renderExpertTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "expert-workflow",
      kicker: "V2.0 Unlock (Dec 20, 2026) · Proof Lifecycle",
      heading: "From 5-Minute Honor Contract to T+12h Isolated Expert ELO",
      intro: "Unlocks Dec 20, 2026 (V2.0) alongside Portal #10 Arithmo Forge to activate full Weighted (70/30) Arena ELO. Rounds run through structured commitment, pause-protected ink uploads, and dual AI/peer verification.",
      steps: [
        {
          step: "01",
          phase: "Entry & Contract",
          badge: "5-Min Window",
          title: "Lock Segment & Honor Contract",
          detail: "Competitors accept the 5-Minute Commitment Contract and COI verification before accessing the long-form proof workspace.",
          iconKey: "lock",
          accent: "violet"
        },
        {
          step: "02",
          phase: "Proof Drafting",
          badge: "+1m Increment",
          title: "LaTeX Editor or Handwritten QPRT-4 Upload",
          detail: "Draft proofs inside the live LaTeX workspace or write on paper with ink @handle watermarks; photo upload pauses your active timer.",
          iconKey: "proof",
          accent: "cyan"
        },
        {
          step: "03",
          phase: "T+0h to T+6h",
          badge: "Room Hacking",
          title: "ProofGrader AI + Peer Counterexamples",
          detail: "Gemini ProofGrader + SymPy compute 0–7 IMO rubric scores while room competitors attempt Find the Flaw hacks (+5..+20 vs -5/+5).",
          iconKey: "hack",
          accent: "amber"
        },
        {
          step: "04",
          phase: "T+12h Settlement",
          badge: "Tracks 6–10",
          title: "Priority Tie-Break & Isolated Expert ELO",
          detail: "Isolated Expert ELO (seeded at 0) settles at T+12h using 1st-attempt Priority 1 tie-breaks, separate from General ELO.",
          iconKey: "elo",
          accent: "green"
        }
      ]
    });
  }

  function renderExpertDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "expert-deep-dive",
      kicker: "Rubric & Attempt Mechanics",
      heading: "Deep-Dive: Attempt Decay, Upload Pause & IMO 0–7 Grading",
      cards: [
        {
          imageKey: "expert.deep.0",
          iconKey: "proof",
          kicker: "Decay Schedule",
          tag: "100% -> 50% -> 33.3%",
          title: "Why First-Attempt Proof Completeness Beats Rushed Resubmits",
          detail: "Your first valid submission retains 100% multiplier and Priority 1 tie-breaker status, whereas a 2nd attempt caps at 50% and a 3rd+ drops to 33.3%.",
          bullets: [
            "Maximum 5 submission attempts per proof problem",
            "Clean 1st-attempt solves beat equal scores via Priority 1",
            "Every valid submission adds +1m server increment"
          ],
          diagram: "elo-bars",
          accent: "violet"
        },
        {
          imageKey: "expert.deep.1",
          iconKey: "shield",
          kicker: "Zero-Friction Upload",
          tag: "Timer Paused",
          title: "Upload Pause Protocol & QPRT-4 Handwritten Verification",
          detail: "Handwritten proof submitters never lose solving seconds scanning or uploading pages—the contest timer freezes cleanly while QPRT-4 checks run.",
          bullets: [
            "Every sheet must show your ink @handle watermark",
            "Cross-verified by Gemini ProofGrader & SymPy engine",
            "6h Room Hacking + 12h Appeal window protects edge lemmas"
          ],
          diagram: "pipeline-steps",
          accent: "cyan"
        }
      ]
    });
  }

  function renderExpertFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "expert-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Expert Mode Proof, Decay & Hacking Edge-Cases",
      items: [
        {
          tag: "ELO Seed 0",
          question: "Why does Expert Mode ELO start at 0 rather than inheriting my General Mode ELO?",
          answer: "Proof writing requires rigor distinct from rapid numeric/MCQ solving. Starting non-monotonic Expert Tracks 6–10 at 0 ensures Weighted (70/30) Arena ELO (Math.round((0.70 × Expert) + (0.30 × General)), Seed 60, with Provisional Boost over the first 3–4 contests) combines both disciplines fairly without inflating or penalizing either track."
        },
        {
          tag: "Attempt Decay",
          question: "If my 1st submission scores 5/7 and my 2nd submission fixes a lemma to 7/7, which counts?",
          answer: "The 2nd submission applies the 50% attempt-2 multiplier (7/7 × 50% = 3.5/7 effective weight vs 5/7 × 100%). Carefully verifying completeness before submitting protects your 100% Priority 1 multiplier."
        },
        {
          tag: "Upload Pause",
          question: "Is there any limit on how long the Upload Pause Protocol freezes my timer?",
          answer: "Upload Pause protects active file transfer and QPRT-4 ink verification windows within reason; repeated abuse or switching away to external tabs during active drafting remains governed by anti-cheat telemetry."
        },
        {
          tag: "V2.0 Unlock",
          question: "Why is Expert Mode locked during Dec 16–19 and when does Weighted (70/30) Arena ELO activate?",
          answer: "V1.0–V1.3 (Dec 16–19) runs Pure General Mode (#05 Mixed, TRK-05 Seed 200) so speed baselines stabilize first. Expert Mode (TRK-10, Seed 0) unlocks Dec 20, 2026 (V2.0) alongside Portal #10 Forge, activating full Weighted (70/30) Arena ELO (Seed 60, Track #16 RMS baseline 240.00) for Mixed #05 in Dec and sequential #01–#04 domain arenas from Mid-Jan 2027."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-expert-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.expertModeSpec;
    var arenas = data.coreArenas;

    root.innerHTML =
      renderHeroSection(arenas) +
      renderSegmentsAndWorkspace(spec, arenas) +
      renderScoringAndTieBreakers(spec) +
      renderPostContestAndAppeals(spec) +
      renderCalculatorSection(spec, arenas) +
      renderExpertTimelineSection() +
      renderExpertDeepDiveSection() +
      renderExpertFaqSection();

    bindEvents();
  }

  function updateCalculatorInPlace() {
    var data = global.ARITHMO_DATA;
    var calcSection = doc.getElementById("expert-calculator");
    if (!data || !calcSection) return;

    var temp = doc.createElement("div");
    temp.innerHTML = renderCalculatorSection(data.expertModeSpec, data.coreArenas);
    var nextCalc = temp.firstElementChild;
    if (nextCalc) {
      var nextResults = nextCalc.querySelector("#ae-exp-results");
      var curResults = calcSection.querySelector("#ae-exp-results");
      if (nextResults && curResults) {
        curResults.innerHTML = nextResults.innerHTML;
        if (global.AE_RENDER && global.AE_RENDER.animateNumbers) {
          global.AE_RENDER.animateNumbers(curResults);
        }
      }
      var baseLabel = calcSection.querySelector(".ae-filter-label span");
      if (baseLabel) {
        baseLabel.textContent = calcState.basePoints + " pts";
      }
      var rangeInput = doc.getElementById("ae-exp-base-range");
      if (rangeInput && parseInt(rangeInput.value, 10) !== calcState.basePoints) {
        rangeInput.value = String(calcState.basePoints);
      }
      var successBtn = doc.getElementById("ae-exp-add-success");
      if (successBtn) {
        successBtn.textContent = "Add Successful Hack (+" + calcState.hackRewardPreset + " pts)";
      }
      syncActiveButtons(calcSection);
    }
  }

  function syncActiveButtons(scopeEl) {
    var segSel = doc.getElementById("ae-exp-seg-select");
    if (segSel) segSel.value = String(calcState.segmentIndex);

    var arenaSel = doc.getElementById("ae-exp-arena-select");
    if (arenaSel) arenaSel.value = calcState.arenaCode;

    var rubricSel = doc.getElementById("ae-exp-rubric-select");
    if (rubricSel) rubricSel.value = String(calcState.rubricScore);

    var attSel = doc.getElementById("ae-exp-attempt-select");
    if (attSel) attSel.value = String(calcState.attemptNumber);

    var baseBtns = scopeEl.querySelectorAll("[data-exp-base]");
    for (var k = 0; k < baseBtns.length; k++) {
      baseBtns[k].classList.toggle(
        "is-active",
        parseInt(baseBtns[k].getAttribute("data-exp-base"), 10) === calcState.basePoints
      );
    }

    var hackBtns = scopeEl.querySelectorAll("[data-exp-hack-val]");
    for (var p = 0; p < hackBtns.length; p++) {
      hackBtns[p].classList.toggle(
        "is-active",
        parseInt(hackBtns[p].getAttribute("data-exp-hack-val"), 10) === calcState.hackRewardPreset
      );
    }
  }

  function bindEvents() {
    var root = doc.getElementById("contest-expert-app");
    if (!root) return;

    var baseRange = doc.getElementById("ae-exp-base-range");
    if (baseRange) {
      baseRange.addEventListener("input", function () {
        calcState.basePoints = parseInt(this.value, 10) || 10;
        updateCalculatorInPlace();
      });
    }

    var baseBtns = root.querySelectorAll("[data-exp-base]");
    for (var i = 0; i < baseBtns.length; i++) {
      baseBtns[i].addEventListener("click", function () {
        calcState.basePoints = parseInt(this.getAttribute("data-exp-base"), 10) || 30;
        updateCalculatorInPlace();
      });
    }

    var rubricSel = doc.getElementById("ae-exp-rubric-select");
    if (rubricSel) {
      rubricSel.addEventListener("change", function () {
        calcState.rubricScore = parseInt(this.value, 10);
        updateCalculatorInPlace();
      });
    }

    var attSel = doc.getElementById("ae-exp-attempt-select");
    if (attSel) {
      attSel.addEventListener("change", function () {
        calcState.attemptNumber = parseInt(this.value, 10) || 1;
        updateCalculatorInPlace();
      });
    }

    var segSel = doc.getElementById("ae-exp-seg-select");
    if (segSel) {
      segSel.addEventListener("change", function () {
        calcState.segmentIndex = parseInt(this.value, 10) || 0;
        updateCalculatorInPlace();
      });
    }

    var arenaSel = doc.getElementById("ae-exp-arena-select");
    if (arenaSel) {
      arenaSel.addEventListener("change", function () {
        calcState.arenaCode = this.value || "#01";
        updateCalculatorInPlace();
      });
    }

    var hackPresetBtns = root.querySelectorAll("[data-exp-hack-val]");
    for (var p = 0; p < hackPresetBtns.length; p++) {
      hackPresetBtns[p].addEventListener("click", function () {
        calcState.hackRewardPreset = parseInt(this.getAttribute("data-exp-hack-val"), 10) || 10;
        updateCalculatorInPlace();
      });
    }

    var addSuccess = doc.getElementById("ae-exp-add-success");
    if (addSuccess) {
      addSuccess.addEventListener("click", function () {
        var pts = calcState.hackRewardPreset;
        calcState.hackEvents.unshift({
          delta: pts,
          summary:
            "Successful Room Hack (Gemini + 42-Node AI verified): +" +
            pts +
            " pts to hacker · 0 extra penalty to victim."
        });
        updateCalculatorInPlace();
      });
    }

    var addFail = doc.getElementById("ae-exp-add-fail");
    if (addFail) {
      addFail.addEventListener("click", function () {
        calcState.hackEvents.unshift({
          delta: -5,
          summary:
            "Failed Room Hack: -5 pts deducted from hacker (+5 pts awarded to defender)."
        });
        updateCalculatorInPlace();
      });
    }

    var addDefend = doc.getElementById("ae-exp-add-defend");
    if (addDefend) {
      addDefend.addEventListener("click", function () {
        calcState.hackEvents.unshift({
          delta: 5,
          summary:
            "Defended Incoming Failed Hack: +5 pts awarded to you from failed challenger."
        });
        updateCalculatorInPlace();
      });
    }

    var resetHacks = doc.getElementById("ae-exp-reset-hacks");
    if (resetHacks) {
      resetHacks.addEventListener("click", function () {
        calcState.hackEvents = [];
        updateCalculatorInPlace();
      });
    }
  }

  if (isExpectedPage()) {
    if (doc.readyState === "loading") {
      doc.addEventListener("DOMContentLoaded", renderPage);
    } else {
      renderPage();
    }
  }
})(window, document);
