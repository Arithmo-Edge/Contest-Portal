/**
 * Arithmo-Edge: 04. Ranked Arena Duel — Global Multiplayer Pool
 * Dynamic specification renderer & Interactive Duel & Room Configurator
 */
(function (global, doc) {
  "use strict";

  var cfgState = {
    durationMin: 15,
    playerCount: 2,
    tierId: "pro",
    launchOfferActive: false,
    paygPack: "none", // "none" | "duelist-5" | "modifier-pass" | "day-room-pass"
    questionCount: 15,
    overtimeEnabled: true,
    hostElo: 1450,
    desiredProblemElo: 1450
  };

  function getSelectedTier(spec) {
    return (
      spec.tiers.filter(function (t) {
        return t.id === cfgState.tierId;
      })[0] || spec.tiers[0]
    );
  }

  function evaluateConfiguration(spec) {
    var tier = getSelectedTier(spec);
    var hasDayPass = cfgState.paygPack === "day-room-pass";
    var hasModifierPass = cfgState.paygPack === "modifier-pass";
    var effectiveMaxPlayers = hasDayPass ? 10 : tier.maxPlayers;
    var roomAllowed = cfgState.playerCount <= effectiveMaxPlayers;
    var antiFarmingViolation = cfgState.desiredProblemElo < cfgState.hostElo;
    var enforcedProblemElo = Math.max(cfgState.hostElo, cfgState.desiredProblemElo);
    var customCountAllowed = tier.id === "plus" || tier.id === "pro" || tier.id === "singularity" || hasModifierPass || hasDayPass;
    var customEloAllowed = tier.customEloControl || hasModifierPass || hasDayPass;
    var effectiveQuota = cfgState.launchOfferActive
      ? "50 free duels/month (Pre-Paid Launch Offer)"
      : tier.rankedQuota + (cfgState.paygPack === "duelist-5" ? " + Duelist 5-Pack ($0.99)" : "");

    return {
      tier: tier,
      effectiveMaxPlayers: effectiveMaxPlayers,
      roomAllowed: roomAllowed,
      antiFarmingViolation: antiFarmingViolation,
      enforcedProblemElo: enforcedProblemElo,
      customCountAllowed: customCountAllowed,
      customEloAllowed: customEloAllowed,
      effectiveQuota: effectiveQuota,
      mirrorFallbackActive: cfgState.playerCount === 2
    };
  }

  function renderHeroSection(spec) {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 04 · Real-Time Global Matchmaking</div>' +
      '<h1 class="ae-h1">04. Ranked Arena Duel — Global Multiplayer Pool</h1>' +
      '<p class="ae-lead">' +
      "Real-time global pool arena supporting 2 to 10 players across 6 selectable durations (1 to 120 minutes). " +
      "Streams strictly unseen past-contest problems paired with Arithmo-Edge's 42-Engine AI core, " +
      "scoring +5 to +50 points with zero negative marks and host-only quotas." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>Joining Others: 100% Free &amp; Unlimited</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Launch Offer: 50 Free Duels/Mo</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Hard Anti-Farming ELO Lock</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#ranked-duel-configurator">Launch Duel &amp; Room Configurator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#ranked-duel-tiers">Compare Tiers &amp; PAYG Packs</a>' +
      "</div>" +
      "</div>" +
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Ranked Arena Duel Summary">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Pool Matchmaking Snapshot</div>' +
      '<h2 class="ae-h3">Arena Duel Parameters</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Player Capacity</span><span class="ae-blueprint-val ae-accent-cyan">2 to 10 Players</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Selectable Durations</span><span class="ae-blueprint-val">1 · 5 · 15 · 30 · 60 · 120 min</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">1v1 60s No-Match Fallback</span><span class="ae-blueprint-val ae-accent-violet">Stealth ELO-Mirror Cadence</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Scoring &amp; Wrong Penalty</span><span class="ae-blueprint-val">+5 to +50 pts · 0 Negative</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Joining Other Hosts</span><span class="ae-blueprint-val ae-accent-amber">100% Free &amp; Unlimited</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Anti-Farming Rule</span><span class="ae-blueprint-val">Problem ELO &gt;= Host ELO</span></li>' +
      "</ul>" +
      "</aside>" +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Ranked Duel Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">2–10</span>' +
      '<span class="ae-kpi-label">Players Per Arena Pool</span>' +
      '<span class="ae-kpi-sub">1v1 fallback to ELO-mirror after 60s</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">1–120m</span>' +
      '<span class="ae-kpi-label">6 Selectable Durations</span>' +
      '<span class="ae-kpi-sub">1, 5, 15, 30, 60, or 120 minutes</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">+5 to +50</span>' +
      '<span class="ae-kpi-label">Difficulty-Scaled Points</span>' +
      '<span class="ae-kpi-sub">Zero negative marks · 3-level tie-break</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">50 / mo</span>' +
      '<span class="ae-kpi-label">Pre-Paid Launch Offer</span>' +
      '<span class="ae-kpi-sub">Free duels until paid tiers activate</span>' +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderMechanicsSection(spec) {
    var mechCards = spec.coreMechanics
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
      '<section class="ae-section" id="ranked-duel-mechanics">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Stream, Scoring &amp; Tie-Breakers</div>' +
      '<h2 class="ae-h2">Unseen Problem Stream, +5 to +50 Scoring &amp; 3-Level Tie-Breaker</h2>' +
      '<p class="ae-prose">Every Ranked Arena Duel enforces strict unseen problem sourcing and anti-farming difficulty floors while guaranteeing zero negative penalties on wrong submissions.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      mechCards +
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
          global.AE_RENDER.esc(t.rankedQuota) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(t.eloWindow) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(t.questionControl) +
          (t.overtimeToggle ? " · Overtime Loop" : "") +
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
      '<section class="ae-section" id="ranked-duel-tiers">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Host-Only Quotas &amp; Arithmo Wallet</div>' +
      '<h2 class="ae-h2">Subscription Tiers &amp; Pay-As-You-Go (PAYG) Packs</h2>' +
      '<p class="ae-prose">' +
      global.AE_RENDER.esc(spec.joiningPolicy) +
      " " +
      global.AE_RENDER.esc(spec.prePaidOffer) +
      ".</p>" +
      "</div>" +
      '<div class="ae-table-block" style="margin-bottom: 28px;">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Tier</th>' +
      '<th scope="col">Price</th>' +
      '<th scope="col">Host Duel Quota</th>' +
      '<th scope="col">Problem / ELO Floor</th>' +
      '<th scope="col">Room &amp; Stream Controls</th>' +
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

  function renderConfiguratorSection(spec) {
    var evalRes = evaluateConfiguration(spec);

    var durOptions = spec.durations.map(function (d) {
      return { value: String(d), label: d + " Minutes" };
    });
    var durSelectHtml = global.AE_RENDER.renderSelect(
      "ae-rd-dur-select",
      "",
      durOptions,
      String(cfgState.durationMin),
      "Match Duration"
    );

    var playerOptions = [2, 3, 4, 6, 8, 10].map(function (n) {
      return { value: String(n), label: n + " Players" };
    });
    var playerSelectHtml = global.AE_RENDER.renderSelect(
      "ae-rd-players-select",
      "",
      playerOptions,
      String(cfgState.playerCount),
      "Pool Room Size"
    );

    var tierOptions = spec.tiers.map(function (t) {
      return { value: t.id, label: t.name + " (" + t.price + ")" };
    });
    var tierSelectHtml = global.AE_RENDER.renderSelect(
      "ae-rd-tier-select",
      "",
      tierOptions,
      cfgState.tierId,
      "Host Subscription Tier"
    );

    var paygOptions = [
      { value: "none", label: "No PAYG Pack" },
      { value: "duelist-5", label: "Duelist 5-Pack ($0.99)" },
      { value: "modifier-pass", label: "Modifier Pass ($0.29)" },
      { value: "day-room-pass", label: "24h 10-Player Pass ($1.99)" }
    ];
    var paygSelectHtml = global.AE_RENDER.renderSelect(
      "ae-rd-payg-select",
      "",
      paygOptions,
      cfgState.paygPack,
      "Arithmo Wallet PAYG Pass"
    );

    var antiFarmText = evalRes.antiFarmingViolation
      ? "ANTI-FARMING BLOCKED: Requested " +
        cfgState.desiredProblemElo +
        " ELO < Host Live " +
        cfgState.hostElo +
        " ELO. Enforced minimum floor: " +
        evalRes.enforcedProblemElo +
        " ELO."
      : "VALID FLOOR: Problem ELO (" +
        cfgState.desiredProblemElo +
        ") >= Host Live ELO (" +
        cfgState.hostElo +
        ").";

    var roomCapacityText = evalRes.roomAllowed
      ? "SUPPORTED: " + cfgState.playerCount + " players allowed (Max " + evalRes.effectiveMaxPlayers + ")."
      : "UPGRADE OR PASS REQUIRED: " +
        cfgState.playerCount +
        " players exceeds " +
        evalRes.tier.name +
        " cap (" +
        evalRes.effectiveMaxPlayers +
        "). Select Singularity or 24-Hour Room Pass ($1.99).";

    return (
      '<section class="ae-section" id="ranked-duel-configurator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Duel &amp; Room Configurator</h2>' +
      '<p class="ae-prose">Pick duration (1–120m), player count (2–10), subscription tier (Free to Singularity) or PAYG passes, and verify the Hard Anti-Farming ELO floor check.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-rd-dur-select">1. Select Match Duration (1–120 Minutes)</label>' +
      durSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-rd-players-select">2. Pool / Room Size (2–10 Players)</label>' +
      playerSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-rd-tier-select">3. Host Subscription Tier &amp; Launch Offer</label>' +
      tierSelectHtml +
      '<div class="ae-filter-options" style="margin-top: 6px;">' +
      '<button type="button" class="ae-choice-btn' +
      (cfgState.launchOfferActive ? " is-active" : "") +
      '" id="ae-rd-launch-toggle">Pre-Paid Launch Offer (50 Free/Mo)</button>' +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-rd-payg-select">4. Arithmo Wallet PAYG Pass</label>' +
      paygSelectHtml +
      "</div>" +
      '<div class="ae-filter-group" style="padding-top: 10px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label">5. Anti-Farming ELO Verification · Host Live ELO: <span class="mono ae-accent-cyan">' +
      cfgState.hostElo +
      '</span> · Problem ELO: <span class="mono ae-accent-amber">' +
      cfgState.desiredProblemElo +
      "</span></div>" +
      '<label class="ae-spec-key" for="ae-rd-host-elo">Host Live ELO (200–2800)</label>' +
      '<input type="range" id="ae-rd-host-elo" min="200" max="2800" step="50" value="' +
      cfgState.hostElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" />' +
      '<label class="ae-spec-key" for="ae-rd-prob-elo">Desired Custom Problem ELO (200–2800)</label>' +
      '<input type="range" id="ae-rd-prob-elo" min="200" max="2800" step="50" value="' +
      cfgState.desiredProblemElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" />' +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-rd-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(evalRes.tier.name + " Tier · " + cfgState.durationMin + " Min Pool") +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">Configured Ranked Arena Room</h3>' +
      "</div>" +
      '<div class="mono ' +
      (evalRes.antiFarmingViolation || !evalRes.roomAllowed ? "ae-accent-amber" : "ae-accent-cyan") +
      '" style="font-size: 1.15rem; font-weight: 700;">' +
      (evalRes.antiFarmingViolation
        ? "ANTI-FARMING LOCKED"
        : evalRes.roomAllowed
        ? "READY (" + cfgState.playerCount + "P · " + cfgState.durationMin + "m)"
        : "PASS REQUIRED") +
      "</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        evalRes.antiFarmingViolation ? "Anti-Farming Locked" : "Rated · Unseen Pool",
        evalRes.antiFarmingViolation ? "locked" : "rated"
      ) +
      global.AE_RENDER.statusBadge(
        evalRes.roomAllowed ? "Eligible · " + cfgState.playerCount + "P Lobby" : "Pass Required",
        evalRes.roomAllowed ? "eligible" : "strike"
      ) +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Host Quota Active</span><span class="ae-blueprint-val ae-accent-cyan">' +
      global.AE_RENDER.esc(evalRes.effectiveQuota) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Room Capacity Status</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(roomCapacityText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Anti-Farming Floor Check</span><span class="ae-blueprint-val ' +
      (evalRes.antiFarmingViolation ? "ae-accent-amber" : "ae-accent-cyan") +
      '" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(antiFarmText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Problem Stream &amp; Controls</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(
        evalRes.customCountAllowed
          ? evalRes.tier.questionControl + " + Overtime Loop"
          : "Default Infinite Stream (Unseen + 42-Engine AI)"
      ) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">1v1 60s Match Fallback</span><span class="ae-blueprint-val ae-accent-violet">' +
      (evalRes.mirrorFallbackActive
        ? "Active: Stealth ELO-mirror engages after 60s wait"
        : "Multiplayer pool (" + cfgState.playerCount + "P lobby)") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Joining Other Hosts</span><span class="ae-blueprint-val">100% Free &amp; Unlimited · 0 Negative Marks</span></li>' +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/ranked-duel/" && Boolean(doc.getElementById("contest-ranked-duel-app"));
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-ranked-duel-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.rankedDuelSpec;
    root.innerHTML =
      renderHeroSection(spec) +
      renderMechanicsSection(spec) +
      renderTiersAndPaygSection(spec) +
      renderConfiguratorSection(spec);

    bindEvents();
  }

  function updateConfiguratorInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("ranked-duel-configurator");
    if (!data || !section) return;

    var temp = doc.createElement("div");
    temp.innerHTML = renderConfiguratorSection(data.rankedDuelSpec);
    var nextResults = temp.querySelector("#ae-rd-results");
    var curResults = section.querySelector("#ae-rd-results");
    if (nextResults && curResults) {
      curResults.innerHTML = nextResults.innerHTML;
      if (global.AE_RENDER && global.AE_RENDER.animateNumbers) {
        global.AE_RENDER.animateNumbers(curResults);
      }
    }

    var durSel = doc.getElementById("ae-rd-dur-select");
    if (durSel) durSel.value = String(cfgState.durationMin);

    var pSel = doc.getElementById("ae-rd-players-select");
    if (pSel) pSel.value = String(cfgState.playerCount);

    var tSel = doc.getElementById("ae-rd-tier-select");
    if (tSel) tSel.value = cfgState.tierId;

    var paygSel = doc.getElementById("ae-rd-payg-select");
    if (paygSel) paygSel.value = cfgState.paygPack;

    var launchBtn = doc.getElementById("ae-rd-launch-toggle");
    if (launchBtn) {
      launchBtn.classList.toggle("is-active", cfgState.launchOfferActive);
    }

    var spans = section.querySelectorAll(".ae-filter-label span");
    if (spans[0]) spans[0].textContent = String(cfgState.hostElo);
    if (spans[1]) spans[1].textContent = String(cfgState.desiredProblemElo);
  }

  function bindEvents() {
    var section = doc.getElementById("ranked-duel-configurator");
    if (!section) return;

    var durSel = doc.getElementById("ae-rd-dur-select");
    if (durSel) {
      durSel.addEventListener("change", function () {
        cfgState.durationMin = parseInt(this.value, 10) || 15;
        updateConfiguratorInPlace();
      });
    }

    var pSel = doc.getElementById("ae-rd-players-select");
    if (pSel) {
      pSel.addEventListener("change", function () {
        cfgState.playerCount = parseInt(this.value, 10) || 2;
        updateConfiguratorInPlace();
      });
    }

    var tSel = doc.getElementById("ae-rd-tier-select");
    if (tSel) {
      tSel.addEventListener("change", function () {
        cfgState.tierId = this.value || "free";
        updateConfiguratorInPlace();
      });
    }

    var paygSel = doc.getElementById("ae-rd-payg-select");
    if (paygSel) {
      paygSel.addEventListener("change", function () {
        cfgState.paygPack = this.value || "none";
        updateConfiguratorInPlace();
      });
    }

    var launchBtn = doc.getElementById("ae-rd-launch-toggle");
    if (launchBtn) {
      launchBtn.addEventListener("click", function () {
        cfgState.launchOfferActive = !cfgState.launchOfferActive;
        updateConfiguratorInPlace();
      });
    }

    var hostRange = doc.getElementById("ae-rd-host-elo");
    if (hostRange) {
      hostRange.addEventListener("input", function () {
        cfgState.hostElo = parseInt(this.value, 10) || 1000;
        updateConfiguratorInPlace();
      });
    }

    var probRange = doc.getElementById("ae-rd-prob-elo");
    if (probRange) {
      probRange.addEventListener("input", function () {
        cfgState.desiredProblemElo = parseInt(this.value, 10) || 1000;
        updateConfiguratorInPlace();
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
