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
      global.AE_RENDER.renderHeroVisual({
        imageKey: "ranked-duel.hero",
        svgType: "duel",
        accent: "cyan",
        ariaLabel: "Ranked Arena Duel Global Pool Telemetry",
        alt: "Multiplayer geometric arena battle visualization",
        liveLabel: "2–10 PLAYERS · GLOBAL POOL",
        tag: "0 NEGATIVE MARKS",
        stats: [
          { label: "Durations", value: "1 to 120 Mins", accent: "cyan" },
          { label: "Scoring", value: "+5 to +50 pts", accent: "green" },
          { label: "Launch Offer", value: "50 Free/Month", accent: "amber" }
        ]
      }) +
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
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Pool Matchmaking Snapshot",
        title: "Arena Duel Parameters",
        ariaLabel: "Ranked Arena Duel Summary",
        badge: "SPEC 04",
        rows: [
          { label: "Player Capacity", value: "2 to 10 Players", accent: "cyan" },
          { label: "Selectable Durations", value: "1 · 5 · 15 · 30 · 60 · 120 min" },
          { label: "1v1 60s No-Match Fallback", value: "Stealth ELO-Mirror Cadence", accent: "violet" },
          { label: "Scoring & Wrong Penalty", value: "+5 to +50 pts · 0 Negative" },
          { label: "Joining Other Hosts", value: "100% Free & Unlimited", accent: "amber" },
          { label: "Anti-Farming Rule", value: "Problem ELO >= Host ELO" },
          { label: "Release Availability", value: "Day 1 · Dec 16, 2026 (V1.0 · #05 Dec / #01–#04 Jan–Mar)" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderMechanicsSection(spec) {
    var mechIcons = ["duel", "clock", "elo", "shield"];
    var mechCards = spec.coreMechanics
      .map(function (m, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: mechIcons[idx % mechIcons.length],
            kicker: "Duel Mechanism 0" + (idx + 1),
            title: m.label,
            accent: "cyan"
          }) +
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

    var duelDiagrams = ["split-ratio", "payg-pass", "radial-gauge"];
    var paygCards = spec.paygPacks
      .map(function (p, idx) {
        var accent = idx === 0 ? "green" : idx === 1 ? "cyan" : "amber";
        var iconKey = idx === 0 ? "coin" : idx === 1 ? "pass" : "clock";
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "ranked-duel.pack." + idx,
            iconKey: iconKey,
            badge: "Wallet · " + p.price,
            tag: idx === 0 ? "5-Pack Tokens" : idx === 1 ? "Single Pass" : "24h 10P Room",
            alt: p.name + " PAYG pass",
            compact: true
          }) +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(p.name) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(p.rule) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(duelDiagrams[idx % duelDiagrams.length], accent) +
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
      '<div class="ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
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

  function renderRankedDuelTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "ranked-duel-workflow",
      kicker: "24/7 Matchmaking Pipeline",
      heading: "From Lobby Creation to Stealth 60s Mirror Fallback",
      intro: "Trace how Ranked Duel validates Unseen Pools, enforces Anti-Farming ELO floors, and keeps queue waits under 60 seconds.",
      steps: [
        {
          step: "01",
          phase: "Host Setup",
          badge: "1–120 Min · 2–10P",
          title: "Pick Arena, Duration & Room Capacity",
          detail: "Hosts spend 1 monthly quota slot (or PAYG pass) to configure 2–10 player lobbies; joining any host's room is always 100% free.",
          iconKey: "duel",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Shield Checks",
          badge: "Unseen + Floor",
          title: "Portal #13 Filter & Anti-Farming Lock",
          detail: "The engine intersects all players' Portal #13 histories to serve unseen problems and enforces Problem ELO >= Host Live ELO.",
          iconKey: "shield",
          accent: "green"
        },
        {
          step: "03",
          phase: "60s Queue Fallback",
          badge: "Stealth Mirror",
          title: "Human Opponent or Stealth Bot Mirror",
          detail: "If no human opponent enters a 1v1 queue within 60 seconds, a stealth ELO-matched Shadow Bot engages seamlessly without breaking cadence.",
          iconKey: "bot",
          accent: "violet"
        },
        {
          step: "04",
          phase: "Zero-Negative Scoring",
          badge: "3-Level Tie-Break",
          title: "Settle Live General ELO (Tracks 1–5)",
          detail: "Scores settle immediately across +5 to +50 pts with zero negative marks and deterministic 3-level tie-breaking.",
          iconKey: "elo",
          accent: "amber"
        }
      ]
    });
  }

  function renderRankedDuelDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "ranked-duel-deep-dive",
      kicker: "Economy & Fair Matchmaking",
      heading: "Deep-Dive: Host-Only Quotas & Anti-Farming Mathematics",
      cards: [
        {
          imageKey: "ranked-duel.deep.0",
          iconKey: "coin",
          kicker: "Zero Pay-to-Win",
          tag: "Joining 100% Free",
          title: "Why Only Lobby Hosting Uses Quotas or Arithmo Wallet Packs",
          detail: "Any player on the Free tier can accept and play unlimited Ranked Duels hosted by others, ensuring competitive rating climbing never sits behind a paywall.",
          bullets: [
            "Pre-Paid Launch Offer grants 50 Free hosts/month initially",
            "Duelist 5-Pack ($0.99) extends solo duel hosting cleanly",
            "24-Hour Room Pass ($1.99) unlocks temporary 10P lobbies"
          ],
          diagram: "payg-pass",
          accent: "green"
        },
        {
          imageKey: "ranked-duel.deep.1",
          iconKey: "shield",
          kicker: "Anti-Farming Shield",
          tag: "Problem >= Live ELO",
          title: "Unseen-Pool Intersection & Hard Difficulty Floor",
          detail: "Hosts cannot farm rating against easy archived questions: custom problem ELO must meet or exceed the host's live rating, and seen problems are stripped out.",
          bullets: [
            "Excludes problems touched in Portal #13 Virtual Practice",
            "Protects 1v1 and 10P multiplayer pool lobbies alike",
            "Settled strictly on General ELO with 0 negative deductions"
          ],
          diagram: "pipeline-steps",
          accent: "cyan"
        }
      ]
    });
  }

  function renderRankedDuelFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "ranked-duel-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Ranked Duel Matchmaking, PAYG & Tie-Break Edge-Cases",
      items: [
        {
          tag: "Stealth Mirror",
          question: "How does the 60-second 1v1 Stealth Mirror fallback affect my ELO gain?",
          answer: "The Stealth Mirror matches your live Arena ELO precisely and settles under standard expectation math so long wait times never block a legitimate ranked test."
        },
        {
          tag: "Pool Exhaustion",
          question: "What happens if two veterans have practiced almost every problem in a narrow bracket?",
          answer: "The Unseen Pool Filter dynamically pulls from the 42-Engine AI problem stream and verified unseen vaults matching your rating floor so the duel never serves a repeat question."
        },
        {
          tag: "PAYG Timing",
          question: "When does the 24-Hour 10-Player Room Pass ($1.99) countdown begin?",
          answer: "Its 24-hour clock starts at the moment of activation/first room launch, allowing unlimited 10-player lobbies during that entire 24-hour window."
        },
        {
          tag: "Day 1 V1.0",
          question: "Is Ranked Arena Duel live from Dec 16, 2026 during the Pure General Phase?",
          answer: "Yes. Ranked Arena Duels (2–10p, 1–120m) launch on Day 1 (Dec 16, 2026, V1.0–V1.3) alongside Mixed Olympiad (#05) General Mode, 15m URL Direct Rival, 12 Shadow Bots, and Public Standings (#07), expanding across #01–#04 domain pools from Mid-January 2027."
        }
      ]
    });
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
      renderConfiguratorSection(spec) +
      renderRankedDuelTimelineSection() +
      renderRankedDuelDeepDiveSection() +
      renderRankedDuelFaqSection();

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
