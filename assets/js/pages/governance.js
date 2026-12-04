/**
 * Arithmo-Edge: Governance, 20-ELO Telemetry & Integrity Charter
 * Dynamic specification renderer & Interactive 20-ELO Composite & HQ Ladder Simulator
 */
(function (global, doc) {
  "use strict";

  var simState = {
    gen: [1600, 1520, 1480, 1560, 1540],
    exp: [1400, 1360, 1280, 1420, 1340],
    champElo: 564,
    memberAcademyElo: 880,
    isHqInducted: true,
    contributionElo: 240,
    hqElo: 520,
    cleanMatches: 6
  };

  var domainNames = [
    "#01 Number Theory",
    "#02 Algebra",
    "#03 Geometry",
    "#04 Combinatorics",
    "#05 Mixed Olympiad"
  ];

  function computeCompositeAndLadder(spec) {
    var arenaElos = [];
    var arenaSum = 0;
    for (var i = 0; i < 5; i++) {
      var avg = Math.round(((simState.gen[i] + simState.exp[i]) / 2) * 10) / 10;
      arenaElos.push(avg);
      arenaSum += avg;
    }
    arenaSum = Math.round(arenaSum * 10) / 10;

    var champPart = Math.round(simState.champElo * 0.35 * 10) / 10;
    var academyAllRounderPart = Math.round(simState.memberAcademyElo * 0.5 * 10) / 10;
    var academyContribPart = Math.round(simState.memberAcademyElo * 0.1 * 10) / 10;
    var overallAllRounder = Math.round((arenaSum + champPart + academyAllRounderPart) * 10) / 10;

    var hqTier = null;
    if (simState.isHqInducted) {
      for (var t = spec.hqLadder.length - 1; t >= 0; t--) {
        if (simState.hqElo >= spec.hqLadder[t].threshold) {
          hqTier = spec.hqLadder[t];
          break;
        }
      }
      if (!hqTier) hqTier = spec.hqLadder[0];
    }

    var inductionReady =
      !simState.isHqInducted &&
      simState.contributionElo >= 200 &&
      simState.cleanMatches >= 6;

    return {
      arenaElos: arenaElos,
      arenaSum: arenaSum,
      champPart: champPart,
      academyAllRounderPart: academyAllRounderPart,
      academyContribPart: academyContribPart,
      overallAllRounder: overallAllRounder,
      forgeEligible: overallAllRounder >= 1500,
      hqTier: hqTier,
      inductionReady: inductionReady
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Constitution, Telemetry &amp; Security · Olympiad Edge</div>' +
      '<h1 class="ae-h1">Governance, 20-ELO Telemetry &amp; Integrity Charter</h1>' +
      '<p class="ae-lead">' +
      "Stewarded by co-founders Rayaan Tasnim (@rayaantasnim) and Jalees Habib (@jaleeshabib) under Olympiad Edge. " +
      "Backed by a strict Zero Pay-to-Win Constitution, a 5-Tier HQ Merit Ladder, the 20-ELO Rating Ecosystem, " +
      "QPRT-4 Anti-Cheat, and Rolling Last-6 watermark verification." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>Zero Pay-to-Win Constitution</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>5-Tier HQ Merit Ladder</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>20-ELO Architecture</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>QPRT-4 Anti-Cheat</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#governance-simulator">Launch 20-ELO &amp; HQ Simulator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#governance-hq-ladder">Inspect 5-Tier HQ Ladder</a>' +
      "</div>" +
      "</div>" +
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Governance Charter Blueprint">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Institutional Safeguards</div>' +
      '<h2 class="ae-h3">Charter &amp; Telemetry Summary</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">3-Gate HQ Induction</span><span class="ae-blueprint-val ae-accent-cyan">+200 Contrib · 6 Clean · Sovereign</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">HQ Entry Rating</span><span class="ae-blueprint-val">Starts at 100 HQ ELO (Contrib Stops)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Tier 05 Apex</span><span class="ae-blueprint-val ae-accent-amber">Prime Sovereign (1000+ · Top 3)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Track 16 Formula</span><span class="ae-blueprint-val ae-accent-violet">5 Arenas + 35% Champ + 50% Academy</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Tab-Switch Locks</span><span class="ae-blueprint-val">3-Strike General · 5-Strike Expert</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Watermark Window</span><span class="ae-blueprint-val">Rolling Last 6 Submissions</span></li>' +
      "</ul>" +
      "</aside>" +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Governance Key Figures">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">20 ELOs</span>' +
      '<span class="ae-kpi-label">Rating Telemetry Tracks</span>' +
      '<span class="ae-kpi-sub">5 Gen · 5 Exp · 5 Arena · Overall · Champ · Contrib · HQ · Academy</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">5 Tiers</span>' +
      '<span class="ae-kpi-label">HQ Merit Ladder</span>' +
      '<span class="ae-kpi-sub">Organic Plus &rarr; All Unlimited Rewards</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">3 Gates</span>' +
      '<span class="ae-kpi-label">HQ Induction Protocol</span>' +
      '<span class="ae-kpi-sub">+200 Contrib, 6 Clean Matches, Sovereign Endorsement</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">QPRT-4</span>' +
      '<span class="ae-kpi-label">Anti-Cheat &amp; Watermark AI</span>' +
      '<span class="ae-kpi-sub">P4A + Rolling Last-6 Ink Verification</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderCharterAndLadderSection(spec) {
    var charterCards = spec.charterAndInduction
      .map(function (c) {
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(c.label) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(c.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var ladderCards = spec.hqLadder
      .map(function (t) {
        return (
          '<article class="ae-elo-card">' +
          '<div class="ae-finder-result-head">' +
          '<span class="mono ae-accent-cyan" style="font-size: 0.82rem;">' +
          global.AE_RENDER.esc(t.thresholdLabel) +
          "</span>" +
          '<span class="mono ae-accent-amber" style="font-size: 0.82rem;">' +
          global.AE_RENDER.esc("Unlocks " + t.reward) +
          "</span>" +
          "</div>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(t.tier) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.86rem;">' +
          global.AE_RENDER.esc(t.powers) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var ladderRows = spec.hqLadder
      .map(function (t) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(t.tier) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(t.thresholdLabel) +
          "</td>" +
          '<td class="mono ae-accent-amber">' +
          global.AE_RENDER.esc(t.reward) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(t.powers) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="governance-hq-ladder">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Constitution, Induction &amp; Officer Progression</div>' +
      '<h2 class="ae-h2">Zero Pay-to-Win Constitution &amp; 5-Tier HQ Merit Ladder</h2>' +
      '<p class="ae-prose">Every HQ officer rises strictly by authored rigor and verified judging chronology—unlocking platform subscriptions organically while remaining accountable to Tier 05 Prime Sovereigns.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 36px;">' +
      charterCards +
      "</div>" +
      '<div class="ae-bento-3" style="margin-bottom: 24px;">' +
      ladderCards +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">HQ Tier</th>' +
      '<th scope="col">HQ ELO Gate</th>' +
      '<th scope="col">Organic Subscription Reward</th>' +
      '<th scope="col">Operational Authority</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      ladderRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderTwentyEloAndSecuritySection(spec) {
    var eloCards = spec.twentyEloTracks
      .map(function (e) {
        return (
          '<article class="ae-elo-card">' +
          '<div class="ae-finder-result-head">' +
          '<span class="mono ae-accent-violet" style="font-size: 0.82rem;">' +
          global.AE_RENDER.esc(e.tracks) +
          "</span>" +
          '<span class="mono" style="font-size: 0.78rem; color: var(--text-muted);">' +
          global.AE_RENDER.esc(e.start) +
          "</span>" +
          "</div>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(e.name) +
          "</h3>" +
          '<div class="mono ae-accent-cyan" style="font-size: 0.8rem;">' +
          global.AE_RENDER.esc(e.formula) +
          "</div>" +
          '<p class="ae-prose" style="font-size: 0.86rem;">' +
          global.AE_RENDER.esc(e.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var badgeCards = spec.securityAndBadges
      .map(function (b) {
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(b.label) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(b.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="governance-twenty-elo">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Complete Mathematical Rating Map</div>' +
      '<h2 class="ae-h2">The Complete 20-ELO System Architecture</h2>' +
      '<p class="ae-prose">Every competitor, problem setter, academy, and HQ adjudicator operates inside an isolated, non-polluting 20-track telemetry ecosystem.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 44px;">' +
      eloCards +
      "</div>" +
      '<div class="ae-section-header" id="governance-security-badges">' +
      '<div class="ae-kicker">QPRT-4 Anti-Cheat, Rolling Last-6 &amp; Legacy Honors</div>' +
      '<h2 class="ae-h2">Integrity Enforcement, Early-Bird Badges &amp; Stacking Medals</h2>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      badgeCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSimulatorSection(spec) {
    var comp = computeCompositeAndLadder(spec);

    var domainInputs = domainNames
      .map(function (d, idx) {
        return (
          '<div class="ae-elo-card" style="padding: 12px; gap: 6px;">' +
          '<div class="ae-spec-key" style="color: var(--text-primary); font-weight: 600;">' +
          global.AE_RENDER.esc(d) +
          ' · Arena: <span class="mono ae-accent-cyan" id="ae-gov-arena-' +
          idx +
          '">' +
          comp.arenaElos[idx] +
          "</span></div>" +
          '<div class="ae-spec-key">General (200 start): <span id="ae-gov-gen-val-' +
          idx +
          '">' +
          simState.gen[idx] +
          "</span></div>" +
          '<input type="range" data-gov-gen="' +
          idx +
          '" min="200" max="3200" step="20" value="' +
          simState.gen[idx] +
          '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="' +
          global.AE_RENDER.esc(d + " General ELO") +
          '" />' +
          '<div class="ae-spec-key">Expert (0 start): <span id="ae-gov-exp-val-' +
          idx +
          '">' +
          simState.exp[idx] +
          "</span></div>" +
          '<input type="range" data-gov-exp="' +
          idx +
          '" min="0" max="3200" step="20" value="' +
          simState.exp[idx] +
          '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="' +
          global.AE_RENDER.esc(d + " Expert ELO") +
          '" />' +
          "</div>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="governance-simulator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">20-ELO Composite &amp; HQ Ladder Simulator</h2>' +
      '<p class="ae-prose">Adjust your 5 General ELOs, 5 Expert ELOs, Championship ELO (35%), Member Academy ELO (50% Overall / 10% Contribution), and HQ status to compute Track 16 Overall All-Rounder ELO, Forge eligibility, and HQ Merit Tier rewards.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Tracks 1–10 (5 General &amp; 5 Expert Domain ELOs)</div>' +
      '<div style="display: flex; flex-direction: column; gap: 10px;">' +
      domainInputs +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Track 17 Championship ELO (35%): <span class="mono ae-accent-amber" id="ae-gov-champ-val">' +
      simState.champElo +
      "</span></div>" +
      '<input type="range" id="ae-gov-champ" min="0" max="1200" step="10" value="' +
      simState.champElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Championship ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Track 20 Member Academy ELO (50% / 10%): <span class="mono ae-accent-violet" id="ae-gov-acad-val">' +
      simState.memberAcademyElo +
      "</span></div>" +
      '<input type="range" id="ae-gov-acad" min="0" max="2000" step="20" value="' +
      simState.memberAcademyElo +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Member Academy ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. HQ Ladder &amp; Induction Track</div>' +
      '<div class="ae-filter-options">' +
      '<button type="button" class="ae-choice-btn' +
      (!simState.isHqInducted ? " is-active" : "") +
      '" id="ae-gov-nonhq-btn">Non-HQ Contributor (Track 18)</button>' +
      '<button type="button" class="ae-choice-btn' +
      (simState.isHqInducted ? " is-active" : "") +
      '" id="ae-gov-hq-btn">Inducted HQ Officer (Track 19)</button>' +
      "</div>" +
      '<div style="margin-top: 8px;"><div class="ae-spec-key">HQ ELO (Inducted): <span id="ae-gov-hqelo-val">' +
      simState.hqElo +
      '</span></div><input type="range" id="ae-gov-hqelo" min="100" max="1200" step="25" value="' +
      simState.hqElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="HQ ELO" /></div>' +
      '<div style="margin-top: 6px;"><div class="ae-spec-key">Contribution ELO (Non-HQ): <span id="ae-gov-contrib-val">' +
      simState.contributionElo +
      '</span> · Clean Streak: <span id="ae-gov-clean-val">' +
      simState.cleanMatches +
      '</span></div><input type="range" id="ae-gov-contrib" min="0" max="550" step="10" value="' +
      simState.contributionElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Contribution ELO" />' +
      '<input type="range" id="ae-gov-clean" min="0" max="10" step="1" value="' +
      simState.cleanMatches +
      '" style="width: 100%; accent-color: var(--accent-cyan); margin-top: 6px;" aria-label="Consecutive clean matches" /></div>' +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-gov-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">Track 16 Composite Calculation</div>' +
      '<h3 class="ae-h2" style="font-size: 1.38rem;">Overall All-Rounder ELO</h3>' +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.6rem; font-weight: 700;" data-count-key="gov-overall" data-count-to="' +
      comp.overallAllRounder +
      '" data-count-decimals="1" data-count-suffix=" ELO">' +
      comp.overallAllRounder +
      " ELO</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        comp.forgeEligible ? "Eligible · Forge 1500+ Gate" : "Locked · Below 1500 ELO",
        comp.forgeEligible ? "eligible" : "locked"
      ) +
      global.AE_RENDER.statusBadge(
        simState.isHqInducted
          ? "Active HQ · " + comp.hqTier.tier
          : comp.inductionReady
          ? "Induction Ready · Awaiting Sovereign"
          : "Contrib Clean Streak " + simState.cleanMatches + "/6",
        simState.isHqInducted || comp.inductionReady ? "rated" : "unrated"
      ) +
      global.AE_RENDER.statusBadge("QPRT-4 Verified Telemetry", "eligible") +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Tracks 11–15 (Sum of 5 Arena ELOs)</span><span class="ae-blueprint-val ae-accent-cyan" data-count-key="gov-arena" data-count-to="' +
      comp.arenaSum +
      '" data-count-decimals="1" data-count-suffix=" pts">' +
      comp.arenaSum +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Track 17 (35% Championship Weight)</span><span class="ae-blueprint-val ae-accent-amber" data-count-key="gov-champ" data-count-to="' +
      comp.champPart +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      comp.champPart +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Track 20 (50% Member Academy Weight)</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="gov-acad" data-count-to="' +
      comp.academyAllRounderPart +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      comp.academyAllRounderPart +
      " pts</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Portal #10 Forge Eligibility (1500+)</span><span class="ae-blueprint-val ' +
      (comp.forgeEligible ? "ae-accent-cyan" : "ae-accent-amber") +
      '">' +
      (comp.forgeEligible
        ? "MEETS 1500+ ELO GATE (Needs 6 Clean Matches)"
        : "Below 1500 Overall All-Rounder ELO") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Annual World Cup Qualification</span><span class="ae-blueprint-val">Seeded via Top 128 Overall All-Rounder Leaderboard</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">' +
      (simState.isHqInducted ? "HQ Merit Tier &amp; Reward" : "HQ 3-Gate Induction Status") +
      '</span><span class="ae-blueprint-val ae-accent-amber" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(
        simState.isHqInducted
          ? comp.hqTier.tier + " (" + comp.hqTier.thresholdLabel + ") -> Unlocks " + comp.hqTier.reward
          : comp.inductionReady
            ? "Gates 1 & 2 Ready (+200 Contrib + 6 Clean) -> Awaiting Prime Sovereign Endorsement (+" + comp.academyContribPart + " Academy Contrib)"
            : "In Progress: " + simState.contributionElo + "/200 Contrib ELO · " + simState.cleanMatches + "/6 Clean Matches (+" + comp.academyContribPart + " Academy Contrib)"
      ) +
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
    var section = doc.getElementById("governance-simulator");
    if (!data || !section) return;

    var comp = computeCompositeAndLadder(data.governanceSpec);
    var temp = doc.createElement("div");
    temp.innerHTML = renderSimulatorSection(data.governanceSpec);

    var nextRes = temp.querySelector("#ae-gov-results");
    var curRes = section.querySelector("#ae-gov-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      global.AE_RENDER.animateNumbers(curRes);
    }

    for (var i = 0; i < 5; i++) {
      var aEl = doc.getElementById("ae-gov-arena-" + i);
      if (aEl) aEl.textContent = String(comp.arenaElos[i]);
      var gEl = doc.getElementById("ae-gov-gen-val-" + i);
      if (gEl) gEl.textContent = String(simState.gen[i]);
      var eEl = doc.getElementById("ae-gov-exp-val-" + i);
      if (eEl) eEl.textContent = String(simState.exp[i]);
    }

    var textMap = [
      ["ae-gov-champ-val", String(simState.champElo)],
      ["ae-gov-acad-val", String(simState.memberAcademyElo)],
      ["ae-gov-hqelo-val", String(simState.hqElo)],
      ["ae-gov-contrib-val", String(simState.contributionElo)],
      ["ae-gov-clean-val", String(simState.cleanMatches)]
    ];
    for (var j = 0; j < textMap.length; j++) {
      var el = doc.getElementById(textMap[j][0]);
      if (el) el.textContent = textMap[j][1];
    }

    var nonHqBtn = doc.getElementById("ae-gov-nonhq-btn");
    if (nonHqBtn) nonHqBtn.classList.toggle("is-active", !simState.isHqInducted);
    var hqBtn = doc.getElementById("ae-gov-hq-btn");
    if (hqBtn) hqBtn.classList.toggle("is-active", simState.isHqInducted);
  }

  function bindEvents() {
    var genSliders = doc.querySelectorAll("[data-gov-gen]");
    for (var i = 0; i < genSliders.length; i++) {
      genSliders[i].addEventListener("input", function () {
        var idx = parseInt(this.getAttribute("data-gov-gen"), 10);
        simState.gen[idx] = parseInt(this.value, 10) || 200;
        updateSimulatorInPlace();
      });
    }

    var expSliders = doc.querySelectorAll("[data-gov-exp]");
    for (var j = 0; j < expSliders.length; j++) {
      expSliders[j].addEventListener("input", function () {
        var idx = parseInt(this.getAttribute("data-gov-exp"), 10);
        simState.exp[idx] = parseInt(this.value, 10) || 0;
        updateSimulatorInPlace();
      });
    }

    var sliders = [
      ["ae-gov-champ", "champElo"],
      ["ae-gov-acad", "memberAcademyElo"],
      ["ae-gov-hqelo", "hqElo"],
      ["ae-gov-contrib", "contributionElo"],
      ["ae-gov-clean", "cleanMatches"]
    ];
    for (var k = 0; k < sliders.length; k++) {
      (function (id, key) {
        var el = doc.getElementById(id);
        if (el) {
          el.addEventListener("input", function () {
            simState[key] = parseInt(this.value, 10) || 0;
            updateSimulatorInPlace();
          });
        }
      })(sliders[k][0], sliders[k][1]);
    }

    var nonHqBtn = doc.getElementById("ae-gov-nonhq-btn");
    if (nonHqBtn) {
      nonHqBtn.addEventListener("click", function () {
        simState.isHqInducted = false;
        updateSimulatorInPlace();
      });
    }

    var hqBtn = doc.getElementById("ae-gov-hq-btn");
    if (hqBtn) {
      hqBtn.addEventListener("click", function () {
        simState.isHqInducted = true;
        updateSimulatorInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "governance/" && Boolean(doc.getElementById("governance-app"));
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("governance-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.governanceSpec;
    root.innerHTML =
      renderHeroSection() +
      renderCharterAndLadderSection(spec) +
      renderTwentyEloAndSecuritySection(spec) +
      renderSimulatorSection(spec);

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
