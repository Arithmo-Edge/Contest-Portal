/**
 * Arithmo-Edge: 01. General Mode — Velocity & Sequential Arena
 * Dynamic specification renderer & Interactive Score, Overtime & Strike Simulator
 */
(function (global, doc) {
  "use strict";

  var simState = null;

  function createInitialSimState(segmentIndex, arenaCode, rated) {
    var segments = global.ARITHMO_DATA.generalModeSpec.segments;
    var seg = segments[segmentIndex] || segments[0];
    return {
      segmentIndex: segmentIndex,
      segment: seg,
      arenaCode: arenaCode || "#01",
      rated: typeof rated === "boolean" ? rated : true,
      phase: "main", // "main" | "overtime" | "finished"
      endedReason: "",
      currentMainIndex: 1,
      overtimeQueue: [],
      currentOvertimePos: 0,
      mcqUnlocked: false,
      score: 0,
      penaltyMinutes: 0,
      timeRemainingSec: seg.durationMinutes * 60,
      incrementEarnedSec: 0,
      submissionsCount: 0,
      solvedFirstChance: 0,
      solvedOvertime: 0,
      wrongCount: 0,
      skipCount: 0,
      strikes: 0,
      log: [
        "Initialized " +
          seg.code +
          " (" +
          seg.name +
          "): " +
          seg.questions +
          " questions, " +
          seg.durationMinutes +
          "m clock, " +
          (rated ? "Rated" : "Unrated") +
          " entry."
      ]
    };
  }

  function formatClock(totalSeconds) {
    var clamped = Math.max(0, Math.floor(totalSeconds));
    var mins = Math.floor(clamped / 60);
    var secs = clamped % 60;
    return (mins < 10 ? "0" : "") + mins + ":" + (secs < 10 ? "0" : "") + secs;
  }

  function addLog(message) {
    simState.log.unshift(message);
    if (simState.log.length > 8) {
      simState.log.length = 8;
    }
  }

  function advanceAfterMainStep() {
    if (simState.timeRemainingSec <= 0) {
      simState.phase = "finished";
      simState.endedReason =
        "Main clock expired at 00:00 — Second-Chance Overtime Loop skipped because no time remained.";
      addLog(simState.endedReason);
      return;
    }

    if (simState.currentMainIndex < simState.segment.questions) {
      simState.currentMainIndex += 1;
      simState.mcqUnlocked = false;
      return;
    }

    // Finished all initial questions with time remaining
    if (simState.overtimeQueue.length > 0) {
      simState.phase = "overtime";
      simState.currentOvertimePos = 0;
      simState.mcqUnlocked = false;
      addLog(
        "Main sequence complete with " +
          formatClock(simState.timeRemainingSec) +
          " remaining. Second-Chance Overtime Loop triggered for " +
          simState.overtimeQueue.length +
          " unresolved question(s)."
      );
    } else {
      simState.phase = "finished";
      simState.endedReason =
        "All " +
        simState.segment.questions +
        " questions resolved on 1st Chance with zero overtime queue — contest ended immediately.";
      addLog(simState.endedReason);
    }
  }

  function advanceAfterOvertimeStep(resolvedCurrent) {
    if (simState.timeRemainingSec <= 0) {
      simState.phase = "finished";
      simState.endedReason = "Clock reached 00:00 during Overtime Loop — contest ended.";
      addLog(simState.endedReason);
      return;
    }

    if (resolvedCurrent) {
      simState.overtimeQueue.splice(simState.currentOvertimePos, 1);
      if (simState.currentOvertimePos >= simState.overtimeQueue.length) {
        simState.currentOvertimePos = 0;
      }
    } else {
      var item = simState.overtimeQueue[simState.currentOvertimePos];
      if (item && item.attemptsLeft <= 0) {
        simState.overtimeQueue.splice(simState.currentOvertimePos, 1);
        if (simState.currentOvertimePos >= simState.overtimeQueue.length) {
          simState.currentOvertimePos = 0;
        }
      } else if (simState.overtimeQueue.length > 1) {
        simState.currentOvertimePos =
          (simState.currentOvertimePos + 1) % simState.overtimeQueue.length;
      }
    }

    simState.mcqUnlocked = false;

    if (simState.overtimeQueue.length === 0) {
      simState.phase = "finished";
      simState.endedReason =
        "All Second-Chance Overtime attempts completed early — contest ended immediately.";
      addLog(simState.endedReason);
    }
  }

  function handleSolve() {
    if (simState.phase === "finished") return;

    var rules = global.ARITHMO_DATA.generalModeSpec.scoringRules;
    simState.submissionsCount += 1;
    simState.timeRemainingSec += rules.serverIncrementSeconds;
    simState.incrementEarnedSec += rules.serverIncrementSeconds;

    if (simState.phase === "main") {
      var pts = simState.mcqUnlocked ? rules.firstChanceMcq : rules.firstChanceDirect;
      simState.score += pts;
      simState.solvedFirstChance += 1;
      addLog(
        "Q" +
          simState.currentMainIndex +
          " solved (1st Chance · " +
          (simState.mcqUnlocked ? "4-Option MCQ" : "Direct Numeric") +
          "): +" +
          pts +
          " pts & +30s server increment."
      );
      advanceAfterMainStep();
    } else {
      var currentItem = simState.overtimeQueue[simState.currentOvertimePos];
      var otPts = simState.mcqUnlocked ? rules.overtimeMcq : rules.overtimeDirect;
      simState.score += otPts;
      simState.solvedOvertime += 1;
      addLog(
        "Q" +
          currentItem.questionNum +
          " solved in Overtime (" +
          (simState.mcqUnlocked ? "4-Option MCQ" : "Direct Numeric") +
          "): +" +
          otPts +
          " pts & +30s server increment."
      );
      advanceAfterOvertimeStep(true);
    }
    renderPage();
  }

  function handleWrong() {
    if (simState.phase === "finished") return;

    var rules = global.ARITHMO_DATA.generalModeSpec.scoringRules;
    simState.submissionsCount += 1;
    simState.wrongCount += 1;
    simState.penaltyMinutes += 20;
    simState.timeRemainingSec += rules.serverIncrementSeconds;
    simState.incrementEarnedSec += rules.serverIncrementSeconds;

    if (simState.phase === "main") {
      simState.overtimeQueue.push({
        questionNum: simState.currentMainIndex,
        origin: "Wrong on 1st Chance (2 max total attempts)",
        attemptsLeft: rules.wrongOvertimeGrants
      });
      addLog(
        "Q" +
          simState.currentMainIndex +
          " wrong submission: 0 pts, Codeforces Time Penalty added, +30s increment, granted 1 Overtime Attempt."
      );
      advanceAfterMainStep();
    } else {
      var currentItem = simState.overtimeQueue[simState.currentOvertimePos];
      currentItem.attemptsLeft -= 1;
      addLog(
        "Q" +
          currentItem.questionNum +
          " wrong in Overtime: 0 pts, Time Penalty added, +30s increment (" +
          currentItem.attemptsLeft +
          " attempt(s) left)."
      );
      advanceAfterOvertimeStep(false);
    }
    renderPage();
  }

  function handleSkip() {
    if (simState.phase === "finished") return;
    var rules = global.ARITHMO_DATA.generalModeSpec.scoringRules;

    if (simState.phase === "main") {
      simState.skipCount += 1;
      simState.penaltyMinutes += 20;
      simState.overtimeQueue.push({
        questionNum: simState.currentMainIndex,
        origin: "Skipped on 1st Chance (3 max total attempts)",
        attemptsLeft: rules.skipOvertimeGrants
      });
      addLog(
        "Q" +
          simState.currentMainIndex +
          " skipped (Hindsight Lock engaged): Codeforces Time Penalty added, granted 2 Overtime Attempts."
      );
      advanceAfterMainStep();
    } else {
      var currentItem = simState.overtimeQueue[simState.currentOvertimePos];
      if (simState.overtimeQueue.length > 1) {
        simState.currentOvertimePos =
          (simState.currentOvertimePos + 1) % simState.overtimeQueue.length;
        addLog("Deferred Q" + currentItem.questionNum + " to next slot in Overtime Queue.");
      } else {
        addLog("Only Q" + currentItem.questionNum + " remains in Overtime Queue.");
      }
    }
    renderPage();
  }

  function handleTickClock(secondsToDeduct) {
    if (simState.phase === "finished") return;
    simState.timeRemainingSec = Math.max(0, simState.timeRemainingSec - secondsToDeduct);
    if (simState.timeRemainingSec === 0) {
      simState.phase = "finished";
      simState.endedReason =
        "Main clock reached 00:00 — contest ended (remaining overtime loop does not run without clock).";
      addLog(simState.endedReason);
    } else {
      addLog("Simulated elapsed time: -" + Math.round(secondsToDeduct / 60) + "m on main clock.");
    }
    renderPage();
  }

  function handleTabStrike() {
    if (simState.phase === "finished") return;

    simState.strikes += 1;
    if (simState.strikes === 1) {
      addLog("Tab-Switch Security Strike 1: Official Warning issued (0 pts deducted).");
    } else if (simState.strikes === 2) {
      simState.score -= 2;
      addLog("Tab-Switch Security Strike 2: -2 points penalty deducted from live score.");
    } else {
      simState.phase = "finished";
      simState.endedReason =
        "Tab-Switch Security Strike 3: Automatic forced submission ('paper taken away') and immediate contest termination.";
      addLog(simState.endedReason);
    }
    renderPage();
  }

  function renderHeroSection(spec, arenas) {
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
      '<div class="ae-kicker">Contest Specification 01 · Velocity &amp; Sequential Arena</div>' +
      '<h1 class="ae-h1">01. General Mode — Velocity &amp; Sequential Arena</h1>' +
      '<p class="ae-lead">' +
      "A 100% Free, high-speed sequential computational arena operating across all 5 Core Arenas. " +
      "Built around a zero-dashboard Zen Focus interface with strict hindsight lock, deterministic numeric answers, " +
      "conditional second-chance overtime, and +30s server-verification clock increments." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>" +
      global.AE_RENDER.esc(arenasChips) +
      "</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#general-simulator">Launch Score &amp; Strike Simulator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#segments-table">View 4 Rated Segments</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "general.hero",
        svgType: "velocity",
        accent: "cyan",
        ariaLabel: "General Mode Velocity Arena HUD",
        alt: "High-speed sequential computational arena matrix visual",
        liveLabel: "100% FREE · VELOCITY",
        tag: "+30s SERVER CLOCK",
        stats: [
          { label: "1st Chance", value: "+10 / +5 pts", accent: "green" },
          { label: "Overtime", value: "+5 / +2.5 pts", accent: "cyan" },
          { label: "General ELO", value: "Starts at 200", accent: "amber" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="General Mode Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">4</span>' +
      '<span class="ae-kpi-label">Rated Upper-Capped Segments</span>' +
      '<span class="ae-kpi-sub">Initiate, Contender, Advanced, Finalist</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">+10 / +5</span>' +
      '<span class="ae-kpi-label">1st Chance Scoring</span>' +
      '<span class="ae-kpi-sub">Direct Numeric vs 4-Option MCQ</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">+30s</span>' +
      '<span class="ae-kpi-label">Server Verification Increment</span>' +
      '<span class="ae-kpi-sub">Added on every live submission</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">T+30m–3h</span>' +
      '<span class="ae-kpi-label">ELO &amp; Appeal Settlement</span>' +
      '<span class="ae-kpi-sub">3h Appeal Window · Stacking Top 3 Medals</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Core Constraint Summary",
        title: "Arena Rules Snapshot",
        ariaLabel: "General Mode Parameters",
        badge: "SPEC 01",
        rows: [
          { label: "Entry Fee", value: "100% Free (Rated / Unrated)", accent: "cyan" },
          { label: "Answer Format", value: "Deterministic Numeric / Integer" },
          { label: "Navigation Rule", value: "Strict Hindsight Lock" },
          { label: "Proofs & Hacking", value: "No Proof Uploads · No Peer Hacking" },
          { label: "Submission Clock Bonus", value: "+30s Chess-Style Increment", accent: "amber" },
          { label: "General ELO Baseline", value: "Non-monotonic · Starts at 200 (Provisional 3–4)", accent: "violet" },
          { label: "Release Rollout", value: "Dec 16 V1.0 (#05) · #01–#04 Mid-Jan 2027" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderSegmentsAndArenas(spec, arenas) {
    var segmentRows = spec.segments
      .map(function (s) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(s.code + " — " + s.name) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(s.maxCap) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(s.questions + " Questions") +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(s.durationMinutes + " Minutes") +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    var interfaceIcons = ["lock", "clock", "velocity", "spark"];
    var interfaceCards = spec.interfaceRules
      .map(function (r, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: interfaceIcons[idx % interfaceIcons.length],
            kicker: "Protocol Rule 0" + (idx + 1),
            title: r.label,
            accent: idx % 2 === 0 ? "cyan" : "green"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(r.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var arenaIcons = ["spark", "elo", "proof", "velocity", "trophy"];
    var arenaDiagrams = ["radar-matrix", "elo-bars", "network-nodes", "pipeline-steps", "curve-mini"];
    var arenaAccents = ["cyan", "green", "violet", "cyan", "amber"];
    var arenaListHtml = arenas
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
      '<section class="ae-section" id="segments-table">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Division Structure</div>' +
      '<h2 class="ae-h2">4 Codeforces-Div Style Rated Segments &amp; 5 Core Arenas</h2>' +
      '<p class="ae-prose">Every General Mode round partitions competitors by upper-capped rating tiers while maintaining identical zero-dashboard sequential rules across the 5 Core Arenas.</p>' +
      "</div>" +
      '<div class="ae-table-block" style="margin-bottom: 28px;">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Segment Tier</th>' +
      '<th scope="col">Upper Rating Cap</th>' +
      '<th scope="col">Question Count</th>' +
      '<th scope="col">Base Clock Duration</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      segmentRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      '<div class="ae-elo-grid" style="margin-bottom: 24px;">' +
      interfaceCards +
      "</div>" +
      '<div class="ae-bento-3">' +
      arenaListHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderScoringAndOvertime(spec) {
    return (
      '<section class="ae-section" id="scoring-overtime">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Scoring &amp; Conditional Overtime</div>' +
      '<h2 class="ae-h2">Dual-Mode Scoring &amp; Second-Chance Overtime Loop</h2>' +
      '<p class="ae-prose">Competitors may answer directly with a deterministic numeric value or unlock 4-option MCQ mode for halved points. Unresolved questions queue for conditional overtime only if time remains on the main clock.</p>' +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Action / Outcome</th>' +
      '<th scope="col">Direct Numeric Points</th>' +
      '<th scope="col">4-Option MCQ Points</th>' +
      '<th scope="col">Time Penalty &amp; Attempt Budget</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      "<tr>" +
      '<td class="ae-day-label">1st Chance — Solved</td>' +
      '<td class="mono ae-accent-cyan">+10 points</td>' +
      '<td class="mono ae-accent-cyan">+5 points (halved)</td>' +
      "<td>Zero wrong-submission penalty · Advances sequentially (Hindsight Lock).</td>" +
      "</tr>" +
      "<tr>" +
      '<td class="ae-day-label">1st Chance — Wrong Answer</td>' +
      '<td class="mono">0 points</td>' +
      '<td class="mono">0 points</td>' +
      "<td>Codeforces-style Time Penalty · Grants <strong>1 Overtime Attempt</strong> (2 max total attempts).</td>" +
      "</tr>" +
      "<tr>" +
      '<td class="ae-day-label">1st Chance — Skip</td>' +
      '<td class="mono">0 points</td>' +
      '<td class="mono">0 points</td>' +
      "<td>Same Codeforces-style Time Penalty · Grants <strong>2 Overtime Attempts</strong> (3 max total attempts).</td>" +
      "</tr>" +
      "<tr>" +
      '<td class="ae-day-label">Overtime Loop — Solved</td>' +
      '<td class="mono ae-accent-violet">+5 points</td>' +
      '<td class="mono ae-accent-violet">+2.5 points</td>' +
      "<td>Triggers <strong>ONLY</strong> if time remains after finishing all initial questions. Early completion ends contest immediately.</td>" +
      "</tr>" +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSecurityAndSettlement(spec) {
    var strikeCards = spec.strikes
      .map(function (st, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: idx === 2 ? "lock" : "shield",
            kicker: st.level,
            title: st.penalty,
            accent: "amber"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(st.effect) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var lifecycleIcons = ["clock", "elo", "hack", "trophy"];
    var lifecycleCards = spec.lifecycle
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: lifecycleIcons[idx % lifecycleIcons.length],
            kicker: item.window,
            title: item.phase,
            accent: "cyan"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(item.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="security-settlement">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Integrity, Appeals &amp; Rating Settlement</div>' +
      '<h2 class="ae-h2">3-Strike Tab-Switch Security &amp; T+30m to T+3h ELO Lifecycle</h2>' +
      '<p class="ae-prose">Every submission receives a +30s server-verification increment and updates Live Public Standings immediately, while integrity enforcement and post-contest appeals protect competitive fairness.</p>' +
      "</div>" +
      '<div class="ae-elo-grid ae-elo-grid--3" style="margin-bottom: 24px;">' +
      strikeCards +
      "</div>" +
      '<div class="ae-elo-grid">' +
      lifecycleCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSimulatorSection(spec, arenas) {
    var segOptions = spec.segments.map(function (s, idx) {
      return {
        value: String(idx),
        label: s.name + " (" + s.questions + "Q · " + s.durationMinutes + "m)"
      };
    });
    var segSelectHtml = global.AE_RENDER.renderSelect(
      "ae-sim-seg-select",
      "",
      segOptions,
      String(simState.segmentIndex),
      "Select Rated Segment"
    );

    var arenaOptions = arenas.map(function (a) {
      return { value: a.code, label: a.code + " " + a.name };
    });
    var arenaSelectHtml = global.AE_RENDER.renderSelect(
      "ae-sim-arena-select",
      "",
      arenaOptions,
      simState.arenaCode,
      "Core Arena"
    );

    var currentPhaseLabel = "1st Chance (Main Sequence)";
    var currentPromptTitle =
      "Question " + simState.currentMainIndex + " of " + simState.segment.questions;
    var activeDirectPts = "+10 pts";
    var activeMcqPts = "+5 pts";
    var currentAttemptNote = "Hindsight Lock active · First-chance submission";

    if (simState.phase === "overtime") {
      var otItem = simState.overtimeQueue[simState.currentOvertimePos];
      currentPhaseLabel = "Second-Chance Overtime Loop";
      currentPromptTitle = "Overtime Q" + otItem.questionNum;
      activeDirectPts = "+5 pts";
      activeMcqPts = "+2.5 pts";
      currentAttemptNote =
        otItem.origin + " · " + otItem.attemptsLeft + " overtime attempt(s) remaining";
    } else if (simState.phase === "finished") {
      currentPhaseLabel = "Contest Ended";
      currentPromptTitle = "Final Score Settled";
      currentAttemptNote = simState.endedReason;
    }

    var isFinished = simState.phase === "finished";
    var expectFormula =
      simState.arenaCode === "#05"
        ? "Overall All-Rounder ELO + Championship ELO + Last 6 Form"
        : simState.arenaCode + " Weighted (70/30) Arena ELO + Overall All-Rounder ELO + Last 6 Form";

    var strikeLabel =
      simState.strikes === 0
        ? "0 / 3 (Clean)"
        : simState.strikes === 1
        ? "1 / 3 (Official Warning)"
        : simState.strikes === 2
        ? "2 / 3 (-2 pts Deducted)"
        : "3 / 3 (Forced Submission)";

    var logItemsHtml = simState.log
      .map(function (entry) {
        return '<li style="padding-block: 4px; border-bottom: 1px solid var(--border-hairline);">' + global.AE_RENDER.esc(entry) + "</li>";
      })
      .join("");

    return (
      '<section class="ae-section" id="general-simulator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">General Mode Score, Overtime &amp; Strike Simulator</h2>' +
      '<p class="ae-prose">Test segment sizing, Direct Numeric vs 4-Option MCQ unlocking, Codeforces-style penalties, conditional overtime queueing, +30s server increments, and 3-Strike Tab-Switch enforcement.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-sim-seg-select">1. Select Rated Segment (Resets Run)</label>' +
      segSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-sim-arena-select">2. Core Arena &amp; ELO Mode</label>' +
      arenaSelectHtml +
      '<div class="ae-filter-options ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
      (simState.rated ? " is-active" : "") +
      '" data-sim-rated="true">Rated (General ELO)</button>' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--glass' +
      (!simState.rated ? " is-active" : "") +
      '" data-sim-rated="false">Unrated</button>' +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group" style="padding-top: 10px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label">3. Answer Mode (Current Question)</div>' +
      '<div class="ae-sim-btn-grid">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
      (!simState.mcqUnlocked ? " is-active" : "") +
      '" id="ae-sim-mode-direct"' +
      (isFinished ? " disabled" : "") +
      ">Direct Numeric (" +
      activeDirectPts +
      ")</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber' +
      (simState.mcqUnlocked ? " is-active" : "") +
      '" id="ae-sim-mode-mcq"' +
      (isFinished ? " disabled" : "") +
      ">Unlock 4-Option MCQ (" +
      activeMcqPts +
      ")</button>" +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. Simulate Submission, Clock &amp; Tab-Switch Security</div>' +
      '<div class="ae-sim-btn-grid">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green" id="ae-sim-solve"' +
      (isFinished ? " disabled" : "") +
      ">Submit Correct (+30s)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson" id="ae-sim-wrong"' +
      (isFinished ? " disabled" : "") +
      ">Submit Wrong (+30s)</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber" id="ae-sim-skip"' +
      (isFinished ? " disabled" : "") +
      ">" +
      (simState.phase === "main" ? "Skip Question" : "Defer Overtime") +
      "</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--glass" id="ae-sim-tick"' +
      (isFinished ? " disabled" : "") +
      ">Simulate -5m Elapsed</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber" id="ae-sim-strike"' +
      (isFinished ? " disabled" : "") +
      ">Trigger Tab-Switch Strike</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson" id="ae-sim-reset">Reset Simulation</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-gen-sim-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(currentPhaseLabel) +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">' +
      global.AE_RENDER.esc(currentPromptTitle) +
      "</h3>" +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.5rem; font-weight: 700;">' +
      formatClock(simState.timeRemainingSec) +
      "</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        simState.rated ? "Rated" : "Mandatory Unrated",
        simState.rated ? "rated" : "unrated"
      ) +
      global.AE_RENDER.statusBadge(
        "Strike " + simState.strikes + "/3" + (simState.strikes >= 3 ? " · Terminated" : ""),
        simState.strikes >= 2 ? "strike" : simState.strikes === 1 ? "locked" : "eligible"
      ) +
      "</div>" +
      '<p class="ae-prose" style="margin-top: 12px; font-size: 0.875rem;">' +
      global.AE_RENDER.esc(currentAttemptNote) +
      "</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 14px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Live Public Standings Score</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="gen-score" data-count-decimals="1" data-count-to="' +
      simState.score +
      '" data-count-suffix=" pts">' +
      simState.score +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Codeforces-Style Time Penalty</span><span class="ae-blueprint-val">' +
      simState.penaltyMinutes +
      " min</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Total +30s Server Increments</span><span class="ae-blueprint-val ae-accent-amber">+' +
      simState.incrementEarnedSec +
      "s (" +
      simState.submissionsCount +
      " subs)</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Overtime Queue Remaining</span><span class="ae-blueprint-val ae-accent-violet">' +
      simState.overtimeQueue.length +
      " question(s)</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Tab-Switch Security Status</span><span class="ae-blueprint-val">' +
      global.AE_RENDER.esc(strikeLabel) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">T+30m–3h Expectation Basis</span><span class="ae-blueprint-val" style="font-size: 0.78rem;">' +
      global.AE_RENDER.esc(simState.rated ? expectFormula : "Unrated Entry (No ELO change)") +
      "</span></li>" +
      "</ul>" +
      '<div style="margin-top: 18px; padding-top: 14px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label" style="margin-bottom: 8px; font-size: 0.8rem;">Live Simulation Event Log</div>' +
      '<ul class="mono" style="list-style: none; margin: 0; padding: 0; font-size: 0.76rem; color: var(--text-muted);">' +
      logItemsHtml +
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
    return page === "contest/general/" && Boolean(doc.getElementById("contest-general-app"));
  }

  function renderGeneralTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "general-workflow",
      kicker: "Monday–Saturday Contest Flow",
      heading: "General Mode Match Lifecycle: Launch to T+3h ELO Settlement",
      intro: "Every 60-minute General segment moves through four deterministic phases from lobby registration to rolling last-6 expectation settlement.",
      steps: [
        {
          step: "01",
          phase: "Segment Selection",
          badge: "Dec 16 V1.0+",
          title: "Pick Active Arena (#05 Dec; #01–#04 Mid-Jan 2027) & Segment",
          detail: "General Mode launches Day 1 (Dec 16) with Mixed Mathematical Olympiad (#05) at zero entry cost; single-domain #01–#04 rounds unlock sequentially Mid-Jan–Mar 2027.",
          iconKey: "clock",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "1st Chance Solve",
          badge: "+10 / +5 pts",
          title: "Direct Numeric vs Hindsight MCQ",
          detail: "Submit exact integers for +10 pts or unlock 4-Option MCQ for +5 pts; every submission adds a +30s server-verification increment.",
          iconKey: "spark",
          accent: "green"
        },
        {
          step: "03",
          phase: "Overtime Loop",
          badge: "+5 / +2.5 pts",
          title: "Conditional Second-Chance Recovery",
          detail: "Finishing the main sequence with remaining clock triggers Overtime on skipped or first-wrong problems at half point value.",
          iconKey: "timeline",
          accent: "amber"
        },
        {
          step: "04",
          phase: "T+30m to T+3h",
          badge: "General ELO",
          title: "Appeals Check & Rating Settlement",
          detail: "Standings lock after post-contest rubric checks, updating only your Track 1–5 General ELO and rolling Last-6 performance window.",
          iconKey: "elo",
          accent: "violet"
        }
      ]
    });
  }

  function renderGeneralDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "general-deep-dive",
      kicker: "Tactical Strategy",
      heading: "Deep-Dive: Hindsight Lock, Overtime Routing & Penalty Math",
      cards: [
        {
          imageKey: "general.deep.0",
          iconKey: "spark",
          kicker: "Scoring Asymmetry",
          tag: "Direct vs MCQ",
          title: "When to Unlock 4-Option MCQ vs Take a Skipped Overtime",
          detail: "Once you unlock 4-Option MCQ on a problem, its ceiling caps at +5 pts (+2.5 in Overtime) and cannot revert to Direct Numeric—making tactical skips valuable when an exact derivation just needs time.",
          bullets: [
            "Skipped problems re-enter Overtime with Direct Numeric intact (+5 pts)",
            "Codeforces-style time penalty increments only on solved problems",
            "Finishing main sequence early is required to open Overtime"
          ],
          diagram: "elo-bars",
          accent: "cyan"
        },
        {
          imageKey: "general.deep.1",
          iconKey: "shield",
          kicker: "Anti-Cheat Enforcement",
          tag: "3-Strike Rule",
          title: "Real-Time Tab-Switch Detection & Rolling Last-6 Form",
          detail: "Leaving focus during a live General session logs Strikes 1 (warning), 2 (-2 pts), and 3 (immediate forced submission), while clean runs feed your rolling Last-6 expectation curve.",
          bullets: [
            "No peer hacking during General rounds (auto-graded precision)",
            "Arena #05 uses Overall All-Rounder + Championship + Last 6",
            "Arenas #01–#04 use Weighted (70/30) Arena ELO + All-Rounder + Last 6 (3–4 contest Provisional Boost)"
          ],
          diagram: "pipeline-steps",
          accent: "amber"
        }
      ]
    });
  }

  function renderGeneralFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "general-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "General Mode Edge-Cases & Protocol Clarifications",
      items: [
        {
          tag: "Overtime Lock",
          question: "If I finish all main-sequence problems correctly with 10 minutes left, do I get Overtime?",
          answer: "No. If zero problems were skipped or missed on first attempt, the contest ends immediately upon your final solve so your finish timestamp is locked cleanly."
        },
        {
          tag: "Increment",
          question: "Does the +30s server-verification increment count toward time penalty?",
          answer: "The +30s increment extends your active solving clock upon submission to neutralize network lag; Codeforces-style time penalty tracks the elapsed contest minute of each valid solve plus wrong-attempt offsets."
        },
        {
          tag: "Segment Scope",
          question: "Can a Grandmaster enter a Beginner segment rated for General ELO?",
          answer: "Competing outside your qualified rating band or below floor defaults the entry to Mandatory Unrated so beginner segments stay fair and free of smurf farming."
        },
        {
          tag: "Dec 16 Rollout",
          question: "Which arenas run in General Mode during December 2026 vs 2027?",
          answer: "From Dec 16–19, 2026 (V1.0–V1.3), General Mode is the sole live track running Mixed Mathematical Olympiad (#05, TRK-05 Seed 200) alongside Duels, URL Rivals, and Shadow Bots. Throughout December only Mixed (#05) and seasonal rounds run; #01–#04 single-domain arenas unlock sequentially over a 2-month window starting Mid-January 2027."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-general-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    if (!simState) {
      simState = createInitialSimState(0, "#01", true);
    }

    var spec = data.generalModeSpec;
    var arenas = data.coreArenas;

    root.innerHTML =
      renderHeroSection(spec, arenas) +
      renderSegmentsAndArenas(spec, arenas) +
      renderScoringAndOvertime(spec) +
      renderSecurityAndSettlement(spec) +
      renderSimulatorSection(spec, arenas) +
      renderGeneralTimelineSection() +
      renderGeneralDeepDiveSection() +
      renderGeneralFaqSection();

    bindSimEvents();
    var resPanel = doc.getElementById("ae-gen-sim-results");
    if (resPanel && global.AE_RENDER.animateNumbers) {
      global.AE_RENDER.animateNumbers(resPanel);
    }
  }

  function bindSimEvents() {
    var root = doc.getElementById("contest-general-app");
    if (!root) return;

    var segSel = doc.getElementById("ae-sim-seg-select");
    if (segSel) {
      segSel.addEventListener("change", function () {
        var idx = parseInt(this.value, 10) || 0;
        simState = createInitialSimState(idx, simState.arenaCode, simState.rated);
        renderPage();
      });
    }

    var arenaSel = doc.getElementById("ae-sim-arena-select");
    if (arenaSel) {
      arenaSel.addEventListener("change", function () {
        simState.arenaCode = this.value || "#01";
        addLog("Selected Arena " + simState.arenaCode + ".");
        renderPage();
      });
    }

    var ratedBtns = root.querySelectorAll("[data-sim-rated]");
    for (var k = 0; k < ratedBtns.length; k++) {
      ratedBtns[k].addEventListener("click", function () {
        simState.rated = this.getAttribute("data-sim-rated") === "true";
        addLog("Toggled entry mode to " + (simState.rated ? "Rated" : "Unrated") + ".");
        renderPage();
      });
    }

    var directBtn = doc.getElementById("ae-sim-mode-direct");
    if (directBtn) {
      directBtn.addEventListener("click", function () {
        simState.mcqUnlocked = false;
        renderPage();
      });
    }

    var mcqBtn = doc.getElementById("ae-sim-mode-mcq");
    if (mcqBtn) {
      mcqBtn.addEventListener("click", function () {
        simState.mcqUnlocked = true;
        addLog("Unlocked 4-Option MCQ mode for current question (points halved).");
        renderPage();
      });
    }

    var solveBtn = doc.getElementById("ae-sim-solve");
    if (solveBtn) solveBtn.addEventListener("click", handleSolve);

    var wrongBtn = doc.getElementById("ae-sim-wrong");
    if (wrongBtn) wrongBtn.addEventListener("click", handleWrong);

    var skipBtn = doc.getElementById("ae-sim-skip");
    if (skipBtn) skipBtn.addEventListener("click", handleSkip);

    var tickBtn = doc.getElementById("ae-sim-tick");
    if (tickBtn) {
      tickBtn.addEventListener("click", function () {
        handleTickClock(300);
      });
    }

    var strikeBtn = doc.getElementById("ae-sim-strike");
    if (strikeBtn) strikeBtn.addEventListener("click", handleTabStrike);

    var resetBtn = doc.getElementById("ae-sim-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        simState = createInitialSimState(
          simState.segmentIndex,
          simState.arenaCode,
          simState.rated
        );
        renderPage();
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
