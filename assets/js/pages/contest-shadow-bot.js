/**
 * Arithmo-Edge: 06. Shadow Bot Gauntlet — 12 Calibrated AI Personas (0–3200+ ELO)
 * Dynamic specification renderer & Interactive Shadow Bot ELO Matchmaker & Rated Validator
 */
(function (global, doc) {
  "use strict";

  var matchState = {
    userLiveElo: 1450,
    targetBotElo: 1520,
    tierId: "free",
    arenaCode: "#01",
    durationMin: 15,
    apexUnlockPass: false,
    marathonPass: false,
    preferUnratedPractice: false
  };

  function getMatchedPersona(personas, botElo) {
    for (var i = 0; i < personas.length; i++) {
      var p = personas[i];
      if (botElo >= p.minElo && botElo <= p.maxElo) {
        return p;
      }
    }
    return personas[personas.length - 1];
  }

  function getSelectedTier(tiers) {
    return (
      tiers.filter(function (t) {
        return t.id === matchState.tierId;
      })[0] || tiers[0]
    );
  }

  function evaluateMatchmaker(spec) {
    var persona = getMatchedPersona(spec.personas, matchState.targetBotElo);
    var tier = getSelectedTier(spec.tiers);
    var eloDelta = Math.abs(matchState.targetBotElo - matchState.userLiveElo);
    var isUnbounded = tier.unbounded || matchState.apexUnlockPass;
    var bandAllowed = isUnbounded || eloDelta <= 200;

    var belowLiveElo = matchState.targetBotElo < matchState.userLiveElo;
    var ratingMode = "100% Rated (General ELO)";
    var ratingExplanation =
      "Target Bot ELO (" +
      matchState.targetBotElo +
      ") >= Live ELO (" +
      matchState.userLiveElo +
      ") — defaults to 100% Rated for " +
      matchState.arenaCode +
      " General ELO.";

    if (belowLiveElo) {
      ratingMode = "Mandatory Unrated (Shield Locked)";
      ratingExplanation =
        "Target Bot ELO (" +
        matchState.targetBotElo +
        ") < Live ELO (" +
        matchState.userLiveElo +
        ") — Anti-Farming Shield forcibly locks match to Unrated.";
    } else if (matchState.preferUnratedPractice) {
      ratingMode = "Unrated Practice (User Toggle)";
      ratingExplanation =
        "Eligible for 100% Rated play, switched manually to Unrated practice run.";
    }

    return {
      persona: persona,
      tier: tier,
      eloDelta: eloDelta,
      isUnbounded: isUnbounded,
      bandAllowed: bandAllowed,
      belowLiveElo: belowLiveElo,
      ratingMode: ratingMode,
      ratingExplanation: ratingExplanation
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 06 · 3-Button Arena Contest Tab</div>' +
      '<h1 class="ae-h1">06. Shadow Bot Gauntlet — 12 Calibrated AI Personas (0–3200+ ELO)</h1>' +
      '<p class="ae-lead">' +
      "Challenge 12 calibrated AI Shadow Bot personas across all 5 Core Arenas (#01–#05) under Ranked Arena Duel rules " +
      "(1 to 120 minutes, infinite unseen/AI stream, +5 to +50 dynamic points, zero negative marks). " +
      "Targets below your Live ELO lock to Unrated; bots at or above your Live ELO default to 100% Rated." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>0–3200+ ELO Dial</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>42s Spark to 7s Apex Cadence</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Anti-Farming Rated Shield</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#shadow-bot-matchmaker">Launch ELO Matchmaker &amp; Validator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#shadow-bot-roster">Inspect All 12 Bot Personas</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "shadow-bot.hero",
        svgType: "shadowbot",
        accent: "violet",
        ariaLabel: "Shadow Bot 12-Persona Calibration Preview",
        alt: "AI shadow bot lattice and theorem solver visualization",
        liveLabel: "12 CALIBRATED BOT PERSONAS",
        tag: "0–3200+ ELO DIAL",
        stats: [
          { label: "Bot Cadence", value: "42s -> 7s", accent: "cyan" },
          { label: "Rated Gate", value: "Bot >= Live ELO", accent: "green" },
          { label: "Band Unlock", value: "±200 / Unbounded", accent: "violet" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Shadow Bot Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">12</span>' +
      '<span class="ae-kpi-label">Calibrated AI Personas</span>' +
      '<span class="ae-kpi-sub">Spark BOT (380) to Apex BOT (3140+)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">0–3200+</span>' +
      '<span class="ae-kpi-label">Target ELO Dial</span>' +
      '<span class="ae-kpi-sub">Affects Domain General ELO when Rated</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">42s – 7s</span>' +
      '<span class="ae-kpi-label">Persona Solve Cadence</span>' +
      '<span class="ae-kpi-sub">Stepped theorem &amp; speed mastery</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">10–150</span>' +
      '<span class="ae-kpi-label">Monthly Tier Quotas</span>' +
      '<span class="ae-kpi-sub">Free to Singularity + Arithmo Wallet PAYG</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Gauntlet Architecture",
        title: "Shadow Bot Parameters",
        ariaLabel: "Shadow Bot Gauntlet Summary",
        badge: "SPEC 06",
        rows: [
          { label: "Bot Rating Spectrum", value: "0 – 3200+ ELO (12 Personas)", accent: "violet" },
          { label: "Human-Like Solve Cadence", value: "42s (Spark) -> 7s (Apex)" },
          { label: "Bot ELO < Live ELO", value: "Mandatory Unrated (Locked)", accent: "amber" },
          { label: "Bot ELO >= Live ELO", value: "100% Rated (Optional Unrated)", accent: "cyan" },
          { label: "Free / Plus Band", value: "±200 ELO (Unbounded w/ $1.49 Pass)" },
          { label: "Pro / Singularity Band", value: "Unbounded 0–3200+ ELO" },
          { label: "Release Availability", value: "Day 1 · Dec 16, 2026 (V1.0 · All 12 Bots Live)" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderMechanicsSection(spec) {
    var botIcons = ["bot", "shield", "elo", "clock"];
    var cardsHtml = spec.coreMechanics
      .map(function (m, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: botIcons[idx % botIcons.length],
            kicker: "Shadow Calibration 0" + (idx + 1),
            title: m.label,
            accent: "violet"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(m.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="shadow-bot-mechanics">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Ruleset &amp; Anti-Farming Shield</div>' +
      '<h2 class="ae-h2">Ranked Arena Duel Rules vs Calibrated AI Shadow Bots</h2>' +
      '<p class="ae-prose">Every Shadow Bot Gauntlet inherits the Ranked Arena Duel scoring and tie-breaker engine while enforcing strict below-ELO unrated locking.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cardsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderPersonaRosterSection(spec) {
    var personaRows = spec.personas
      .map(function (p) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(p.id) +
          "</td>" +
          '<td class="mono ae-accent-violet">' +
          global.AE_RENDER.esc(p.band) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(p.exampleElo + " ELO") +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(p.cadence) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(p.mastery) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="shadow-bot-roster">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Complete 12-Bot Calibration Matrix</div>' +
      '<h2 class="ae-h2">All 12 Calibrated Shadow Bot Personas</h2>' +
      '<p class="ae-prose">Each Shadow Bot models realistic human solve cadences and mathematical theorem mastery across its designated ELO bracket.</p>' +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Bot Persona</th>' +
      '<th scope="col">Rating Band</th>' +
      '<th scope="col">Example Rating</th>' +
      '<th scope="col">Solve Cadence</th>' +
      '<th scope="col">Theorem &amp; Problem Mastery Profile</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      personaRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderTiersAndPaygSection(spec) {
    var tierRows = spec.tiers
      .map(function (t) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(t.name) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(t.price) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(t.monthlyQuota) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(t.rateCap) +
          "</td>" +
          '<td class="mono ae-accent-violet">' +
          global.AE_RENDER.esc(t.bandRule) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    var botDiagrams = ["payg-pass", "curve-mini", "radial-gauge"];
    var paygCards = spec.paygPacks
      .map(function (p, idx) {
        var accent = idx === 0 ? "violet" : idx === 1 ? "cyan" : "green";
        var iconKey = idx === 0 ? "pass" : idx === 1 ? "coin" : "bot";
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "shadow-bot.pack." + idx,
            iconKey: iconKey,
            badge: "Wallet · " + p.price,
            tag: idx === 0 ? "24h Unbounded" : idx === 1 ? "3-Day Pass" : "Bot Boost",
            alt: p.name + " pass",
            compact: true
          }) +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(p.name) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(p.rule) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(botDiagrams[idx % botDiagrams.length], accent) +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="shadow-bot-quotas">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Quotas, ELO Bands &amp; PAYG</div>' +
      '<h2 class="ae-h2">Shadow Bot Subscription Quotas &amp; Arithmo Wallet Packs</h2>' +
      '<p class="ae-prose">Band restrictions keep Free and Plus within ±200 ELO unless unlocked via PAYG, while Pro and Singularity unlock the full 0–3200+ spectrum.</p>' +
      "</div>" +
      '<div class="ae-table-block" style="margin-bottom: 28px;">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Plan Tier</th>' +
      '<th scope="col">Price</th>' +
      '<th scope="col">Monthly Quota</th>' +
      '<th scope="col">Frequency Cap</th>' +
      '<th scope="col">Target ELO Band</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      tierRows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      '<div class="ae-bento-3">' +
      paygCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderMatchmakerSection(spec, arenas) {
    var evalRes = evaluateMatchmaker(spec);

    var tierOptions = spec.tiers.map(function (t) {
      return { value: t.id, label: t.name + " (" + t.price + ")" };
    });
    var tierSelectHtml = global.AE_RENDER.renderSelect(
      "ae-sb-tier-select",
      "",
      tierOptions,
      matchState.tierId,
      "Subscription Plan"
    );

    var arenaOptions = arenas.map(function (a) {
      return { value: a.code, label: a.code + " " + a.name };
    });
    var arenaSelectHtml = global.AE_RENDER.renderSelect(
      "ae-sb-arena-select",
      "",
      arenaOptions,
      matchState.arenaCode,
      "Core Arena Scope"
    );

    var durOptions = [1, 5, 15, 30, 60, 120].map(function (d) {
      return { value: String(d), label: d + " Minutes" };
    });
    var durSelectHtml = global.AE_RENDER.renderSelect(
      "ae-sb-dur-select",
      "",
      durOptions,
      String(matchState.durationMin),
      "Match Duration"
    );

    return (
      '<section class="ae-section" id="shadow-bot-matchmaker">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Shadow Bot ELO Matchmaker &amp; Rated Validator</h2>' +
      '<p class="ae-prose">Input your Live Arena ELO, select your plan and optional PAYG passes, and slide the Target Bot ELO (0–3200+) to match a persona and validate Rated vs Mandatory Unrated rules.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Your Current Live Arena ELO: <span class="mono ae-accent-cyan" id="ae-sb-user-val">' +
      matchState.userLiveElo +
      " ELO</span></div>" +
      '<input type="range" id="ae-sb-user-elo" min="0" max="3200" step="25" value="' +
      matchState.userLiveElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Your Live Arena ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Target Shadow Bot ELO (0–3200+): <span class="mono ae-accent-violet" id="ae-sb-bot-val">' +
      (matchState.targetBotElo >= 3000 ? matchState.targetBotElo + " (3000+)" : matchState.targetBotElo) +
      " ELO</span></div>" +
      '<input type="range" id="ae-sb-bot-elo" min="0" max="3250" step="25" value="' +
      matchState.targetBotElo +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Target Shadow Bot ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-sb-tier-select">3. Subscription Plan &amp; PAYG Unlocks</label>' +
      tierSelectHtml +
      '<div class="ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--amber' +
      (matchState.apexUnlockPass ? " is-active" : "") +
      '" id="ae-sb-apex-pass">Apex Unbounded Pass ($1.49 / 24h)</button>' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--cyan' +
      (matchState.marathonPass ? " is-active" : "") +
      '" id="ae-sb-marathon-pass">Domain Marathon Pass ($1.99 / 3d)</button>' +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-sb-arena-select">4. Core Arena, Duration &amp; Optional Unrated Practice</label>' +
      arenaSelectHtml +
      '<div style="margin-top: 8px;">' +
      durSelectHtml +
      "</div>" +
      '<div class="ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--glass' +
      (matchState.preferUnratedPractice ? " is-active" : "") +
      '" id="ae-sb-unrated-opt"' +
      (evalRes.belowLiveElo ? " disabled" : "") +
      ">Prefer Unrated Practice Run (when Bot &gt;= Live ELO)</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-sb-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc("Matched Bracket: " + evalRes.persona.band + " ELO · Example ") +
      '<span data-count-key="sb-bot-elo" data-count-to="' +
      evalRes.persona.exampleElo +
      '" data-count-suffix=" ELO">' +
      evalRes.persona.exampleElo +
      " ELO</span>" +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">' +
      global.AE_RENDER.esc(evalRes.persona.id) +
      "</h3>" +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.35rem; font-weight: 700;">' +
      global.AE_RENDER.esc(evalRes.persona.cadence + " cadence") +
      "</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        evalRes.belowLiveElo || matchState.preferUnratedPractice ? "Mandatory Unrated" : "Rated · Live General ELO",
        evalRes.belowLiveElo || matchState.preferUnratedPractice ? "unrated" : "rated"
      ) +
      global.AE_RENDER.statusBadge(
        evalRes.bandAllowed ? "Eligible · Δ" + evalRes.eloDelta + " ELO" : "COI / Band Locked (Δ" + evalRes.eloDelta + ")",
        evalRes.bandAllowed ? "eligible" : "locked"
      ) +
      "</div>" +
      '<p class="ae-prose" style="margin-top: 12px; font-size: 0.9rem;">' +
      "Theorem Mastery: " +
      global.AE_RENDER.esc(evalRes.persona.mastery) +
      ".</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Rating Status</span><span class="ae-blueprint-val ' +
      (evalRes.belowLiveElo ? "ae-accent-amber" : "ae-accent-cyan") +
      '">' +
      global.AE_RENDER.esc(evalRes.ratingMode) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Anti-Farming Shield Check</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(evalRes.ratingExplanation) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">ELO Band Eligibility</span><span class="ae-blueprint-val ' +
      (evalRes.bandAllowed ? "ae-accent-cyan" : "ae-accent-amber") +
      '" style="font-size: 0.8rem;">' +
      (evalRes.bandAllowed
        ? "ALLOWED (Δ" +
          evalRes.eloDelta +
          " ELO · " +
          (evalRes.isUnbounded ? "Unbounded 0–3200+" : "Within ±200 Band") +
          ")"
        : "OUTSIDE ±200 BAND (Δ" +
          evalRes.eloDelta +
          " ELO) — Requires Pro/Singularity or $1.49 Apex Pass") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Active Quota &amp; Ruleset</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(
        (matchState.marathonPass
          ? "3-Day Domain Marathon Pass Active (" + matchState.arenaCode + ")"
          : evalRes.tier.name + ": " + evalRes.tier.monthlyQuota + " (" + evalRes.tier.rateCap + ")") +
          " · " +
          matchState.durationMin +
          "m Match"
      ) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Scoring &amp; Tie-Breaker</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">+5 to +50 pts · 0 Negative · 3-Level Tie-Break</span></li>' +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/shadow-bot/" && Boolean(doc.getElementById("contest-shadow-bot-app"));
  }

  function renderShadowBotTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "shadow-bot-workflow",
      kicker: "Synthetic Sparring Lifecycle",
      heading: "From Bot Bracket Pairing to Live General ELO Validation",
      intro: "Every Shadow Bot duel pairs your live Arena ELO against calibrated AI personas with strict anti-farming floor enforcement.",
      steps: [
        {
          step: "01",
          phase: "Persona Calibration",
          badge: "0–3200+ ELO",
          title: "Select Shadow Persona & Core Arena",
          detail: "Choose a synthetic opponent calibrated from Foundational (0–600) up to Singularity Apex (3000+) across Arenas #01–#05.",
          iconKey: "bot",
          accent: "violet"
        },
        {
          step: "02",
          phase: "Band & Shield Check",
          badge: "±200 or Apex Pass",
          title: "Verify Subscription Band & Rating Rule",
          detail: "Bots below your live Arena ELO lock immediately to Mandatory Unrated; bots at or above live ELO qualify for Rated General ELO.",
          iconKey: "shield",
          accent: "cyan"
        },
        {
          step: "03",
          phase: "Simulated Pacing",
          badge: "1–120 Min",
          title: "Race Human-Realistic Solve Splits",
          detail: "Shadow Bots simulate authentic theorem-lookup delays, calculation pauses, and wrong-attempt rhythms rather than instant inhuman replies.",
          iconKey: "clock",
          accent: "green"
        },
        {
          step: "04",
          phase: "Match Settlement",
          badge: "0 Negative Marks",
          title: "Update General ELO or Practice Log",
          detail: "Rated victories and losses update Tracks 1–5 immediately; Unrated sparring saves diagnostic solve splits without touching rating.",
          iconKey: "elo",
          accent: "amber"
        }
      ]
    });
  }

  function renderShadowBotDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "shadow-bot-deep-dive",
      kicker: "Anti-Farming & Bracket Architecture",
      heading: "Deep-Dive: Mandatory Unrated Guardrails & Apex Pass Scaling",
      cards: [
        {
          imageKey: "shadow-bot.deep.0",
          iconKey: "shield",
          kicker: "Rating Shield",
          tag: "Bot < Live = Unrated",
          title: "Why Lower-Rated Bots Can Never Yield Free Rating Points",
          detail: "Challenging any bot rated even 1 point below your current live Arena ELO automatically forces Mandatory Unrated mode so players cannot farm weaker AI scripts.",
          bullets: [
            "Upward sparring (Bot >= Live ELO) remains Rated by default",
            "Players can always opt into Unrated sparring against higher bots",
            "Frequency caps prevent scripted 24/7 grind loops"
          ],
          diagram: "pipeline-steps",
          accent: "cyan"
        },
        {
          imageKey: "shadow-bot.deep.1",
          iconKey: "pass",
          kicker: "Tier Unlocks",
          tag: "Apex & Marathon",
          title: "±200 Band Restrictions vs Unbounded 3200+ Challenge Passes",
          detail: "Free and Plus members spar within ±200 ELO of their live rating, while Pro, Singularity, or the $1.49 Apex Unbounded Pass unlock top Grandmaster AI personas immediately.",
          bullets: [
            "Apex Unbounded Pass ($1.49 / 24h) removes the ±200 ceiling",
            "Domain Marathon Pass ($1.99 / 3d) grants focused Arena endurance",
            "Identical +5 to +50 scoring and 3-level tie-breaks as human duels"
          ],
          diagram: "payg-pass",
          accent: "violet"
        }
      ]
    });
  }

  function renderShadowBotFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "shadow-bot-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Shadow Bot Matchmaker & Frequency Edge-Cases",
      items: [
        {
          tag: "Rated Rule",
          question: "If I am 1600 ELO and beat a 1575 ELO Shadow Bot, do I earn any General ELO?",
          answer: "No. Because 1575 is below your live 1600 ELO, the match is forced into Mandatory Unrated mode before launch with zero ELO change."
        },
        {
          tag: "Band Jump",
          question: "Can a Free-tier player at 1200 ELO test themselves against a 2800 Grandmaster bot?",
          answer: "Yes, either by upgrading to Pro/Singularity or by activating the $1.49 Apex Unbounded Pass for 24 hours, which lifts the ±200 ELO band cap."
        },
        {
          tag: "Humanized AI",
          question: "Do Shadow Bots solve Olympiad proofs instantaneously?",
          answer: "No. Each persona tier models realistic think-time distributions and cadence curves calibrated from historical benchmark runs so races feel genuinely competitive."
        },
        {
          tag: "Day 1 V1.0",
          question: "Are all 12 Shadow Bots active during the Dec 16–19 Pure General Phase?",
          answer: "Yes. All 12 calibrated Shadow Bots (#01 Spark BOT through #12 Apex BOT) launch on Day 1 (Dec 16, 2026, V1.0) under General Mode rules, with December running Mixed (#05) pools and #01–#04 single-domain pools unlocking sequentially Mid-Jan–Mar 2027."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-shadow-bot-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.shadowBotSpec;
    var arenas = data.coreArenas;

    root.innerHTML =
      renderHeroSection() +
      renderMechanicsSection(spec) +
      renderPersonaRosterSection(spec) +
      renderTiersAndPaygSection(spec) +
      renderMatchmakerSection(spec, arenas) +
      renderShadowBotTimelineSection() +
      renderShadowBotDeepDiveSection() +
      renderShadowBotFaqSection();

    bindEvents();
  }

  function updateMatchmakerInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("shadow-bot-matchmaker");
    if (!data || !section) return;

    var evalRes = evaluateMatchmaker(data.shadowBotSpec);
    var temp = doc.createElement("div");
    temp.innerHTML = renderMatchmakerSection(data.shadowBotSpec, data.coreArenas);

    var nextResults = temp.querySelector("#ae-sb-results");
    var curResults = section.querySelector("#ae-sb-results");
    if (nextResults && curResults) {
      curResults.innerHTML = nextResults.innerHTML;
      if (global.AE_RENDER && global.AE_RENDER.animateNumbers) {
        global.AE_RENDER.animateNumbers(curResults);
      }
    }

    var userVal = doc.getElementById("ae-sb-user-val");
    if (userVal) userVal.textContent = matchState.userLiveElo + " ELO";

    var botVal = doc.getElementById("ae-sb-bot-val");
    if (botVal) {
      botVal.textContent =
        (matchState.targetBotElo >= 3000
          ? matchState.targetBotElo + " (3000+)"
          : matchState.targetBotElo) + " ELO";
    }

    var tierSel = doc.getElementById("ae-sb-tier-select");
    if (tierSel) tierSel.value = matchState.tierId;

    var arenaSel = doc.getElementById("ae-sb-arena-select");
    if (arenaSel) arenaSel.value = matchState.arenaCode;

    var durSel = doc.getElementById("ae-sb-dur-select");
    if (durSel) durSel.value = String(matchState.durationMin);

    var apexBtn = doc.getElementById("ae-sb-apex-pass");
    if (apexBtn) apexBtn.classList.toggle("is-active", matchState.apexUnlockPass);

    var marathonBtn = doc.getElementById("ae-sb-marathon-pass");
    if (marathonBtn) marathonBtn.classList.toggle("is-active", matchState.marathonPass);

    var unratedOpt = doc.getElementById("ae-sb-unrated-opt");
    if (unratedOpt) {
      unratedOpt.classList.toggle("is-active", matchState.preferUnratedPractice && !evalRes.belowLiveElo);
      unratedOpt.disabled = evalRes.belowLiveElo;
    }
  }

  function bindEvents() {
    var section = doc.getElementById("shadow-bot-matchmaker");
    if (!section) return;

    var userSlider = doc.getElementById("ae-sb-user-elo");
    if (userSlider) {
      userSlider.addEventListener("input", function () {
        matchState.userLiveElo = parseInt(this.value, 10) || 0;
        updateMatchmakerInPlace();
      });
    }

    var botSlider = doc.getElementById("ae-sb-bot-elo");
    if (botSlider) {
      botSlider.addEventListener("input", function () {
        matchState.targetBotElo = parseInt(this.value, 10) || 0;
        updateMatchmakerInPlace();
      });
    }

    var tierSel = doc.getElementById("ae-sb-tier-select");
    if (tierSel) {
      tierSel.addEventListener("change", function () {
        matchState.tierId = this.value || "free";
        updateMatchmakerInPlace();
      });
    }

    var arenaSel = doc.getElementById("ae-sb-arena-select");
    if (arenaSel) {
      arenaSel.addEventListener("change", function () {
        matchState.arenaCode = this.value || "#01";
        updateMatchmakerInPlace();
      });
    }

    var durSel = doc.getElementById("ae-sb-dur-select");
    if (durSel) {
      durSel.addEventListener("change", function () {
        matchState.durationMin = parseInt(this.value, 10) || 15;
        updateMatchmakerInPlace();
      });
    }

    var apexBtn = doc.getElementById("ae-sb-apex-pass");
    if (apexBtn) {
      apexBtn.addEventListener("click", function () {
        matchState.apexUnlockPass = !matchState.apexUnlockPass;
        updateMatchmakerInPlace();
      });
    }

    var marathonBtn = doc.getElementById("ae-sb-marathon-pass");
    if (marathonBtn) {
      marathonBtn.addEventListener("click", function () {
        matchState.marathonPass = !matchState.marathonPass;
        updateMatchmakerInPlace();
      });
    }

    var unratedOpt = doc.getElementById("ae-sb-unrated-opt");
    if (unratedOpt) {
      unratedOpt.addEventListener("click", function () {
        matchState.preferUnratedPractice = !matchState.preferUnratedPractice;
        updateMatchmakerInPlace();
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
