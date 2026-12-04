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
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Shadow Bot Gauntlet Summary">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Gauntlet Architecture</div>' +
      '<h2 class="ae-h3">Shadow Bot Parameters</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Bot Rating Spectrum</span><span class="ae-blueprint-val ae-accent-violet">0 – 3200+ ELO (12 Personas)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Human-Like Solve Cadence</span><span class="ae-blueprint-val">42s (Spark) &rarr; 7s (Apex)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Bot ELO &lt; Live ELO</span><span class="ae-blueprint-val ae-accent-amber">Mandatory Unrated (Locked)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Bot ELO &gt;= Live ELO</span><span class="ae-blueprint-val ae-accent-cyan">100% Rated (Optional Unrated)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Free / Plus Band</span><span class="ae-blueprint-val">±200 ELO (Unbounded w/ $1.49 Pass)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Pro / Singularity Band</span><span class="ae-blueprint-val">Unbounded 0–3200+ ELO</span></li>' +
      "</ul>" +
      "</aside>" +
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
      "</div>" +
      "</section>"
    );
  }

  function renderMechanicsSection(spec) {
    var cardsHtml = spec.coreMechanics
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

    var paygCards = spec.paygPacks
      .map(function (p) {
        return (
          '<article class="ae-elo-card">' +
          '<span class="mono ae-accent-amber" style="font-size: 0.85rem;">Arithmo Wallet · ' +
          global.AE_RENDER.esc(p.price) +
          "</span>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(p.name) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(p.rule) +
          "</p>" +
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
      '<div class="ae-filter-options" style="margin-top: 6px;">' +
      '<button type="button" class="ae-choice-btn' +
      (matchState.apexUnlockPass ? " is-active" : "") +
      '" id="ae-sb-apex-pass">Apex Unbounded Pass ($1.49 / 24h)</button>' +
      '<button type="button" class="ae-choice-btn' +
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
      '<div class="ae-filter-options" style="margin-top: 6px;">' +
      '<button type="button" class="ae-choice-btn' +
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
      renderMatchmakerSection(spec, arenas);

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
