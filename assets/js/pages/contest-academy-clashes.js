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

    var overallSpillover = Math.round(calcState.memberAcademyElo * 0.5 * 10) / 10;
    var contributionSpillover = Math.round(calcState.memberAcademyElo * 0.1 * 10) / 10;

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
      contributionSpillover: contributionSpillover,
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
      '<aside class="ae-panel ae-hero-blueprint" aria-label="Portal #09 Institutional Summary">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 8px;">Institutional Architecture</div>' +
      '<h2 class="ae-h3">Portal #09 · Academy Clash Specs</h2>' +
      "</div>" +
      '<ul class="ae-blueprint-list">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Verification Gate</span><span class="ae-blueprint-val ae-accent-cyan">Pop-Up KYB Verification</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Dual-Handle Routing</span><span class="ae-blueprint-val">@username / @username-academyname</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Lockout Engine</span><span class="ae-blueprint-val ae-accent-violet">Fastest 1st-Attempt Claims &amp; Locks</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Member ELO Spillover</span><span class="ae-blueprint-val ae-accent-amber">50% All-Rounder · 10% Contribution</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Custom Host Setting</span><span class="ae-blueprint-val">$2.00 Fee (Saturdays · COI Lock)</span></li>' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Internal Contest Archive</span><span class="ae-blueprint-val">Auto-Feed &rarr; Portal #13 Database</span></li>' +
      "</ul>" +
      "</aside>" +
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
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">50% / 10%</span>' +
      '<span class="ae-kpi-label">20th ELO Spillover</span>' +
      '<span class="ae-kpi-sub">All-Rounder ELO / Contribution ELO</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">$4.99 / Free</span>' +
      '<span class="ae-kpi-label">B2B Clash Access</span>' +
      '<span class="ae-kpi-sub">$19.99 5-Pack or Supreme/Enterprise Free</span>' +
      "</div>" +
      "</div>" +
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

    var cardsHtml = items
      .map(function (item) {
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(item.label) +
          "</h3>" +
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
    var divCards = spec.divisions
      .map(function (d, idx) {
        var accent = idx === 0 ? "ae-accent-cyan" : idx === 1 ? "ae-accent-violet" : "ae-accent-amber";
        return (
          '<article class="ae-elo-card">' +
          '<span class="mono ' +
          accent +
          '" style="font-size: 0.84rem;">' +
          global.AE_RENDER.esc(d.capLabel) +
          "</span>" +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(d.name) +
          "</h3>" +
          '<div class="mono" style="font-size: 0.84rem; color: var(--text-primary);">' +
          global.AE_RENDER.esc(d.problems + " Problems · " + d.durationMinutes + " Minutes") +
          "</div>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(d.detail) +
          "</p>" +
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
    var eloCards = spec.eloSystem
      .map(function (e, idx) {
        var accent = idx === 0 ? "ae-accent-cyan" : "ae-accent-amber";
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(e.label) +
          "</h3>" +
          '<div class="mono ' +
          accent +
          '" style="font-size: 0.85rem; padding: 12px; border: 1px solid var(--border-hairline); border-radius: var(--radius-sm); background: rgba(255,255,255,0.02);">' +
          global.AE_RENDER.esc(e.formula) +
          "</div>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(e.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var settingCards = spec.settingAndTickets
      .map(function (s) {
        return (
          '<article class="ae-elo-card">' +
          '<h3 class="ae-h3">' +
          global.AE_RENDER.esc(s.label) +
          "</h3>" +
          '<p class="ae-prose" style="font-size: 0.88rem;">' +
          global.AE_RENDER.esc(s.detail) +
          "</p>" +
          "</article>"
        );
      })
      .join("");

    var internalCards = spec.internalContestsAndArchive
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

    return (
      '<section class="ae-section" id="academy-elo-system">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">The 20th ELO System · Dual-Layer Rating</div>' +
      '<h2 class="ae-h2">Dual-Layer Academy ELO (Group + Member)</h2>' +
      '<p class="ae-prose">Institutional strength combines squad consistency, top-3 star power, and clash performance, while individual Member Academy ELO feeds both Overall All-Rounder and Contribution ratings.</p>' +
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
      '<p class="ae-prose">Configure your squad’s Top 50% Roster Avg All-Rounder ELO, Academy Group Clash ELO, Top 3 Members’ All-Rounder ELOs, and individual Member Academy ELO to compute exact division placement and 50% / 10% rating spillover.</p>' +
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
      '<div class="ae-bento-3">' +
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
      '<div class="ae-filter-label">4. Individual Member Academy ELO (50% / 10% Spillover): <span class="mono ae-accent-cyan" id="ae-ac-mem-val">' +
      calcState.memberAcademyElo +
      "</span></div>" +
      '<input type="range" id="ae-ac-mem" min="0" max="2400" step="20" value="' +
      calcState.memberAcademyElo +
      '" style="width: 100%; accent-color: var(--accent-cyan);" aria-label="Individual Member Academy ELO" />' +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-ac-tier-select">5. Academy Subscription &amp; Problem Setting Mode</label>' +
      tierSelectHtml +
      '<div class="ae-filter-options" style="margin-top: 6px;">' +
      '<button type="button" class="ae-choice-btn' +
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
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">50% Overall All-Rounder Spillover</span><span class="ae-blueprint-val ae-accent-cyan"><span data-count-key="ac-overall-spill" data-count-to="' +
      m.overallSpillover +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      m.overallSpillover +
      " pts</span> (from " +
      calcState.memberAcademyElo +
      " Member ELO)</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">10% Contribution ELO Spillover</span><span class="ae-blueprint-val ae-accent-violet" data-count-key="ac-contrib-spill" data-count-to="' +
      m.contributionSpillover +
      '" data-count-decimals="1" data-count-prefix="+" data-count-suffix=" pts">+' +
      m.contributionSpillover +
      " pts</span></li>" +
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
      renderRouterCalculatorSection();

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
