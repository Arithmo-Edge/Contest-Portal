/**
 * Arithmo-Edge: Hacking (Find the Flaw) & Supreme Appeals Protocol
 * Dynamic specification renderer & Interactive Find the Flaw & Appeal Outcome Simulator
 */
(function (global, doc) {
  "use strict";

  var simState = {
    hackWeight: 15,
    hackerStartScore: 42,
    victimProblemScore: 20,
    victimTotalScore: 55,
    outcome: "success",
    appealTrack: "none",
    hqTierIndex: 1,
    escalateToSovereign: false,
    officerNegligenceFound: false
  };

  function evaluateHackingSimulation(spec) {
    var tier = spec.hqTiers[simState.hqTierIndex] || spec.hqTiers[0];
    var hackerFinal = simState.hackerStartScore;
    var victimFinal = simState.victimTotalScore;
    var victimProbFinal = simState.victimProblemScore;
    var verdictText = "";
    var appealImpact = "";

    if (simState.outcome === "success") {
      hackerFinal += simState.hackWeight;
      victimProbFinal = 0;
      victimFinal = Math.max(0, simState.victimTotalScore - simState.victimProblemScore);
      verdictText = "Successful Hack (Gemini + 42-Node AI): Hacker +" + simState.hackWeight + " pts · Victim problem dropped to 0 pts";
    } else {
      hackerFinal -= 5;
      victimFinal += 5;
      verdictText = "Failed / Unsuccessful Hack: Hacker -5 pts · Victim +5 pts bonus transfer";
    }

    var retroactiveAll = false;
    if (simState.appealTrack === "hack-restore-victim") {
      if (simState.outcome === "success") {
        hackerFinal = simState.hackerStartScore - 5;
        victimProbFinal = simState.victimProblemScore;
        victimFinal = simState.victimTotalScore + 5;
        appealImpact = "Hack Appeal Upheld for Victim: Proof restored (" + simState.victimProblemScore + " pts), hack flipped to Failed (-5 Hacker / +5 Victim).";
      } else {
        appealImpact = "Hack Appeal Not Needed: Victim proof already stood under Unsuccessful Hack verdict.";
      }
    } else if (simState.appealTrack === "hack-uphold-hacker") {
      if (simState.outcome === "failed") {
        hackerFinal = simState.hackerStartScore + simState.hackWeight;
        victimProbFinal = 0;
        victimFinal = Math.max(0, simState.victimTotalScore - simState.victimProblemScore);
        appealImpact = "Hack Appeal Upheld for Hacker: AI rejection overturned; Hacker awarded +" + simState.hackWeight + " pts, Victim problem dropped to 0.";
      } else {
        appealImpact = "Hack Appeal Not Needed: Initial hack already ruled Successful.";
      }
    } else if (simState.appealTrack === "rubric-wrong") {
      retroactiveAll = true;
      appealImpact = "Server / Rubric Error Appeal ('Accepted answer is wrong') Upheld: Full retroactive points credited to ALL competitors with the true answer.";
    } else if (simState.appealTrack === "rubric-also-valid") {
      retroactiveAll = true;
      appealImpact = "Server / Rubric Error Appeal (\"Alongside the accepted answer, '---' is also valid\") Upheld: Full retroactive credit granted to ALL solvers submitting the alternate valid form.";
    } else {
      appealImpact = "No post-verdict appeal filed; Gemini + 42-Node AI verdict stands.";
    }

    var quorumText = tier.quorum + (tier.quorum === 1 ? " HQ officer required" : " HQ officers required") + " (" + tier.tier + " " + tier.title + ")";
    var governanceNote = "";
    if (!tier.appealableToSovereign) {
      governanceNote = "Final & Unappealable — Ratified directly by Tier 5 (Prime Sovereign).";
    } else if (simState.escalateToSovereign) {
      governanceNote = simState.officerNegligenceFound
        ? "Appealed to Prime Sovereign -> Negligence/Bias Found: System can slash offending officer's TRK-19 HQ Merit ELO; ONLY Prime Sovereign promotes, demotes, or expels HQ members."
        : "Appealed to Prime Sovereign -> Ruling affirmed without officer misconduct.";
    } else {
      governanceNote = "Appealable directly to Tier 5 (Prime Sovereign) if contested.";
    }

    return {
      tier: tier,
      hackerFinal: hackerFinal,
      hackerDelta: hackerFinal - simState.hackerStartScore,
      victimFinal: victimFinal,
      victimDelta: victimFinal - simState.victimTotalScore,
      victimProbFinal: victimProbFinal,
      verdictText: verdictText,
      appealImpact: appealImpact,
      quorumText: quorumText,
      retroactiveAll: retroactiveAll,
      governanceNote: governanceNote
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Subsystem Specification · Adversarial Proof Verification</div>' +
      '<h1 class="ae-h1">Hacking (Find the Flaw) &amp; Supreme Appeals Protocol</h1>' +
      '<p class="ae-lead">' +
      "Post-contest peer verification where solvers hunt logical gaps inside partitioned Hacking Rooms with instant evaluation by " +
      "Gemini + Arithmo-Edge's 42-Node AI Engine, backed by a 12-hour Dual-Track Appeal pipeline and Prime Sovereign oversight." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>Expert Mode (6h) · World Cup · Optional Sunday Mega (3–6h)</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>+5 to +20 vs -5 / +5 Payoff</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>12h Dual-Track Appeals</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#hacking-simulator">Launch Hack &amp; Appeal Simulator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#hacking-applicability">View Contest Applicability</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "hacking.hero",
        svgType: "proof",
        accent: "amber",
        ariaLabel: "Find the Flaw & Supreme Appeals Verification HUD",
        alt: "Adversarial mathematical proof verification crystal graphic",
        liveLabel: "GEMINI + 42-NODE AI",
        tag: "12H DUAL-TRACK APPEALS",
        stats: [
          { label: "Valid Hack", value: "+5 to +20 pts", accent: "green" },
          { label: "Failed Hack", value: "-5 / +5 Swap", accent: "amber" },
          { label: "HQ Quorum", value: "2 or 1 Officers", accent: "violet" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Hacking Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">+5 to +20</span>' +
      '<span class="ae-kpi-label">Successful Hack Bonus</span>' +
      '<span class="ae-kpi-sub">Victim problem score drops to 0</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">-5 / +5</span>' +
      '<span class="ae-kpi-label">Failed Hack Transfer</span>' +
      '<span class="ae-kpi-sub">Deducted from Hacker, given to Victim</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">12 Hours</span>' +
      '<span class="ae-kpi-label">Reconciliation &amp; Appeals</span>' +
      '<span class="ae-kpi-sub">6h Hacking + 6h Reconciliation (Expert)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">2 / 1</span>' +
      '<span class="ae-kpi-label">HQ Certification Quorum</span>' +
      '<span class="ae-kpi-sub">Tiers 1–3 (2 Officers) · Tiers 4–5 (1)</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Protocol Architecture",
        title: "Find the Flaw & Appeals Summary",
        ariaLabel: "Hacking and Appeals Blueprint",
        badge: "SUBSYSTEM",
        rows: [
          { label: "Active Modes", value: "Expert · World Cup · Sunday Mega (Opt.)", accent: "cyan" },
          { label: "Inactive Mode", value: "General Mode (3h Answer-Key Appeal)" },
          { label: "Instant Evaluator", value: "Gemini + 42-Node AI Engine", accent: "violet" },
          { label: "Successful Hack", value: "+5 to +20 pts · Victim Problem -> 0", accent: "cyan" },
          { label: "Failed Hack", value: "-5 Hacker -> +5 Victim Bonus", accent: "amber" },
          { label: "HQ Quorum", value: "2 Officers (T1–T3) · 1 Officer (T4–T5)" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderApplicabilitySection(spec) {
    var cards = spec.applicability
      .map(function (a, idx) {
        var isOff = a.status.indexOf("Not") === 0;
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "hacking.card." + idx,
            iconKey: isOff ? "lock" : "hack",
            badge: a.status,
            tag: a.window,
            alt: a.mode + " applicability",
            compact: true
          }) +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(a.mode) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(a.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="hacking-applicability">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Where Hacking Applies vs Does Not Apply</div>' +
      '<h2 class="ae-h2">Contest Mode Applicability &amp; Windows</h2>' +
      '<p class="ae-prose">Peer proof hacking activates exclusively in proof-bearing formats, while General Mode uses a faster numeric Answer-Key appeal cycle.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderWorkflowAndPayoffSection(spec) {
    var flowIcons = ["hack", "clock", "spark", "shield"];
    var flowCards = spec.roomAndAiWorkflow
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: flowIcons[idx % flowIcons.length],
            kicker: "Room Workflow 0" + (idx + 1),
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

    var payoffRows = spec.payoffMatrix
      .map(function (p, idx) {
        var accent = idx === 0 ? "ae-accent-cyan" : "ae-accent-amber";
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(p.outcome) +
          "</td>" +
          '<td class="mono ' +
          accent +
          '">' +
          global.AE_RENDER.esc(p.hackerDelta) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(p.victimDelta) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(p.rule) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="hacking-payoff">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Room Partitioning &amp; Instant Gemini + 42-Node AI Engine</div>' +
      '<h2 class="ae-h2">Room Execution Flow &amp; Asymmetric Hack Payoff Matrix</h2>' +
      '<p class="ae-prose">Partitioned Hacking Rooms prevent AI bottlenecks at T+0, while asymmetric scoring rewards rigorous counterexamples and penalizes reckless guesses.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 24px;">' +
      flowCards +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Instant AI Verdict</th>' +
      '<th scope="col">Hacker Score Impact</th>' +
      '<th scope="col">Victim Score Impact</th>' +
      '<th scope="col">Mechanism Rationale</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      payoffRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderAppealsAndQuorumSection(spec) {
    var appealIcons = ["hack", "elo", "shield", "trophy"];
    var appealCards = spec.appealTracksAndQuorum
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: appealIcons[idx % appealIcons.length],
            kicker: "Appeal Protocol 0" + (idx + 1),
            title: item.label,
            accent: "cyan"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(item.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var tierRows = spec.hqTiers
      .map(function (t) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(t.tier + " · " + t.title) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          t.quorum +
          (t.quorum === 1 ? " HQ Officer" : " HQ Officers") +
          "</td>" +
          '<td class="mono ' +
          (t.appealableToSovereign ? "ae-accent-amber" : "ae-accent-violet") +
          '">' +
          (t.appealableToSovereign
            ? "Appealable to Tier 5 (Prime Sovereign)"
            : "Final & Unappealable Authority") +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="hacking-appeals">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">12-Hour Reconciliation &amp; Supreme Accountability</div>' +
      '<h2 class="ae-h2">Dual-Track Appeals, HQ Quorum &amp; Prime Sovereign Review</h2>' +
      '<p class="ae-prose">Both Hack Appeals and Server/Rubric Error Appeals run throughout the 12-hour post-contest window under Gemini verification, HQ officer quorum, and strict sovereign accountability.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 24px;">' +
      appealCards +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">HQ Governance Tier</th>' +
      '<th scope="col">Certification Quorum</th>' +
      '<th scope="col">Prime Sovereign Escalation Status</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      tierRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSimulatorSection(spec) {
    var res = evaluateHackingSimulation(spec);

    var outcomeBtns = [
      { id: "success", label: "Successful Hack (+5..+20)", cls: "ae-sim-btn--green" },
      { id: "failed", label: "Failed / Unsuccessful Hack (-5 / +5)", cls: "ae-sim-btn--crimson" }
    ]
      .map(function (o) {
        var active = simState.outcome === o.id ? " is-active" : "";
        return (
          '<button type="button" class="ae-choice-btn ' +
          o.cls +
          active +
          '" data-hk-outcome="' +
          o.id +
          '">' +
          global.AE_RENDER.esc(o.label) +
          "</button>"
        );
      })
      .join("");

    var appealOptions = [
      { value: "none", label: "No Appeal Filed" },
      { value: "hack-restore-victim", label: "Hack Appeal: Restore Victim" },
      { value: "hack-uphold-hacker", label: "Hack Appeal: Overturn AI Rejection" },
      { value: "rubric-wrong", label: "Accepted answer is wrong" },
      { value: "rubric-also-valid", label: "Alongside accepted, '---' is also valid" }
    ];
    var appealSelectHtml = global.AE_RENDER.renderSelect(
      "ae-hk-appeal-select",
      "",
      appealOptions,
      simState.appealTrack,
      "12-Hour Dual-Track Appeal Action"
    );

    var tierOptions = spec.hqTiers.map(function (t, idx) {
      return { value: String(idx), label: t.tier + " (" + t.quorum + ")" };
    });
    var tierSelectHtml = global.AE_RENDER.renderSelect(
      "ae-hk-tier-select",
      "",
      tierOptions,
      String(simState.hqTierIndex),
      "HQ Certification Quorum Tier"
    );

    return (
      '<section class="ae-section" id="hacking-simulator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Find the Flaw &amp; Appeal Outcome Simulator</h2>' +
      '<p class="ae-prose">Launch a simulated Hack inside a room, inspect asymmetric score swings across problem weights (+5 to +20), and trace an appeal through secondary Gemini AI verification and HQ Certification Quorum.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Problem Hack Weight (+5 to +20 pts): <span class="mono ae-accent-cyan" id="ae-hk-weight-val">+' +
      simState.hackWeight +
      " pts</span></div>" +
      '<input type="range" id="ae-hk-weight" min="5" max="20" step="1" value="' +
      simState.hackWeight +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Problem hack bonus weight" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Victim Targeted Problem Value: <span class="mono ae-accent-amber" id="ae-hk-vprob-val">' +
      simState.victimProblemScore +
      " pts</span></div>" +
      '<input type="range" id="ae-hk-vprob" min="10" max="35" step="5" value="' +
      simState.victimProblemScore +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Victim targeted problem value" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Instant Gemini + 42-Node AI Verdict</div>' +
      '<div class="ae-sim-btn-grid">' +
      outcomeBtns +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-hk-appeal-select">4. 12-Hour Dual-Track Appeal Action</label>' +
      appealSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-hk-tier-select">5. HQ Certification Quorum Tier &amp; Prime Sovereign Appeal</label>' +
      tierSelectHtml +
      '<div class="ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber' +
      (simState.escalateToSovereign ? " is-active" : "") +
      '" id="ae-hk-esc-btn"' +
      (!res.tier.appealableToSovereign ? " disabled" : "") +
      ">Appeal Tier 1–4 Decision to Prime Sovereign</button>" +
      '<button type="button" class="ae-choice-btn ae-sim-btn--crimson' +
      (simState.officerNegligenceFound ? " is-active" : "") +
      '" id="ae-hk-neg-btn"' +
      (!res.tier.appealableToSovereign || !simState.escalateToSovereign ? " disabled" : "") +
      ">Simulate Officer Negligence / Bias Finding</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-hk-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">Gemini + 42-Node AI &amp; Appeal Settlement</div>' +
      '<h3 class="ae-h2" style="font-size: 1.32rem;">Hacker &amp; Victim Net Score Impact</h3>' +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.2rem; font-weight: 700;">' +
      (res.hackerDelta >= 0 ? "+" + res.hackerDelta : String(res.hackerDelta)) +
      " Hacker · " +
      (res.victimDelta >= 0 ? "+" + res.victimDelta : String(res.victimDelta)) +
      " Victim</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        simState.outcome === "success" ? "Rated Hack (+5..+20)" : "Failed Hack (-5 / +5)",
        simState.outcome === "success" ? "rated" : "strike"
      ) +
      global.AE_RENDER.statusBadge(
        res.tier.appealableToSovereign ? "Appealable · Prime Sovereign" : "Final · Tier 5 Sovereign",
        res.tier.appealableToSovereign ? "unrated" : "locked"
      ) +
      (res.retroactiveAll ? global.AE_RENDER.statusBadge("Eligible · Global Retroactive Credit", "eligible") : "") +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-top: 16px; margin-bottom: 16px;">' +
      '<div class="ae-elo-card">' +
      global.AE_RENDER.renderCardSideHeader({
        iconKey: "hack",
        kicker: "Hacker Final Score",
        title: res.hackerFinal + " pts",
        accent: "cyan"
      }) +
      '<div class="ae-spec-key" data-count-key="hk-hacker-final" data-count-to="' +
      res.hackerFinal +
      '" data-count-suffix=" pts · Net ' +
      (res.hackerDelta >= 0 ? "+" + res.hackerDelta : res.hackerDelta) +
      '">Baseline ' +
      simState.hackerStartScore +
      " pts (" +
      (res.hackerDelta >= 0 ? "+" + res.hackerDelta : res.hackerDelta) +
      " net)</div>" +
      "</div>" +
      '<div class="ae-elo-card">' +
      global.AE_RENDER.renderCardSideHeader({
        iconKey: "shield",
        kicker: "Victim Final Score",
        title: res.victimFinal + " pts",
        accent: "amber"
      }) +
      '<div class="ae-spec-key" data-count-key="hk-victim-final" data-count-to="' +
      res.victimFinal +
      '" data-count-suffix=" pts · Problem ' +
      res.victimProbFinal +
      ' pts">Problem score after settlement: ' +
      res.victimProbFinal +
      " pts</div>" +
      "</div>" +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Initial AI Evaluation</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(res.verdictText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Appeal Pipeline Effect</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(res.appealImpact) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">HQ Certification Quorum</span><span class="ae-blueprint-val ae-accent-violet" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(res.quorumText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Global Retroactive Credit</span><span class="ae-blueprint-val ' +
      (res.retroactiveAll ? "ae-accent-cyan" : "") +
      '" style="font-size: 0.8rem;">' +
      (res.retroactiveAll
        ? "ACTIVE — All solvers with valid proof/answer credited automatically"
        : "Not triggered unless Server / Rubric Error Appeal upheld") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Prime Sovereign Review</span><span class="ae-blueprint-val ae-accent-amber" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(res.governanceNote) +
      "</span></li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateSimulatorInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("hacking-simulator");
    if (!data || !section) return;

    var res = evaluateHackingSimulation(data.hackingSpec);
    var temp = doc.createElement("div");
    temp.innerHTML = renderSimulatorSection(data.hackingSpec);

    var nextRes = temp.querySelector("#ae-hk-results");
    var curRes = section.querySelector("#ae-hk-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      global.AE_RENDER.animateNumbers(curRes);
    }

    var wEl = doc.getElementById("ae-hk-weight-val");
    if (wEl) wEl.textContent = "+" + simState.hackWeight + " pts";

    var vEl = doc.getElementById("ae-hk-vprob-val");
    if (vEl) vEl.textContent = simState.victimProblemScore + " pts";

    var outBtns = section.querySelectorAll("[data-hk-outcome]");
    for (var i = 0; i < outBtns.length; i++) {
      outBtns[i].classList.toggle(
        "is-active",
        outBtns[i].getAttribute("data-hk-outcome") === simState.outcome
      );
    }

    var appealSel = doc.getElementById("ae-hk-appeal-select");
    if (appealSel) appealSel.value = simState.appealTrack;

    var tierSel = doc.getElementById("ae-hk-tier-select");
    if (tierSel) tierSel.value = String(simState.hqTierIndex);

    var escBtn = doc.getElementById("ae-hk-esc-btn");
    if (escBtn) {
      escBtn.disabled = !res.tier.appealableToSovereign;
      escBtn.classList.toggle("is-active", simState.escalateToSovereign && res.tier.appealableToSovereign);
    }

    var negBtn = doc.getElementById("ae-hk-neg-btn");
    if (negBtn) {
      negBtn.disabled = !res.tier.appealableToSovereign || !simState.escalateToSovereign;
      negBtn.classList.toggle(
        "is-active",
        simState.officerNegligenceFound && simState.escalateToSovereign && res.tier.appealableToSovereign
      );
    }
  }

  function bindEvents() {
    var wSlider = doc.getElementById("ae-hk-weight");
    if (wSlider) {
      wSlider.addEventListener("input", function () {
        simState.hackWeight = parseInt(this.value, 10) || 5;
        updateSimulatorInPlace();
      });
    }

    var vSlider = doc.getElementById("ae-hk-vprob");
    if (vSlider) {
      vSlider.addEventListener("input", function () {
        simState.victimProblemScore = parseInt(this.value, 10) || 10;
        updateSimulatorInPlace();
      });
    }

    var outBtns = doc.querySelectorAll("[data-hk-outcome]");
    for (var i = 0; i < outBtns.length; i++) {
      outBtns[i].addEventListener("click", function () {
        simState.outcome = this.getAttribute("data-hk-outcome") || "success";
        updateSimulatorInPlace();
      });
    }

    var appealSel = doc.getElementById("ae-hk-appeal-select");
    if (appealSel) {
      appealSel.addEventListener("change", function () {
        simState.appealTrack = this.value || "none";
        updateSimulatorInPlace();
      });
    }

    var tierSel = doc.getElementById("ae-hk-tier-select");
    if (tierSel) {
      tierSel.addEventListener("change", function () {
        simState.hqTierIndex = parseInt(this.value, 10) || 0;
        updateSimulatorInPlace();
      });
    }

    var escBtn = doc.getElementById("ae-hk-esc-btn");
    if (escBtn) {
      escBtn.addEventListener("click", function () {
        simState.escalateToSovereign = !simState.escalateToSovereign;
        updateSimulatorInPlace();
      });
    }

    var negBtn = doc.getElementById("ae-hk-neg-btn");
    if (negBtn) {
      negBtn.addEventListener("click", function () {
        simState.officerNegligenceFound = !simState.officerNegligenceFound;
        updateSimulatorInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "hacking/" && Boolean(doc.getElementById("hacking-app"));
  }

  function renderHackingTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "hacking-resolution-timeline",
      kicker: "Post-Contest Reconciliation",
      heading: "12-Hour Hacking, Verification & Sovereign Escalation Lifecycle",
      intro: "Follow how every peer counterexample moves from initial room submission to Gemini verification, HQ Quorum sign-off, and final ELO lock.",
      steps: [
        {
          step: "01",
          phase: "T+0h Room Open",
          badge: "Find the Flaw",
          title: "Peer Proof Inspection & Counterexample Pin",
          detail: "Competitors inside the same room inspect opponent solutions and flag logical gaps, missing edge cases, or unverified assumptions.",
          iconKey: "hack",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Instant Engine",
          badge: "Gemini + 42 Nodes",
          title: "Automated Counterexample Adjudication",
          detail: "Gemini ProofGrader + 42-Node symbolic cross-checks validate whether the counterexample breaks the target proof or answer (+5..+20 vs -5/+5).",
          iconKey: "bot",
          accent: "green"
        },
        {
          step: "03",
          phase: "T+0h to T+12h",
          badge: "Dual-Track Appeal",
          title: "Hack Appeals & Rubric Error Review",
          detail: "Victims or hackers can challenge automated verdicts, while Server/Rubric Error Appeals can trigger Global Retroactive Credit for all valid solvers.",
          iconKey: "scale",
          accent: "amber"
        },
        {
          step: "04",
          phase: "Quorum & Sovereign",
          badge: "Tier 1–5 Lock",
          title: "HQ Quorum Certification & Final Settlement",
          detail: "Tier 1–4 decisions remain appealable to Tier 5 Prime Sovereign; confirmed officer negligence results in immediate stripping of HQ status.",
          iconKey: "shield",
          accent: "violet"
        }
      ]
    });
  }

  function renderHackingDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "hacking-mechanics-deep-dive",
      kicker: "Asymmetric Incentives",
      heading: "Deep-Dive: Counterexample Economics & Retroactive Credit",
      cards: [
        {
          imageKey: "hacking.deep.0",
          iconKey: "hack",
          kicker: "Risk-Reward Matrix",
          tag: "+5..+20 vs -5/+5",
          title: "Asymmetric Payoff Guards Against Spam Hacks",
          detail: "Successful hacks reward +5 to +20 pts and zero out the flawed problem for the victim, while unsuccessful hacks transfer -5 pts from challenger to defender.",
          bullets: [
            "During contests/hack phases, hacks adjust live contest points (+5..+20 vs -5/+5)",
            "Post-contest outcomes raise TRK-18 on valid hacks & lower it on failed hacks",
            "Failed hacks NEVER trigger Blackhole anti-cheat flags"
          ],
          diagram: "elo-bars",
          accent: "amber"
        },
        {
          imageKey: "hacking.deep.1",
          iconKey: "shield",
          kicker: "Rubric Integrity",
          tag: "Global Credit",
          title: "Accepted-Also-Valid & Rubric Error Corrections",
          detail: "When an appeal proves an alternate exact form or overlooked proof path is valid, the engine recalculates standings globally without re-running the contest.",
          bullets: [
            "Automatic retroactive credit to every valid solver",
            "Protected by Tier 4/5 HQ Quorum ratification",
            "Full audit trail before T+12h ELO settlement"
          ],
          diagram: "pipeline-steps",
          accent: "cyan"
        }
      ]
    });
  }

  function renderHackingFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "hacking-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Hacking, Appeals & Accountability Edge-Cases",
      items: [
        {
          tag: "Zero Penalty?",
          question: "If my proof is successfully hacked, do I lose extra negative points beyond losing the problem's score?",
          answer: "No. A successful hack zeroes out your awarded score on that specific problem so the hacker claims the +5 to +20 bonus, without imposing an additional negative deduction on your other solved problems."
        },
        {
          tag: "General Mode",
          question: "Why is peer hacking disabled in General Mode?",
          answer: "General Mode uses high-tempo auto-graded Direct Numeric and 4-Option MCQ problems where deterministic checks make peer code/proof hacking unnecessary. General Mode errors are handled via the 3-hour post-contest Appeal & ELO Settlement pipeline instead."
        },
        {
          tag: "Officer Bias",
          question: "What happens if a Prime Sovereign review uncovers HQ officer negligence or bias on an appeal?",
          answer: "System audits can slash the offending officer's non-monotonic TRK-19 HQ Merit ELO for poor problem-setting or abuse of power, while ONLY the Prime Sovereign holds authority to promote, demote, or permanently expel HQ members alongside restoring affected competitor scores."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("hacking-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.hackingSpec;
    root.innerHTML =
      renderHeroSection() +
      renderApplicabilitySection(spec) +
      renderWorkflowAndPayoffSection(spec) +
      renderAppealsAndQuorumSection(spec) +
      renderSimulatorSection(spec) +
      renderHackingTimelineSection() +
      renderHackingDeepDiveSection() +
      renderHackingFaqSection();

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
