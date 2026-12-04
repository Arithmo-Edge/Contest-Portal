/**
 * Arithmo-Edge: 05. URL Direct Rival Challenge — Private Link & @Handle Rooms
 * Dynamic specification renderer & Interactive Duel & Room Configurator
 */
(function (global, doc) {
  "use strict";

  var cfgState = {
    durationMin: 30,
    playerCount: 2,
    tierId: "free",
    paygPack: "none", // "none" | "duelist-5" | "day-room-pass" | "extended-link"
    ratedConsent: false,
    inviteStatus: "pending", // "pending" | "accepted" | "expired"
    hostElo: 1200,
    desiredProblemElo: 1200
  };

  function getSelectedTier(tiers) {
    return (
      tiers.filter(function (t) {
        return t.id === cfgState.tierId;
      })[0] || tiers[0]
    );
  }

  function evaluateRoom(spec, duelSpec) {
    var tier = getSelectedTier(duelSpec.tiers);
    var hasDayPass = cfgState.paygPack === "day-room-pass";
    var hasExtendedLink = cfgState.paygPack === "extended-link";
    var effectiveMaxPlayers = hasDayPass ? 10 : tier.maxPlayers;
    var roomAllowed = cfgState.playerCount <= effectiveMaxPlayers;
    var antiFarmingViolation = cfgState.desiredProblemElo < cfgState.hostElo;
    var enforcedProblemElo = Math.max(cfgState.hostElo, cfgState.desiredProblemElo);
    var inviteWindowText = hasExtendedLink ? "1 Hour (Extended Link Pass)" : "15 Minutes (Default)";
    var quotaDeductionText =
      cfgState.inviteStatus === "expired"
        ? "0 quota / 0 tokens deducted (auto-expired unaccepted)"
        : cfgState.inviteStatus === "accepted"
        ? "1 host challenge credit used on accept (Joining rivals pay 0)"
        : "Pending acceptance — 0 deducted until a rival joins";

    return {
      tier: tier,
      effectiveMaxPlayers: effectiveMaxPlayers,
      roomAllowed: roomAllowed,
      antiFarmingViolation: antiFarmingViolation,
      enforcedProblemElo: enforcedProblemElo,
      inviteWindowText: inviteWindowText,
      quotaDeductionText: quotaDeductionText
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 05 · Private Link &amp; @Handle Arena</div>' +
      '<h1 class="ae-h1">05. URL Direct Rival Challenge — Private Link &amp; @Handle Rooms</h1>' +
      '<p class="ae-lead">' +
      "Challenge specific friends or training rivals via a private shareable URL or @handle invite valid for 15 minutes. " +
      "If nobody accepts before expiry, zero quota or tokens are deducted from the host. " +
      "Defaults to Unrated sparring with an optional Mutual-Consent Rated mode." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>15-Min Auto-Expire · 0 Quota Loss</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>2–10 Friends · 1–120 Mins</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Anti-Collusion Rated Telemetry</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#url-rival-configurator">Launch Duel &amp; Room Configurator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#url-rival-quotas">View Quotas &amp; PAYG Passes</a>' +
      "</div>" +
      "</div>" +
      '<aside class="ae-panel ae-hero-blueprint" aria-label="URL Direct Rival Snapshot">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Private Room Blueprint</div>' +
      '<h2 class="ae-h3">Direct Challenge Rules</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Invite Acceptance Window</span><span class="ae-blueprint-val ae-accent-cyan">15 Minutes (1h w/ PAYG Pass)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Unaccepted Link Expiry</span><span class="ae-blueprint-val ae-accent-amber">0 Quota / 0 Tokens Deducted</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Room Size &amp; Durations</span><span class="ae-blueprint-val">2–10 Friends · 1–120 Mins</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Default Rating State</span><span class="ae-blueprint-val">Unrated (Consent Rated Opt-In)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Free Tier Host Quota</span><span class="ae-blueprint-val ae-accent-violet">5 Direct Challenges / Month</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Joining Invited Friends</span><span class="ae-blueprint-val">100% Free Always</span></li>' +
      "</ul>" +
      "</aside>" +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="URL Direct Rival Key Numbers">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">15 min</span>' +
      '<span class="ae-kpi-label">Invite Link Validity</span>' +
      '<span class="ae-kpi-sub">Zero quota deduction if expired</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">2–10</span>' +
      '<span class="ae-kpi-label">Friends Per Private Room</span>' +
      '<span class="ae-kpi-sub">1, 5, 15, 30, 60, or 120 minutes</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">+5 to +50</span>' +
      '<span class="ae-kpi-label">Difficulty-Scaled Points</span>' +
      '<span class="ae-kpi-sub">Zero negative marks · 3-level tie-break</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">5 / mo</span>' +
      '<span class="ae-kpi-label">Free Tier Direct Challenges</span>' +
      '<span class="ae-kpi-sub">Plus/Pro/Singularity &amp; PAYG scaling</span>' +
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
      '<section class="ae-section" id="url-rival-mechanics">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Invite Lifecycle &amp; Room Integrity</div>' +
      '<h2 class="ae-h2">15-Minute Expiry Protection, Private Rooms &amp; Mutual-Consent Rated Play</h2>' +
      '<p class="ae-prose">Direct challenges share the unseen past-contest and 42-Engine AI stream engine of Ranked Arena Duels while adding zero-penalty invite expiration and explicit mutual-consent safeguards.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cardsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderQuotasAndPaygSection(spec, duelSpec) {
    var tierRows = duelSpec.tiers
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
          global.AE_RENDER.esc(t.urlQuota) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc("Up to " + t.maxPlayers + " Players") +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(t.eloWindow) +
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
      '<section class="ae-section" id="url-rival-quotas">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Quotas &amp; Pay-As-You-Go</div>' +
      '<h2 class="ae-h2">Subscription Tiers &amp; Private Challenge PAYG Passes</h2>' +
      '<p class="ae-prose">Once paid tiers launch, Free ($0) includes 5 direct challenges per month (joining an invite is always free), with scalable room sizes and PAYG passes.</p>' +
      "</div>" +
      '<div class="ae-table-block" style="margin-bottom: 28px;">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Tier</th>' +
      '<th scope="col">Price</th>' +
      '<th scope="col">Direct Challenge Quota</th>' +
      '<th scope="col">Max Room Capacity</th>' +
      '<th scope="col">Problem ELO Control</th>' +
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

  function renderConfiguratorSection(spec, duelSpec) {
    var evalRes = evaluateRoom(spec, duelSpec);

    var durOptions = spec.durations.map(function (d) {
      return { value: String(d), label: d + " Minutes" };
    });
    var durSelectHtml = global.AE_RENDER.renderSelect(
      "ae-ur-dur-select",
      "",
      durOptions,
      String(cfgState.durationMin),
      "Room Duration"
    );

    var playerOptions = [2, 3, 4, 6, 8, 10].map(function (n) {
      return { value: String(n), label: n + " Friends" };
    });
    var playerSelectHtml = global.AE_RENDER.renderSelect(
      "ae-ur-players-select",
      "",
      playerOptions,
      String(cfgState.playerCount),
      "Friend Room Size"
    );

    var tierOptions = duelSpec.tiers.map(function (t) {
      return { value: t.id, label: t.name + " (" + t.price + ")" };
    });
    var tierSelectHtml = global.AE_RENDER.renderSelect(
      "ae-ur-tier-select",
      "",
      tierOptions,
      cfgState.tierId,
      "Host Subscription Tier"
    );

    var paygOptions = [
      { value: "none", label: "No PAYG Pass" },
      { value: "duelist-5", label: "Duelist 5-Pack ($0.99)" },
      { value: "day-room-pass", label: "24-Hour Room Pass ($1.99)" },
      { value: "extended-link", label: "Extended 1-Hour Link Pass" }
    ];
    var paygSelectHtml = global.AE_RENDER.renderSelect(
      "ae-ur-payg-select",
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
        " ELO. Minimum allowed: " +
        evalRes.enforcedProblemElo +
        " ELO."
      : "VALID FLOOR: Problem ELO (" +
        cfgState.desiredProblemElo +
        ") >= Host Live ELO (" +
        cfgState.hostElo +
        ").";

    var roomCapacityText = evalRes.roomAllowed
      ? "SUPPORTED: " + cfgState.playerCount + " friends allowed (Max " + evalRes.effectiveMaxPlayers + ")."
      : "PASS REQUIRED: " +
        cfgState.playerCount +
        " friends exceeds " +
        evalRes.tier.name +
        " cap (" +
        evalRes.effectiveMaxPlayers +
        "). Use Singularity or 24-Hour Room Pass ($1.99).";

    return (
      '<section class="ae-section" id="url-rival-configurator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Duel &amp; Room Configurator</h2>' +
      '<p class="ae-prose">Configure room duration (1–120m), friend count (2–10), subscription tier or PAYG pass, Unrated vs Mutual-Consent Rated mode, 15-minute invite expiry, and Anti-Farming ELO floor.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-ur-dur-select">1. Select Room Duration (1–120 Minutes)</label>' +
      durSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-ur-players-select">2. Friend Room Size (2–10 Players)</label>' +
      playerSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-ur-tier-select">3. Host Tier &amp; Arithmo Wallet PAYG Pass</label>' +
      tierSelectHtml +
      '<div style="margin-top: 8px;">' +
      paygSelectHtml +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. Rating Consent &amp; Invite Lifecycle Simulation</div>' +
      '<div class="ae-filter-options">' +
      '<button type="button" class="ae-choice-btn' +
      (!cfgState.ratedConsent ? " is-active" : "") +
      '" data-ur-consent="false">Unrated (Default Sparring)</button>' +
      '<button type="button" class="ae-choice-btn' +
      (cfgState.ratedConsent ? " is-active" : "") +
      '" data-ur-consent="true">Rated (All Rivals Consent)</button>' +
      "</div>" +
      '<div class="ae-filter-options" style="margin-top: 6px;">' +
      '<button type="button" class="ae-choice-btn' +
      (cfgState.inviteStatus === "pending" ? " is-active" : "") +
      '" data-ur-invite="pending">Invite Pending</button>' +
      '<button type="button" class="ae-choice-btn' +
      (cfgState.inviteStatus === "accepted" ? " is-active" : "") +
      '" data-ur-invite="accepted">Simulate Rival Accept</button>' +
      '<button type="button" class="ae-choice-btn' +
      (cfgState.inviteStatus === "expired" ? " is-active" : "") +
      '" data-ur-invite="expired">Simulate Expiry (0 Loss)</button>' +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group" style="padding-top: 10px; border-top: 1px solid var(--border-hairline);">' +
      '<div class="ae-filter-label">5. Anti-Farming ELO Verification · Host Live ELO: <span class="mono ae-accent-cyan">' +
      cfgState.hostElo +
      '</span> · Problem ELO: <span class="mono ae-accent-amber">' +
      cfgState.desiredProblemElo +
      "</span></div>" +
      '<label class="ae-spec-key" for="ae-ur-host-elo">Host Live ELO (200–2800)</label>' +
      '<input type="range" id="ae-ur-host-elo" min="200" max="2800" step="50" value="' +
      cfgState.hostElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" />' +
      '<label class="ae-spec-key" for="ae-ur-prob-elo">Desired Custom Problem ELO (200–2800)</label>' +
      '<input type="range" id="ae-ur-prob-elo" min="200" max="2800" step="50" value="' +
      cfgState.desiredProblemElo +
      '" style="width: 100%; accent-color: var(--accent-amber);" />' +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-ur-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(evalRes.tier.name + " Tier · " + cfgState.durationMin + "m Private URL Room") +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">Direct Rival Challenge Room Status</h3>' +
      "</div>" +
      '<div class="mono ' +
      (evalRes.antiFarmingViolation || !evalRes.roomAllowed ? "ae-accent-amber" : "ae-accent-cyan") +
      '" style="font-size: 1.15rem; font-weight: 700;">' +
      (evalRes.antiFarmingViolation
        ? "ANTI-FARMING LOCKED"
        : !evalRes.roomAllowed
        ? "PASS REQUIRED"
        : cfgState.inviteStatus === "expired"
        ? "EXPIRED · 0 QUOTA USED"
        : cfgState.inviteStatus === "accepted"
        ? "ROOM LIVE (" + cfgState.playerCount + "P)"
        : "LINK ACTIVE") +
      "</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge(
        cfgState.ratedConsent ? "Rated · Mutual Consent" : "Mandatory Unrated",
        cfgState.ratedConsent ? "rated" : "unrated"
      ) +
      global.AE_RENDER.statusBadge(
        evalRes.antiFarmingViolation ? "COI / Anti-Farming Locked" : evalRes.roomAllowed ? "Eligible · 15m Link" : "Pass Required",
        evalRes.antiFarmingViolation ? "locked" : evalRes.roomAllowed ? "eligible" : "strike"
      ) +
      "</div>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Invite Acceptance Window</span><span class="ae-blueprint-val ae-accent-cyan">' +
      global.AE_RENDER.esc(evalRes.inviteWindowText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Host Quota Impact</span><span class="ae-blueprint-val ae-accent-amber" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(evalRes.quotaDeductionText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Room Capacity Check</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(roomCapacityText) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Rating &amp; Telemetry Mode</span><span class="ae-blueprint-val ae-accent-violet" style="font-size: 0.8rem;">' +
      (cfgState.ratedConsent
        ? "Rated (All Rivals Consented · Anti-Collusion Telemetry Active)"
        : "Unrated (Default Friendly / Practice Sparring)") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Anti-Farming Floor Check</span><span class="ae-blueprint-val ' +
      (evalRes.antiFarmingViolation ? "ae-accent-amber" : "ae-accent-cyan") +
      '" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(antiFarmText) +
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
    return page === "contest/url-rival/" && Boolean(doc.getElementById("contest-url-rival-app"));
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-url-rival-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.urlRivalSpec;
    var duelSpec = data.rankedDuelSpec;

    root.innerHTML =
      renderHeroSection() +
      renderMechanicsSection(spec) +
      renderQuotasAndPaygSection(spec, duelSpec) +
      renderConfiguratorSection(spec, duelSpec);

    bindEvents();
  }

  function updateConfiguratorInPlace() {
    var data = global.ARITHMO_DATA;
    var section = doc.getElementById("url-rival-configurator");
    if (!data || !section) return;

    var temp = doc.createElement("div");
    temp.innerHTML = renderConfiguratorSection(data.urlRivalSpec, data.rankedDuelSpec);
    var nextResults = temp.querySelector("#ae-ur-results");
    var curResults = section.querySelector("#ae-ur-results");
    if (nextResults && curResults) {
      curResults.innerHTML = nextResults.innerHTML;
      if (global.AE_RENDER && global.AE_RENDER.animateNumbers) {
        global.AE_RENDER.animateNumbers(curResults);
      }
    }

    var durSel = doc.getElementById("ae-ur-dur-select");
    if (durSel) durSel.value = String(cfgState.durationMin);

    var pSel = doc.getElementById("ae-ur-players-select");
    if (pSel) pSel.value = String(cfgState.playerCount);

    var tSel = doc.getElementById("ae-ur-tier-select");
    if (tSel) tSel.value = cfgState.tierId;

    var paygSel = doc.getElementById("ae-ur-payg-select");
    if (paygSel) paygSel.value = cfgState.paygPack;

    var cBtns = section.querySelectorAll("[data-ur-consent]");
    for (var n = 0; n < cBtns.length; n++) {
      cBtns[n].classList.toggle(
        "is-active",
        (cBtns[n].getAttribute("data-ur-consent") === "true") === cfgState.ratedConsent
      );
    }

    var iBtns = section.querySelectorAll("[data-ur-invite]");
    for (var p = 0; p < iBtns.length; p++) {
      iBtns[p].classList.toggle(
        "is-active",
        iBtns[p].getAttribute("data-ur-invite") === cfgState.inviteStatus
      );
    }

    var spans = section.querySelectorAll(".ae-filter-label span");
    if (spans[0]) spans[0].textContent = String(cfgState.hostElo);
    if (spans[1]) spans[1].textContent = String(cfgState.desiredProblemElo);
  }

  function bindEvents() {
    var section = doc.getElementById("url-rival-configurator");
    if (!section) return;

    var durSel = doc.getElementById("ae-ur-dur-select");
    if (durSel) {
      durSel.addEventListener("change", function () {
        cfgState.durationMin = parseInt(this.value, 10) || 30;
        updateConfiguratorInPlace();
      });
    }

    var pSel = doc.getElementById("ae-ur-players-select");
    if (pSel) {
      pSel.addEventListener("change", function () {
        cfgState.playerCount = parseInt(this.value, 10) || 2;
        updateConfiguratorInPlace();
      });
    }

    var tSel = doc.getElementById("ae-ur-tier-select");
    if (tSel) {
      tSel.addEventListener("change", function () {
        cfgState.tierId = this.value || "free";
        updateConfiguratorInPlace();
      });
    }

    var paygSel = doc.getElementById("ae-ur-payg-select");
    if (paygSel) {
      paygSel.addEventListener("change", function () {
        cfgState.paygPack = this.value || "none";
        updateConfiguratorInPlace();
      });
    }

    var cBtns = section.querySelectorAll("[data-ur-consent]");
    for (var n = 0; n < cBtns.length; n++) {
      cBtns[n].addEventListener("click", function () {
        cfgState.ratedConsent = this.getAttribute("data-ur-consent") === "true";
        updateConfiguratorInPlace();
      });
    }

    var iBtns = section.querySelectorAll("[data-ur-invite]");
    for (var p = 0; p < iBtns.length; p++) {
      iBtns[p].addEventListener("click", function () {
        cfgState.inviteStatus = this.getAttribute("data-ur-invite") || "pending";
        updateConfiguratorInPlace();
      });
    }

    var hostRange = doc.getElementById("ae-ur-host-elo");
    if (hostRange) {
      hostRange.addEventListener("input", function () {
        cfgState.hostElo = parseInt(this.value, 10) || 1200;
        updateConfiguratorInPlace();
      });
    }

    var probRange = doc.getElementById("ae-ur-prob-elo");
    if (probRange) {
      probRange.addEventListener("input", function () {
        cfgState.desiredProblemElo = parseInt(this.value, 10) || 1200;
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
