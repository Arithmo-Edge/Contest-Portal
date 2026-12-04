/**
 * Arithmo-Edge: Virtual Practice — Archive Replay & Unrated Simulation
 */
(function (global, doc) {
  "use strict";

  var simState = {
    modeId: "general",
    arenaCode: "#01",
    timerMode: "authentic",
    shadowOverlay: true,
    paygArchivePass: false
  };

  function evaluateReplay(spec) {
    var mode =
      spec.modes.filter(function (m) {
        return m.id === simState.modeId;
      })[0] || spec.modes[0];

    var timerLabel =
      simState.timerMode === "authentic"
        ? mode.clockRule
        : "Self-Paced Study · Pause & Editorial Unlock Enabled";

    var eloImpact = "0 ELO Delta (Mandatory Unrated)";
    var poolNote =
      "Marked Seen in Portal #13 — Excluded from Ranked Duel & URL Rival unseen-pool matchmaking";

    return {
      mode: mode,
      timerLabel: timerLabel,
      eloImpact: eloImpact,
      poolNote: poolNote
    };
  }

  function renderHeroSection(spec) {
    return (
      '<section class="ae-section ae-section--first">' +
      '<div class="ae-container">' +
      '<div class="ae-hero-grid">' +
      '<div class="ae-hero-copy">' +
      '<div class="ae-kicker">Rulebook Subsystem · Portal #13 Archive</div>' +
      '<h1 class="ae-h1">Virtual Practice &amp; Archive Replay</h1>' +
      '<p class="ae-lead">' +
      global.AE_RENDER.esc(spec.subtitle) +
      "</p>" +
      '<div class="ae-hero-actions">' +
      '<a class="ae-btn ae-btn--primary" href="#virtual-practice-simulator">Open Replay Simulator</a>' +
      '<a class="ae-btn ae-btn--secondary" href="#virtual-practice-modes">View Archive Replay Modes</a>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroVisual({
        imageKey: "virtual-practice.hero",
        svgType: "matrix",
        accent: "cyan",
        ariaLabel: "Virtual Practice Portal #13 Archive Preview",
        alt: "Past contest archive replay matrix visual",
        liveLabel: "PORTAL #13 · UNRATED",
        tag: "SEEN-FLAG SYNC",
        stats: [
          { label: "ELO Impact", value: "0 Delta Locked", accent: "cyan" },
          { label: "Arenas", value: "All #01–#05", accent: "green" },
          { label: "Overlay", value: "Shadow Bot Sync", accent: "violet" }
        ]
      }) +
      "</div>" +
      '<div class="ae-kpi-strip" aria-label="Virtual Practice Highlights">' +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-cyan">0 Delta</span>' +
      '<span class="ae-kpi-label">Mandatory Unrated</span>' +
      '<span class="ae-kpi-sub">All 20 ELO tracks isolated</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-violet">#01–#05</span>' +
      '<span class="ae-kpi-label">All 5 Core Arenas</span>' +
      '<span class="ae-kpi-sub">Domain Rounds &amp; Mixed Olympiads</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums">Portal #13</span>' +
      '<span class="ae-kpi-label">Arithmo Database</span>' +
      '<span class="ae-kpi-sub">Adapted &amp; archived contest sets</span>' +
      "</div>" +
      '<div class="ae-kpi-cell">' +
      '<span class="ae-kpi-num tabular-nums ae-accent-amber">PAYG</span>' +
      '<span class="ae-kpi-label">Arithmo Wallet</span>' +
      '<span class="ae-kpi-sub">Pairs with Shadow Bot training</span>' +
      "</div>" +
      "</div>" +
      global.AE_RENDER.renderHeroSpecPanel({
        kicker: "Archive Replay Specifications",
        title: "Unrated Simulation &amp; Unseen Sync",
        ariaLabel: "Virtual Practice Architecture",
        badge: "PORTAL #13",
        rows: [
          { label: "Rating Status", value: "100% Mandatory Unrated", accent: "cyan" },
          { label: "Core Archives", value: "General · Expert · Sunday Mega" },
          { label: "Duel Unseen Filter", value: "Portal #13 Seen-Flag Sync", accent: "violet" },
          { label: "Bot Pacing Sync", value: "Shadow Bot Gauntlet Overlay" },
          { label: "Access Model", value: "Platform Tiers &amp; PAYG Passes", accent: "amber" }
        ]
      }) +
      "</div>" +
      "</section>"
    );
  }

  function renderPillarsSection(spec) {
    var vpIcons = ["lock", "clock", "archive", "bot"];
    var cards = spec.pillars
      .map(function (item, idx) {
        return (
          '<article class="ae-elo-card">' +
          global.AE_RENDER.renderCardBanner({
            imageKey: "virtual-practice.card." + idx,
            iconKey: vpIcons[idx % vpIcons.length],
            badge: "Archive Pillar 0" + (idx + 1),
            alt: item.label,
            compact: true
          }) +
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
      '<section class="ae-section" id="virtual-practice-rules">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Core Architecture</div>' +
      '<h2 class="ae-h2">Archive Isolation, Timer Parity &amp; Unseen Pool Rules</h2>' +
      '<p class="ae-prose">Every Virtual Practice session respects live competitive integrity across Ranked Arena Duels and Portal #13 archives.</p>' +
      "</div>" +
      '<div class="ae-grid-2x2">' +
      cards +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderModesSection(spec) {
    var rows = spec.modes
      .map(function (m) {
        return (
          "<tr>" +
          '<td class="ae-day-label">' +
          global.AE_RENDER.esc(m.name) +
          "</td>" +
          '<td class="mono">' +
          global.AE_RENDER.esc(m.cadence) +
          "</td>" +
          '<td class="mono ae-accent-cyan">' +
          global.AE_RENDER.esc(m.clockRule) +
          "</td>" +
          '<td class="mono ae-accent-amber">' +
          global.AE_RENDER.esc(m.ratingEffect) +
          "</td>" +
          "<td>" +
          global.AE_RENDER.esc(m.detail) +
          "</td>" +
          "</tr>"
        );
      })
      .join("");

    return (
      '<section class="ae-section" id="virtual-practice-modes">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Archive Replay Formats</div>' +
      '<h2 class="ae-h2">Past Contest Replay Modes &amp; Portal #13 Integration</h2>' +
      '<p class="ae-prose">Replay scheduled General, Expert, and Sunday Mega sets with faithful clock increments and post-round rubric review.</p>' +
      "</div>" +
      '<div class="ae-table-block">' +
      '<div class="table-swipe-hint" aria-hidden="true">&larr; Swipe table &rarr;</div>' +
      '<div class="table-scroll-wrapper">' +
      '<table class="ae-schedule-table">' +
      "<thead>" +
      "<tr>" +
      '<th scope="col">Replay Mode</th>' +
      '<th scope="col">Original Window</th>' +
      '<th scope="col">Timer &amp; Evaluation</th>' +
      '<th scope="col">Rating Status</th>' +
      '<th scope="col">Mechanism Summary</th>' +
      "</tr>" +
      "</thead>" +
      "<tbody>" +
      rows +
      "</tbody>" +
      "</table>" +
      "</div>" +
      "</div>" +
      "</div>" +
      "</section>"
    );
  }

  function renderSimulatorSection(spec, arenas) {
    var res = evaluateReplay(spec);

    var modeOptions = spec.modes.map(function (m) {
      return {
        value: m.id,
        label: m.name.replace(" Archive Replay", "").replace(" Proof Replay", "").replace(" & Portal #13 Archive", "")
      };
    });
    var modeSelectHtml = global.AE_RENDER.renderSelect(
      "ae-vp-mode-select",
      "",
      modeOptions,
      simState.modeId,
      "Archived Contest Format"
    );

    var arenaOptions = arenas.map(function (a) {
      return { value: a.code, label: a.code + " " + a.name };
    });
    var arenaSelectHtml = global.AE_RENDER.renderSelect(
      "ae-vp-arena-select",
      "",
      arenaOptions,
      simState.arenaCode,
      "Core Arena Scope"
    );

    var pillsHtml =
      '<div class="ae-status-row">' +
      global.AE_RENDER.statusBadge("Mandatory Unrated", "unrated") +
      global.AE_RENDER.statusBadge("Portal #13 Logged", "eligible") +
      (simState.paygArchivePass ? global.AE_RENDER.statusBadge("PAYG Archive Pass", "rated") : "") +
      "</div>";

    return (
      '<section class="ae-section" id="virtual-practice-simulator">' +
      '<div class="ae-container">' +
      '<div class="ae-section-header">' +
      '<div class="ae-kicker">Interactive Rulebook Sandbox</div>' +
      '<h2 class="ae-h2">Virtual Practice Session Configurator</h2>' +
      '<p class="ae-prose">Configure a past-contest archive session to verify timer mechanics, unseen-pool exclusion in Ranked Duels, and Shadow Bot pace pairing.</p>' +
      "</div>" +
      '<div class="ae-finder-grid">' +
      '<div class="ae-panel ae-finder-form ae-finder-form--sticky">' +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-vp-mode-select">1. Archived Contest Format</label>' +
      modeSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<label class="ae-filter-label" for="ae-vp-arena-select">2. Core Arena Scope</label>' +
      arenaSelectHtml +
      "</div>" +
      '<div class="ae-filter-group">' +
      '<div class="ae-filter-label">3. Timer &amp; Training Overlays</div>' +
      '<div class="ae-sim-btn-grid">' +
      '<button type="button" class="ae-choice-btn' +
      (simState.timerMode === "authentic" ? " is-active" : "") +
      '" data-vp-timer="authentic">Authentic Contest Clock</button>' +
      '<button type="button" class="ae-choice-btn' +
      (simState.timerMode === "self-paced" ? " is-active" : "") +
      '" data-vp-timer="self-paced">Self-Paced Study</button>' +
      '<button type="button" class="ae-choice-btn' +
      (simState.shadowOverlay ? " is-active" : "") +
      '" id="ae-vp-shadow-btn">Shadow Bot Pace Overlay</button>' +
      '<button type="button" class="ae-choice-btn' +
      (simState.paygArchivePass ? " is-active" : "") +
      '" id="ae-vp-payg-btn">Arithmo Wallet PAYG Pass</button>' +
      "</div>" +
      "</div>" +
      "</div>" +
      '<div class="ae-panel" aria-live="polite" id="ae-vp-results">' +
      '<div style="display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 12px; padding-bottom: 14px; border-bottom: 1px solid var(--border-hairline);">' +
      "<div>" +
      '<div class="ae-kicker" style="margin-bottom: 4px;">' +
      global.AE_RENDER.esc("Arena " + simState.arenaCode + " · " + res.mode.cadence) +
      "</div>" +
      '<h3 class="ae-h2" style="font-size: 1.35rem;">' +
      global.AE_RENDER.esc(res.mode.name) +
      "</h3>" +
      "</div>" +
      '<div class="mono ae-accent-cyan" style="font-size: 1.25rem; font-weight: 700;" data-count-key="vp-elo-delta" data-count-to="0" data-count-suffix=" ELO Delta">0 ELO Delta</div>' +
      "</div>" +
      pillsHtml +
      '<p class="ae-prose" style="margin-top: 12px; font-size: 0.9rem;">' +
      global.AE_RENDER.esc(res.mode.detail) +
      "</p>" +
      '<ul class="ae-blueprint-list" style="margin-top: 12px;">' +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Clock Discipline</span><span class="ae-blueprint-val ae-accent-cyan">' +
      global.AE_RENDER.esc(res.timerLabel) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Live Rating Isolation</span><span class="ae-blueprint-val ae-accent-amber">' +
      global.AE_RENDER.esc(res.eloImpact) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Ranked Duel Unseen Filter</span><span class="ae-blueprint-val" style="font-size: 0.8rem;">' +
      global.AE_RENDER.esc(res.poolNote) +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Shadow Bot Pace Pairing</span><span class="ae-blueprint-val ae-accent-violet">' +
      (simState.shadowOverlay ? "Active · Calibrated Bot Pacing Reference" : "Disabled (Solo Replay)") +
      "</span></li>" +
      '<li class="ae-blueprint-row"><span class="ae-blueprint-label">Archive Entitlement</span><span class="ae-blueprint-val">' +
      (simState.paygArchivePass ? "Arithmo Wallet PAYG Extended Archive Active" : "Standard Platform Tier Archive Replay") +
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
    var section = doc.getElementById("virtual-practice-simulator");
    if (!data || !section) return;

    var temp = doc.createElement("div");
    temp.innerHTML = renderSimulatorSection(data.virtualPracticeSpec, data.coreArenas);

    var nextRes = temp.querySelector("#ae-vp-results");
    var curRes = section.querySelector("#ae-vp-results");
    if (nextRes && curRes) {
      curRes.innerHTML = nextRes.innerHTML;
      if (global.AE_RENDER && global.AE_RENDER.animateNumbers) {
        global.AE_RENDER.animateNumbers(curRes);
      }
    }

    var modeSel = doc.getElementById("ae-vp-mode-select");
    if (modeSel) modeSel.value = simState.modeId;

    var arenaSel = doc.getElementById("ae-vp-arena-select");
    if (arenaSel) arenaSel.value = simState.arenaCode;

    var timerBtns = section.querySelectorAll("[data-vp-timer]");
    for (var k = 0; k < timerBtns.length; k++) {
      timerBtns[k].classList.toggle("is-active", timerBtns[k].getAttribute("data-vp-timer") === simState.timerMode);
    }

    var shadowBtn = doc.getElementById("ae-vp-shadow-btn");
    if (shadowBtn) shadowBtn.classList.toggle("is-active", simState.shadowOverlay);

    var paygBtn = doc.getElementById("ae-vp-payg-btn");
    if (paygBtn) paygBtn.classList.toggle("is-active", simState.paygArchivePass);
  }

  function bindEvents() {
    var section = doc.getElementById("virtual-practice-simulator");
    if (!section) return;

    var modeSel = doc.getElementById("ae-vp-mode-select");
    if (modeSel) {
      modeSel.addEventListener("change", function () {
        simState.modeId = this.value || "general";
        updateSimulatorInPlace();
      });
    }

    var arenaSel = doc.getElementById("ae-vp-arena-select");
    if (arenaSel) {
      arenaSel.addEventListener("change", function () {
        simState.arenaCode = this.value || "#01";
        updateSimulatorInPlace();
      });
    }

    var timerBtns = section.querySelectorAll("[data-vp-timer]");
    for (var k = 0; k < timerBtns.length; k++) {
      timerBtns[k].addEventListener("click", function () {
        simState.timerMode = this.getAttribute("data-vp-timer") || "authentic";
        updateSimulatorInPlace();
      });
    }

    var shadowBtn = doc.getElementById("ae-vp-shadow-btn");
    if (shadowBtn) {
      shadowBtn.addEventListener("click", function () {
        simState.shadowOverlay = !simState.shadowOverlay;
        updateSimulatorInPlace();
      });
    }

    var paygBtn = doc.getElementById("ae-vp-payg-btn");
    if (paygBtn) {
      paygBtn.addEventListener("click", function () {
        simState.paygArchivePass = !simState.paygArchivePass;
        updateSimulatorInPlace();
      });
    }
  }

  function isExpectedPage() {
    var page = doc.body ? doc.body.getAttribute("data-page") : "";
    return page === "virtual-practice/" && Boolean(doc.getElementById("virtual-practice-app"));
  }

  function renderWorkflowTimelineSection() {
    return global.AE_RENDER.renderTimelineSection({
      id: "virtual-practice-workflow",
      kicker: "Archive Replay Lifecycle",
      heading: "From Portal #13 Archive Selection to Unseen-Pool Logging",
      intro: "Every Virtual Practice session follows a strict four-stage telemetry pipeline so training never contaminates live ELO or Ranked Duel fairness.",
      steps: [
        {
          step: "01",
          phase: "Archive Discovery",
          badge: "Portal #13",
          title: "Select Past Contest & Core Arena",
          detail: "Browse historical General, Expert, Championship, or Academy sets tagged by Arena (#01–#05) and exact segment difficulty.",
          iconKey: "archive",
          accent: "cyan"
        },
        {
          step: "02",
          phase: "Clock & Pace",
          badge: "Shadow Overlay",
          title: "Choose Authentic Clock or Self-Paced",
          detail: "Lock in full contest pressure with authentic +30s / +1m server increments or switch to untimed step-by-step study with optional Shadow Bot splits.",
          iconKey: "clock",
          accent: "green"
        },
        {
          step: "03",
          phase: "Submission Audit",
          badge: "SymPy + Ink",
          title: "Auto-Graded & Proof Verification",
          detail: "Practice direct numeric, optional 4-option MCQ, and handwritten QPRT-4 proofs using the same grading engines as live rounds.",
          iconKey: "proof",
          accent: "amber"
        },
        {
          step: "04",
          phase: "Pool Isolation",
          badge: "0 ELO Delta",
          title: "Mark Seen in Ranked Unseen Filter",
          detail: "Completed problems are flagged in your Portal #13 attempt history so Ranked Duels automatically skip them without affecting any of your 20 ELO ratings.",
          iconKey: "shield",
          accent: "violet"
        }
      ]
    });
  }

  function renderDeepDiveCardsSection() {
    return global.AE_RENDER.renderDeepDiveSection({
      id: "virtual-practice-mechanics",
      kicker: "Training Telemetry",
      heading: "Deep-Dive: Unseen-Pool Isolation & Shadow Ghost Pacing",
      intro: "Explore how Virtual Practice preserves competitive integrity across Ranked Duels while providing real-time diagnostic pacing.",
      cards: [
        {
          imageKey: "virtual-practice.deep.0",
          iconKey: "bot",
          kicker: "Ghost Telemetry",
          tag: "±0 ELO Impact",
          title: "Shadow Bot Pace Split Calibration",
          detail: "Overlay a historical bot split curve (from 400 to 3200+ ELO) directly onto your practice clock to benchmark problem triage and checkpoint timing.",
          bullets: [
            "Real-time delta vs target rating bracket",
            "Highlights overtime-queue bottlenecks",
            "Zero risk to live General or Arena ratings"
          ],
          diagram: "curve-mini",
          accent: "cyan"
        },
        {
          imageKey: "virtual-practice.deep.1",
          iconKey: "shield",
          kicker: "Anti-Leak Integrity",
          tag: "Portal #13 Sync",
          title: "Automatic Ranked Duel Unseen Exclusion",
          detail: "Solving an archived problem flags its canonical ID in your account ledger so future Ranked Duel matchmaking only draws truly unseen questions.",
          bullets: [
            "Prevents accidental memorization wins in 1v1 duels",
            "Applies across all 5 Core Arenas (#01–#05)",
            "Tracks solved vs skipped archive exposure"
          ],
          diagram: "pipeline-steps",
          accent: "green"
        }
      ]
    });
  }

  function renderEdgeCaseFaqSection() {
    return global.AE_RENDER.renderFaqSection({
      id: "virtual-practice-faq",
      kicker: "Edge Cases & Rulebook FAQ",
      heading: "Virtual Practice Edge-Cases & Protocol Clarifications",
      items: [
        {
          tag: "ELO Isolation",
          question: "Can a Virtual Practice run ever update any of my 20 ELO tracks or clean-match streak?",
          answer: "No. Virtual Practice runs are strictly Mandatory Unrated. They produce a simulated performance estimate for personal review, but they never modify your 20 official ELO tracks or count toward the 6-match clean streak required for Portal #10 Forge eligibility."
        },
        {
          tag: "Unseen Pool",
          question: "What happens if I open an archived contest in Self-Paced Study without submitting?",
          answer: "Any problem statement opened inside Portal #13 Virtual Practice is recorded as exposed in your attempt ledger so Ranked Duel's Unseen Pool Filter excludes it from future rated matchmaking."
        },
        {
          tag: "PAYG Access",
          question: "What does the Arithmo Wallet PAYG Archive Pass unlock compared to the free tier?",
          answer: "Standard historical General and Champion archive sets are open for replay, while the PAYG Archive Pass unlocks extended deep-vault seasonal sets, full editorial solution walkthroughs, and multi-bot Shadow pace overlays."
        }
      ]
    });
  }

  function renderPage() {
    if (!isExpectedPage()) return;
    var root = doc.getElementById("virtual-practice-app");
    var data = global.ARITHMO_DATA;
    if (!root || !data || !global.AE_RENDER) return;

    var spec = data.virtualPracticeSpec;
    root.innerHTML =
      renderHeroSection(spec) +
      renderPillarsSection(spec) +
      renderModesSection(spec) +
      renderSimulatorSection(spec, data.coreArenas) +
      renderWorkflowTimelineSection() +
      renderDeepDiveCardsSection() +
      renderEdgeCaseFaqSection();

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
