/**
 * Arithmo-Edge: 08. Inter-Academy Clashes — Portal #09 Team Lockout & 20th Academy ELO
 * Dynamic specification renderer & Interactive 20th Academy ELO & Division Router Calculator
 */
(function (global, doc) {
  "use strict";

  var calcState = {
    top50AvgAllRounder: 1750,
    groupClashElo: 1450,
    top1Elo: 2150,
    top2Elo: 1980,
    top3Elo: 1840,
    memberAcademyElo: 960,
    isMembershipActive: true,
    b2bTier: "general",
    customHostSetting: false
  };

  function computeAcademyMetrics() {
    var top3Sum = calcState.top1Elo + calcState.top2Elo + calcState.top3Elo;
    var groupAcademyElo = calcState.top50AvgAllRounder + calcState.groupClashElo + top3Sum;

    var division = null;
    var nextCapNote = "";
    if (groupAcademyElo <= 5499) {
      division = {
        id: "rising-guild",
        name: "Segment 1 — Rising Guild",
        capLabel: "Max Cap 5,499 Academy ELO",
        problems: 12,
        durationMinutes: 45,
        accent: "ae-accent-cyan"
      };
      nextCapNote = (5500 - groupAcademyElo) + " Academy ELO below Premier League threshold";
    } else if (groupAcademyElo <= 8999) {
      division = {
        id: "premier-league",
        name: "Segment 2 — Premier League",
        capLabel: "Max Cap 8,999 Academy ELO",
        problems: 15,
        durationMinutes: 60,
        accent: "ae-accent-violet"
      };
      nextCapNote = (9000 - groupAcademyElo) + " Academy ELO below Sovereign Citadel threshold";
    } else {
      division = {
        id: "sovereign-citadel",
        name: "Segment 3 — Sovereign Citadel",
        capLabel: "Unlimited Academy ELO",
        problems: 18,
        durationMinutes: 90,
        accent: "ae-accent-amber"
      };
      nextCapNote = "Unrestricted top division (Unlimited Academy ELO)";
    }

    var overallSpillover = calcState.isMembershipActive
      ? Math.round(calcState.memberAcademyElo * 0.075 * 100) / 100
      : 0;

    var ticketLabel = "";
    if (calcState.b2bTier === "supreme" || calcState.b2bTier === "enterprise") {
      ticketLabel = "All Clashes Included Free";
    } else if (calcState.b2bTier === "premium") {
      ticketLabel = "Academy Premium ($49.99/mo): $4.99 / Clash Ticket (or $19.99 5-Clash Bundle)";
    } else {
      ticketLabel = "Academy General ($29.99/mo): $4.99 / Clash Ticket (or $19.99 5-Clash Bundle)";
    }

    var hostSettingLabel = calcState.customHostSetting
      ? "Custom Host Setting ($2.00 Fee · Primarily Saturdays · Strict Setter COI Lock)"
      : "HQ Official Problem Set (Authored & Audited by Arithmo-Edge HQ)";

    return {
      top3Sum: top3Sum,
      groupAcademyElo: groupAcademyElo,
      division: division,
      nextCapNote: nextCapNote,
      overallSpillover: overallSpillover,
      ticketLabel: ticketLabel,
      hostSettingLabel: hostSettingLabel
    };
  }

  function renderHeroSection() {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Contest Specification 08 · Portal #09 (Arithmo Academy Arena)</div>' +
      '<h1 class="ae-h1">08. Inter-Academy Clashes — Portal #09 Team Lockout &amp; 20th Academy ELO</h1>' +
      '<p class="ae-lead">' +
      "Official institutional battles between schools, colleges, university guilds, and Olympiad academies inside Portal #09 " +
      "after passing Pop-Up KYB Verification. Dual-handle routing (@username personal vs @username-academyname institutional) " +
      "ensures academy drills never pollute personal arena ELOs." +
      "</p>" +
      '<div class="ae-meta-line">' +
      "<span>Dual-Handle Isolation</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>Fastest First-Solve Lockout</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>3 Upper-Capped Divisions</span>" +
      '<span class="ae-meta-sep" aria-hidden="true">·</span>' +
      "<span>20th Academy ELO</span>" +
      "</div>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#academy-elo-router">Launch 20th ELO &amp; Division Calculator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#academy-divisions">Inspect 3 Division Caps</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "academy-clashes.hero",
        svgType: "citadel",
        accent: "violet",
        ariaLabel: "Portal #09 Arithmo Academy Arena Telemetry",
        alt: "Institutional obsidian citadel architectural visualization",
        liveLabel: "PORTAL #09 · KYB VERIFIED",
        tag: "20TH ACADEMY ELO",
        stats: [
          { label: "Divisions", value: "3 Upper-Capped", accent: "violet" },
          { label: "TRK-16 Bonus", value: "0.075× Active Only", accent: "amber" },
          { label: "Host Fee", value: "$2.00 Custom", accent: "green" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Inter-Academy Key Figures">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">Portal #09</span>' +
      '<span class="ae-kpi-label">Arithmo Academy Arena</span>' +
      '<span class="ae-kpi-sub">Pop-Up KYB &amp; Dual-Handle Isolation</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">3</span>' +
      '<span class="ae-kpi-label">Upper-Capped Divisions</span>' +
      '<span class="ae-kpi-sub">5,499 / 8,999 / Unlimited (No Floor)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">0.075×</span>' +
      '<span class="ae-kpi-label">Active Member Weight</span>' +
      '<span class="ae-kpi-sub">TRK-16 only (freezes immediately on leave)</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">$4.99 / Free</span>' +
      '<span class="ae-kpi-label">B2B Clash Access</span>' +
      '<span class="ae-kpi-sub">$19.99 5-Pack or Supreme/Enterprise Free</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Institutional Architecture",
        title: "Portal #09 · Academy Clash Specs",
        ariaLabel: "Portal #09 Institutional Summary",
        badge: "SPEC 08",
        rows: [
          { label: "Verification Gate", value: "Pop-Up KYB Verification", accent: "cyan" },
          { label: "Dual-Handle Routing", value: "@username / @username-academyname" },
          { label: "Lockout Engine", value: "Fastest 1st-Attempt Claims & Locks", accent: "violet" },
          { label: "Member ELO Bonus", value: "0.075× TRK-16 (Active Only; Freezes on Leave)", accent: "amber" },
          { label: "Custom Host Setting", value: "$2.00 Fee (Saturdays · COI Lock)" },
          { label: "Internal Contest Archive", value: "Auto-Feed -> Portal #13 Database" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderIdentityAndFormatsSection(spec) {
    var items = spec.portalAndIdentity.concat(
      spec.clashFormats.map(function (f) {
        return { label: f.name + " (" + f.cadence + ")", detail: f.rule };
      })
    );

    var acIcons = ["shield", "lock", "duel", "velocity"];
    var cardsHtml = items
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: acIcons[idx % acIcons.length],
            kicker: "Portal #09 Protocol",
            title: item.label,
            accent: "violet"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(item.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="academy-formats">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Portal #09 Identity &amp; Lockout Formats</div>' +
      '<h2 class="ae-h2">Dual-Handle Isolation &amp; the 2 Inter-Academy Clash Formats</h2>' +
      '<p class="ae-prose">Institutional squads battle inside Portal #09 under strict handle separation, competing via admin-initiated Direct Duels or multi-academy Fastest First-Solve Lockout clashes.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cardsHtml +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderDivisionsSection(spec) {
    var divDiagrams = ["tier-pyramid", "elo-bars", "radar-matrix"];
    var divCards = spec.divisions
      .map(function (d, idx) {
        var accent = idx === 0 ? "cyan" : idx === 1 ? "violet" : "amber";
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "academy-clashes.div." + idx,
            iconKey: "academy",
            badge: d.capLabel,
            tag: d.problems + "P · " + d.durationMinutes + "m",
            alt: d.name + " banner",
            compact: true
          }) +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(d.name) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(d.detail) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(divDiagrams[idx % divDiagrams.length], accent) +
          "</article>"
        );
      })
      .join("");

    var rowsHtml = spec.divisions
      .map(function (d) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(d.name) +
          "</td>" +
          '<td class="mono ae-accent-amber">' +
          global.AE_RENDER.esc(d.capLabel) +
          "</td>" +
          '<td class="mono">None (Upper-Capped Only)</td>' +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(d.problems + " Problems") +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(d.durationMinutes + " Minutes") +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="academy-divisions">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Tiered Institutional Brackets</div>' +
      '<h2 class="ae-h2">3 Upper-Capped Academy Divisions (No Lower Floor)</h2>' +
      '<p class="ae-prose">Every squad places into Rising Guild, Premier League, or Sovereign Citadel solely by its Group Academy ELO ceiling—there is no minimum lower rating floor.</p>' +
      "</div>" +
      '<div class="ae-bento-3" style="margin-bottom: 24px;">' +
      divCards +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Division Segment</th>' +
      '<th scope="col">Upper Rating Cap</th>' +
      '<th scope="col">Lower Floor</th>' +
      '<th scope="col">Problem Count</th>' +
      '<th scope="col">Clash Duration</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      rowsHtml +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderEloAndGovernanceSection(spec) {
    var eloSystemDiagrams = ["network-nodes", "radial-gauge"];
    var eloCards = spec.eloSystem
      .map(function (e, idx) {
        var accent = idx === 0 ? "ae-accent-cyan" : "ae-accent-amber";
        var col = idx === 0 ? "cyan" : "amber";
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: idx === 0 ? "academy" : "elo",
            kicker: idx === 0 ? "Institutional Layer" : "Individual Spillover Layer",
            title: e.label,
            accent: col
          }) +
          '<div class="mono ' +
          accent +
          '" style="font-size: 0.85rem; padding: 12px; border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); background: rgba(255,255,255,0.02);">' +
          global.AE_RENDER.esc(e.formula) +
          "</div>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(e.detail) +
          "</p>" +
          global.AE_RENDER.renderCardMiniDiagram(eloSystemDiagrams[idx % eloSystemDiagrams.length], col) +
          "</article>"
        );
      })
      .join("");

    var settingIcons = ["forge", "trophy", "lock", "clock"];
    var settingCards = spec.settingAndTickets
      .map(function (s, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: settingIcons[idx % settingIcons.length],
            kicker: "Authoring & Entry",
            title: s.label,
            accent: "cyan"
          }) +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(s.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var internalCards = spec.internalContestsAndArchive
      .map(function (c, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardSideHeader({
            iconKey: idx === 0 ? "academy" : "archive",
            kicker: idx === 0 ? "Internal Assessment" : "Portal #13 Database",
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
      '<section class="ae-section" id="academy-elo-system">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">The 20th ELO System · Dual-Layer Rating</div>' +
      '<h2 class="ae-h2">Dual-Layer Academy ELO (Group + Member · Non-Monotonic)</h2>' +
      '<p class="ae-prose">Institutional strength combines squad consistency, top-3 star power, and clash performance, while individual Member Academy ELO contributes 0.075&times; into TRK-16 Overall All-Rounder ELO ONLY while membership is active (zero TRK-18 spillover).</p>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 44px;">' +
      eloCards +
      "</div>" +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Authoring Modes &amp; B2B Tickets</div>' +
      '<h2 class="ae-h2">Problem Setting Modes &amp; B2B Institutional Entry</h2>' +
      "</div>" +
      '<div class="ae-grid-2x2" style="margin-bottom: 44px;">' +
      settingCards +
      "</div>" +
      '<div class="ae-section-header" id="academy-internal-archive">' +
      '<div class="ae-kicker">Free Internal Assessments &amp; Portal #13</div>' +
      '<h2 class="ae-h2">Internal Academy Contests &amp; Universal Archive (Portal #13) Feed</h2>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      internalCards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderRouterCalculatorSection() {
    var m = computeAcademyMetrics();
    var tiers = [
      { id: "general", label: "General ($29.99/mo)" },
      { id: "premium", label: "Premium ($49.99/mo)" },
      { id: "supreme", label: "Supreme ($79.99/mo)" },
      { id: "enterprise", label: "Enterprise" }
    ];

    var tierOptions = tiers.map(function (t) {
      return { value: t.id, label: t.label };
    });
    var tierSelectHtml = global.AE_RENDER.renderSelect(
      "ae-ac-tier-select",
      "",
      tierOptions,
      calcState.b2bTier,
      "Academy Subscription Mode"
    );

    return (
      '<section class="ae-section" id="academy-elo-router">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">20th Academy ELO &amp; Division Router Calculator</h2>' +
      '<p class="ae-prose">Configure your squad’s Top 50% Roster Avg All-Rounder ELO, Academy Group Clash ELO, Top 3 Members’ All-Rounder ELOs, and individual Member Academy ELO to compute exact division placement and active-only 0.075&times; TRK-16 bonus.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">1. Avg(Top 50% Roster All-Rounder ELO): <span class="mono ae-accent-cyan" id="ae-ac-t50-val">' +
      calcState.top50AvgAllRounder +
      "</span></div>" +
      '<input type="range" id="ae-ac-t50" min="800" max="3200" step="25" value="' +
      calcState.top50AvgAllRounder +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Average Top 50% Roster All-Rounder ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">2. Academy Group Clash ELO: <span class="mono ae-accent-violet" id="ae-ac-clash-val">' +
      calcState.groupClashElo +
      "</span></div>" +
      '<input type="range" id="ae-ac-clash" min="0" max="3500" step="25" value="' +
      calcState.groupClashElo +
      '" style="width: 100%; accent-color: var(--accent-violet);" aria-label="Academy Group Clash ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Top 3 Members’ All-Rounder ELOs (Sum: <span class="mono ae-accent-amber" id="ae-ac-top3-sum">' +
      m.top3Sum +
      "</span>)</div>" +
      '<div style="display: grid; grid-template-columns: 1fr; gap: 10px;">' +
      '<div><div class="ae-spec-key">Member #1: <span id="ae-ac-m1-val">' +
      calcState.top1Elo +
      '</span></div><input type="range" id="ae-ac-m1" min="800" max="3400" step="25" value="' +
      calcState.top1Elo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Top Member 1 All-Rounder ELO" /></div>' +
      '<div><div class="ae-spec-key">Member #2: <span id="ae-ac-m2-val">' +
      calcState.top2Elo +
      '</span></div><input type="range" id="ae-ac-m2" min="800" max="3400" step="25" value="' +
      calcState.top2Elo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Top Member 2 All-Rounder ELO" /></div>' +
      '<div><div class="ae-spec-key">Member #3: <span id="ae-ac-m3-val">' +
      calcState.top3Elo +
      '</span></div><input type="range" id="ae-ac-m3" min="800" max="3400" step="25" value="' +
      calcState.top3Elo +
      '" style="width: 100%; accent-color: var(--accent-amber);" aria-label="Top Member 3 All-Rounder ELO" /></div>' +
      "</div>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">4. Member Academy ELO (0.075&times; Active Only): <span class="mono ae-accent-cyan" id="ae-ac-mem-val">' +
      calcState.memberAcademyElo +
      "</span></div>" +
      '<input type="range" id="ae-ac-mem" min="0" max="2400" step="20" value="' +
      calcState.memberAcademyElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Individual Member Academy ELO" />' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
      (calcState.isMembershipActive ? " is-active" : "") +
      '" id="ae-ac-active-btn" style="margin-top: 8px; width: 100%;">' +
      (calcState.isMembershipActive ? "Membership Active (+0.075× to TRK-16)" : "Left / Removed (TRK-16 Bonus Frozen)") +
      "</button>" +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-ac-tier-select">5. Academy Subscription &amp; Problem Setting Mode</label>' +
      tierSelectHtml +
      '<div class="ae-sim-btn-grid" style="margin-top: 8px;">' +
      '<button type="button" class="ae-choice-btn ae-sim-btn--green' +
      (calcState.customHostSetting ? " is-active" : "") +
      '" id="ae-ac-host-btn">Custom Host Setting ($2.00 · Saturdays)</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-ac-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc(m.division.capLabel) +
      "</div>" +
      '<h3 class="ae-h2 ' +
      m.division.accent +
      '" style="font-size: 1.38rem;">' +
      global.AE_RENDER.esc(m.division.name) +
      "</h3>" +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.5rem; font-weight: 700;" data-count-key="ac-group-elo" data-count-to="' +
      m.groupAcademyElo +
      '" data-count-suffix=" ELO">' +
      m.groupAcademyElo +
      " ELO</div>" +
      "</div>" +
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge("20th Academy ELO · Dual-Handle Isolated", "rated") +
      global.AE_RENDER.statusBadge(
        calcState.b2bTier === "supreme" || calcState.b2bTier === "enterprise"
          ? "Eligible · Free B2B Clashes"
          : "$4.99 Ticket / $19.99 5-Pack",
        "eligible"
      ) +
      global.AE_RENDER.statusBadge(
        calcState.customHostSetting ? "Custom Host ($2.00) · COI Locked" : "HQ Official Problem Set",
        calcState.customHostSetting ? "locked" : "unrated"
      ) +
      "</div>" +
      '<p class="ae-prose" style="margin-top: 12px; font-size: 0.9rem;">' +
      "Formula: " +
      calcState.top50AvgAllRounder +
      " (Top 50% Avg) + " +
      calcState.groupClashElo +
      " (Group Clash) + " +
      m.top3Sum +
      " (Top 3 Sum) = " +
      m.groupAcademyElo +
      " Group Academy ELO." +
      "</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Qualified Division Format</span><span class="ae-blueprint-val ' +
      m.division.accent +
      '">' +
      global.AE_RENDER.esc(m.division.problems + " Problems · " + m.division.durationMinutes + " Minutes (No Lower Floor)") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Division Headroom</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(m.nextCapNote) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">0.075× TRK-16 All-Rounder Bonus</span><span class="ae-blueprint-val ae-accent-cyan"><span data-count-key="ac-overall-spill" data-count-to="' +
      m.overallSpillover +
      '" data-count-decimals="2" data-count-prefix="+" data-count-suffix=" pts">+' +
      m.overallSpillover +
      " pts</span> (" +
      (calcState.isMembershipActive
        ? "Active · from " + calcState.memberAcademyElo + " Member ELO"
        : "Frozen immediately upon leaving/removal") +
      ")</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">TRK-18 Contribution ELO</span><span class="ae-blueprint-val ae-accent-violet">None (Zero Academy spillover into TRK-18)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">B2B Entry Ticket Cost</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(m.ticketLabel) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Problem Source</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(m.hostSettingLabel) +
      "</span></li>" +
      "</ul>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function updateRouterInPlace() {
    var section = doc.getElementById("academy-elo-router");
    if (!section) return;

    var m = computeAcademyMetrics();
    var temp = doc.createElement("div");
    temp.innerHTML = renderRouterCalculatorSection();

    var nextRes = temp.querySelector("#ae-ac-results");
    var curRes = section.querySelector("#ae-ac-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      global.AE_RENDER.animateNumbers(curRes);
    }

    var map = [
      ["ae-ac-t50-val", String(calcState.top50AvgAllRounder)],
      ["ae-ac-clash-val", String(calcState.groupClashElo)],
      ["ae-ac-top3-sum", String(m.top3Sum)],
      ["ae-ac-m1-val", String(calcState.top1Elo)],
      ["ae-ac-m2-val", String(calcState.top2Elo)],
      ["ae-ac-m3-val", String(calcState.top3Elo)],
      ["ae-ac-mem-val", String(calcState.memberAcademyElo)]
    ];
    for (var i = 0; i < map.length; i++) {
      var el = doc.getElementById(map[i][0]);
      if (el) el.textContent = map[i][1];
    }

    var tierSel = doc.getElementById("ae-ac-tier-select");
    if (tierSel) tierSel.value = calcState.b2bTier;

    var activeBtn = doc.getElementById("ae-ac-active-btn");
    if (activeBtn) {
      activeBtn.classList.toggle("is-active", calcState.isMembershipActive);
      activeBtn.textContent = calcState.isMembershipActive
        ? "Membership Active (+0.075× to TRK-16)"
        : "Left / Removed (TRK-16 Bonus Frozen)";
    }

    var hostBtn = doc.getElementById("ae-ac-host-btn");
    if (hostBtn) hostBtn.classList.toggle("is-active", calcState.customHostSetting);
  }

  function bindEvents() {
    var sliders = [
      ["ae-ac-t50", "top50AvgAllRounder"],
      ["ae-ac-clash", "groupClashElo"],
      ["ae-ac-m1", "top1Elo"],
      ["ae-ac-m2", "top2Elo"],
      ["ae-ac-m3", "top3Elo"],
      ["ae-ac-mem", "memberAcademyElo"]
    ];

    for (var i = 0; i < sliders.length; i++) {
      (function (id, key) {
        var el = doc.getElementById(id);
        if (el) {
          el.addEventListener("input", function () {
            calcState[key] = parseInt(this.value, 10) || 0;
            updateRouterInPlace();
          });
        }
      })(sliders[i][0], sliders[i][1]);
    }

    var tierSel = doc.getElementById("ae-ac-tier-select");
    if (tierSel) {
      tierSel.addEventListener("change", function () {
        calcState.b2bTier = this.value || "general";
        updateRouterInPlace();
      });
    }

    var activeBtn = doc.getElementById("ae-ac-active-btn");
    if (activeBtn) {
      activeBtn.addEventListener("click", function () {
        calcState.isMembershipActive = !calcState.isMembershipActive;
        updateRouterInPlace();
      });
    }

    var hostBtn = doc.getElementById("ae-ac-host-btn");
    if (hostBtn) {
      hostBtn.addEventListener("click", function () {
        calcState.customHostSetting = !calcState.customHostSetting;
        updateRouterInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "contest/academy-clashes/" && Boolean(doc.getElementById("contest-academy-clashes-app"));
  }

  function renderAcademyTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "academy-clashes-workflow",
      kicker: "Portal #09 Matchday Protocol",
      heading: "KYB Onboarding to Saturday Clash Lockout & 20th ELO Settlement",
      intro: "Institutional teams follow a verified four-stage pipeline separating institutional identities, upper-capped divisions, and member rating spillover.",
      steps: [
        {
          step: "01",
          phase: "KYB & Dual-Handle",
          badge: "@user-academy",
          title: "Institutional Verification & Handle Isolation",
          detail: "Academies clear KYB verification and bind members to isolated sub-handles (@username-academyname) to keep team play separate from solo profiles.",
          iconKey: "shield",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Division Routing",
          badge: "Upper-Capped",
          title: "Route into Rising, Premier, or Sovereign",
          detail: "Group Academy ELO places squads into Rising Guild (<=5499), Premier League (<=8999), or Sovereign Citadel (Unlimited) with zero lower floor.",
          iconKey: "academy",
          accent: "violet"
        },
        {
          step: "03",
          phase: "Saturday Showdown",
          badge: "Lockout / Duel",
          title: "Direct Duel or Fastest First-Solve Lockout",
          detail: "Squads clash live in 60–90 minute rooms; custom hosts ($2.00) or HQ official problem sets trigger strict COI locks against setter participation.",
          iconKey: "duel",
          accent: "green"
        },
        {
          step: "04",
          phase: "Active Bonus & Internal",
          badge: "0.075× Active",
          title: "Update 20th Academy ELO & Portal #13 Drills",
          detail: "Non-monotonic Member Academy ELO contributes 0.075× into Track 16 Overall All-Rounder ELO ONLY while active (freezes immediately on leaving/removal); weekdays unlock free internal Portal #13 scrims.",
          iconKey: "elo",
          accent: "amber"
        }
      ]
    });
  }

  function renderAcademyDeepDiveSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "academy-clashes-deep-dive",
      kicker: "Squad Strategy & Pricing",
      heading: "Deep-Dive: Fastest First-Solve Lockout & Portal #13 Scrimmages",
      cards: [
        {
          imageKey: "academy-clashes.deep.0",
          iconKey: "academy",
          kicker: "Tactical Lockout",
          tag: "Speed vs Depth",
          title: "Direct Duel Scoring vs Fastest First-Solve Lockout",
          detail: "In Fastest First-Solve Lockout, claiming a problem first freezes its point bounty away from the rival academy—forcing squads to split problem assignments dynamically.",
          bullets: [
            "Early claims starve rival squads of comeback points",
            "Direct Duel compares cumulative team accuracy & speed",
            "3 divisions match team strength via composite caps"
          ],
          diagram: "bracket-mini",
          accent: "cyan"
        },
        {
          imageKey: "academy-clashes.deep.1",
          iconKey: "coin",
          kicker: "B2B & Internal Drills",
          tag: "$4.99 / Free Internal",
          title: "Saturday B2B Clash Tickets & Weekday Portal #13 Training",
          detail: "Verified Academies receive unlimited free internal Portal #13 scrimmages for roster selection, while Saturday B2B Clashes run via $4.99 tickets, $19.99 5-Packs, or Supreme/Enterprise tiers.",
          bullets: [
            "Custom problem setting ($2.00) unlocks bespoke Saturday sets",
            "Dual-handles prevent any accidental main-account leaks",
            "0.075× TRK-16 bonus applies ONLY while membership is active"
          ],
          diagram: "payg-pass",
          accent: "green"
        }
      ]
    });
  }

  function renderAcademyFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "academy-clashes-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Inter-Academy Clashes, Divisions & Dual-Handle Edge-Cases",
      items: [
        {
          tag: "No Lower Floor",
          question: "Can a newly formed Rising Guild academy choose to challenge higher divisions?",
          answer: "Yes. Divisions enforce upper caps only (<=5499 Rising Guild, <=8999 Premier League, Unlimited Sovereign Citadel) with zero lower floor, allowing ambitious lower-rated squads to compete upward."
        },
        {
          tag: "Active-Only Freeze",
          question: "What happens to my Member Academy ELO bonus if I leave or am removed from an academy?",
          answer: "Member Academy ELO (TRK-20) contributes its 0.075× bonus to TRK-16 Overall All-Rounder ELO ONLY while academy membership is active, and freezes immediately upon leaving or removal."
        },
        {
          tag: "Internal Free",
          question: "Do internal intra-academy scrimmages hosted inside Portal #13 require B2B tickets?",
          answer: "No. Intra-academy internal tryouts and drills inside Portal #13 are free for KYB-verified academies and do not consume $4.99 B2B clash tickets."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("contest-academy-clashes-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.academyClashesSpec;
    root.innerHTML =
      renderHeroSection() +
      renderIdentityAndFormatsSection(spec) +
      renderDivisionsSection(spec) +
      renderEloAndGovernanceSection(spec) +
      renderRouterCalculatorSection() +
      renderAcademyTimelineSection() +
      renderAcademyDeepDiveSection() +
      renderAcademyFaqSection();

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
