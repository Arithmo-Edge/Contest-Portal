/**
 * Arithmo-Edge: Centralized Image & SVG Fallback Registry
 * - 60 verified Pexels CDN URLs categorized across 6 themes
 * - Explicit page/card slot assignments enforcing <= 1 use per page and <= 2 uses globally
 * - Theme-matched Green Shock / Cyan SVG fallback generators for zero-broken-image guarantee
 */
(function (global) {
  "use strict";

  function pexelsUrl(id) {
    return (
      "https://images.pexels.com/photos/" +
      id +
      "/pexels-photo-" +
      id +
      ".jpeg?auto=compress&cs=tinysrgb&w=1200"
    );
  }

  var ASSETS = {
    // abstract-3d (10)
    A0: { id: "28494632", theme: "abstract-3d", url: pexelsUrl("28494632"), alt: "Vibrant 3D dark obsidian and glowing neon geometric render" },
    A1: { id: "30903758", theme: "abstract-3d", url: pexelsUrl("30903758"), alt: "Abstract geometric light structures against a deep dark backdrop" },
    A2: { id: "13800328", theme: "abstract-3d", url: pexelsUrl("13800328"), alt: "Dark futuristic abstract neon light waves and reflections" },
    A3: { id: "28214290", theme: "abstract-3d", url: pexelsUrl("28214290"), alt: "Futuristic neon abstract geometric torus and cyber forms" },
    A4: { id: "17483869", theme: "abstract-3d", url: pexelsUrl("17483869"), alt: "3D neural lattice rendering representing algorithmic search paths" },
    A5: { id: "17489158", theme: "abstract-3d", url: pexelsUrl("17489158"), alt: "Glowing 3D volumetric network topology visualization" },
    A6: { id: "17489159", theme: "abstract-3d", url: pexelsUrl("17489159"), alt: "Dynamic 3D render of geometric data blocks and computation nodes" },
    A7: { id: "30472483", theme: "abstract-3d", url: pexelsUrl("30472483"), alt: "Futuristic dark neon light tunnel with geometric reflections" },
    A8: { id: "12187128", theme: "abstract-3d", url: pexelsUrl("12187128"), alt: "Blue-cyan digital data corridor with futuristic symmetry" },
    A9: { id: "7672873", theme: "abstract-3d", url: pexelsUrl("7672873"), alt: "Modern dark space prism illuminated by electric neon contours" },

    // dark-workspace (12)
    W0: { id: "546819", theme: "dark-workspace", url: pexelsUrl("546819"), alt: "Close-up of structured algorithms and code on a dark monitor" },
    W1: { id: "577585", theme: "dark-workspace", url: pexelsUrl("577585"), alt: "Dark developer laptop screen showing source code in low light" },
    W2: { id: "29562728", theme: "dark-workspace", url: pexelsUrl("29562728"), alt: "Dual-monitor dark workstation configured for late-night rounds" },
    W3: { id: "6078127", theme: "dark-workspace", url: pexelsUrl("6078127"), alt: "Illuminated terminal workspace running problem verification tools" },
    W4: { id: "4439901", theme: "dark-workspace", url: pexelsUrl("4439901"), alt: "Detailed programming IDE view on dark developer workstation" },
    W5: { id: "3888151", theme: "dark-workspace", url: pexelsUrl("3888151"), alt: "Minimalist dark desk laptop setup for timed rival challenges" },
    W6: { id: "8438907", theme: "dark-workspace", url: pexelsUrl("8438907"), alt: "Competitor coding and solving on a dark laptop terminal" },
    W7: { id: "30374667", theme: "dark-workspace", url: pexelsUrl("30374667"), alt: "High-contrast green and dark syntax console for live analysis" },
    W8: { id: "777001", theme: "dark-workspace", url: pexelsUrl("777001"), alt: "Multi-display dark technical workstation in ambient lighting" },
    W9: { id: "1787220", theme: "dark-workspace", url: pexelsUrl("1787220"), alt: "Illuminated keyboard under glowing dual monitors in dark studio" },
    W10: { id: "31076951", theme: "dark-workspace", url: pexelsUrl("31076951"), alt: "Mechanical keyboard on dark surface with electric accents" },
    W11: { id: "30043137", theme: "dark-workspace", url: pexelsUrl("30043137"), alt: "Moody minimalist desk hardware designed for focus sessions" },

    // cyber-grid (10)
    C0: { id: "1089438", theme: "cyber-grid", url: pexelsUrl("1089438"), alt: "Green Shock binary matrix grid stream on dark obsidian backdrop" },
    C1: { id: "5380664", theme: "cyber-grid", url: pexelsUrl("5380664"), alt: "Dark silhouette operating green-lit security verification terminal" },
    C2: { id: "5380655", theme: "cyber-grid", url: pexelsUrl("5380655"), alt: "Anti-cheat operator auditing live telemetry on dark terminal" },
    C3: { id: "18372332", theme: "cyber-grid", url: pexelsUrl("18372332"), alt: "Macro architecture of high-density dark motherboard grid traces" },
    C4: { id: "6477216", theme: "cyber-grid", url: pexelsUrl("6477216"), alt: "Precision monochrome microchip pathways and logic gates" },
    C5: { id: "6477203", theme: "cyber-grid", url: pexelsUrl("6477203"), alt: "Dark macro silicon layout depicting low-latency verification" },
    C6: { id: "31932379", theme: "cyber-grid", url: pexelsUrl("31932379"), alt: "Microchip core embedded on glowing cyber circuit grid" },
    C7: { id: "1337753", theme: "cyber-grid", url: pexelsUrl("1337753"), alt: "Deep-shadow circuit traces representing deterministic rule paths" },
    C8: { id: "8108682", theme: "cyber-grid", url: pexelsUrl("8108682"), alt: "Electric neon geometric light grid matrix in dark gallery" },
    C9: { id: "5474295", theme: "cyber-grid", url: pexelsUrl("5474295"), alt: "Futuristic dark corridor lined with glowing grid light arrays" },

    // mathematics-geometry (10)
    M0: { id: "5428833", theme: "mathematics-geometry", url: pexelsUrl("5428833"), alt: "Handwritten mathematical Olympiad equations across dark blackboard" },
    M1: { id: "5428830", theme: "mathematics-geometry", url: pexelsUrl("5428830"), alt: "Formal algebraic and number theory proofs chalked on dark board" },
    M2: { id: "5428826", theme: "mathematics-geometry", url: pexelsUrl("5428826"), alt: "Deductive chalkboard derivation illustrating Olympiad steps" },
    M3: { id: "28607217", theme: "mathematics-geometry", url: pexelsUrl("28607217"), alt: "Complex mathematical formulas mapped across a dark slate surface" },
    M4: { id: "28533446", theme: "mathematics-geometry", url: pexelsUrl("28533446"), alt: "High-contrast monochrome architectural citadel geometry" },
    M5: { id: "30514930", theme: "mathematics-geometry", url: pexelsUrl("30514930"), alt: "Moody structural geometry lines converging in dark perspective" },
    M6: { id: "30799797", theme: "mathematics-geometry", url: pexelsUrl("30799797"), alt: "Symmetrical geometric architectural pattern in deep shadows" },
    M7: { id: "29972359", theme: "mathematics-geometry", url: pexelsUrl("29972359"), alt: "Minimalist structural facade showing strict mathematical ratios" },
    M8: { id: "196644", theme: "mathematics-geometry", url: pexelsUrl("196644"), alt: "Precision drafting grid and problem blueprint composition" },
    M9: { id: "4252899", theme: "mathematics-geometry", url: pexelsUrl("4252899"), alt: "Geometric polyhedral light and shadow study" },

    // championship-arena (10)
    E0: { id: "29528340", theme: "championship-arena", url: pexelsUrl("29528340"), alt: "Vibrant neon-lit competitive gaming arena battle station" },
    E1: { id: "29528344", theme: "championship-arena", url: pexelsUrl("29528344"), alt: "Multi-screen neon competition setup for marathon gauntlets" },
    E2: { id: "29177309", theme: "championship-arena", url: pexelsUrl("29177309"), alt: "Head-to-head competitive duel station with dual displays" },
    E3: { id: "7919245", theme: "championship-arena", url: pexelsUrl("7919245"), alt: "High-intensity neon arena rig in a darkened tournament room" },
    E4: { id: "30790450", theme: "championship-arena", url: pexelsUrl("30790450"), alt: "Ambient emerald and cyan competitive match desk setup" },
    E5: { id: "30790458", theme: "championship-arena", url: pexelsUrl("30790458"), alt: "Dark championship stage setup illuminated by neon hardware" },
    E6: { id: "30477172", theme: "championship-arena", url: pexelsUrl("30477172"), alt: "Competitive inter-academy arena console with RGB telemetry" },
    E7: { id: "30043132", theme: "championship-arena", url: pexelsUrl("30043132"), alt: "Precision tactile backlit keyboard ready for finals sprint" },
    E8: { id: "36728008", theme: "championship-arena", url: pexelsUrl("36728008"), alt: "Golden championship trophies and honors arranged on dark stage" },
    E9: { id: "40317556", theme: "championship-arena", url: pexelsUrl("40317556"), alt: "Illuminated global championship stadium arena under night spotlights" },

    // network-nodes (8)
    N0: { id: "4508751", theme: "network-nodes", url: pexelsUrl("4508751"), alt: "Modern high-availability data center corridor housing server racks" },
    N1: { id: "37730212", theme: "network-nodes", url: pexelsUrl("37730212"), alt: "Active data center compute racks glowing inside dark vault" },
    N2: { id: "2881229", theme: "network-nodes", url: pexelsUrl("2881229"), alt: "Fiber optic patch panels routing verified contest submissions" },
    N3: { id: "17489163", theme: "network-nodes", url: pexelsUrl("17489163"), alt: "Cluster node architecture bathed in deep cyan telemetry glow" },
    N4: { id: "4864249", theme: "network-nodes", url: pexelsUrl("4864249"), alt: "High-speed network interconnects inside server cabinet" },
    N5: { id: "12932191", theme: "network-nodes", url: pexelsUrl("12932191"), alt: "Multicolor glowing fiber optic strands transmitting live state" },
    N6: { id: "4497197", theme: "network-nodes", url: pexelsUrl("4497197"), alt: "Edge switch fiber links powering conflict-of-interest checks" },
    N7: { id: "8386437", theme: "network-nodes", url: pexelsUrl("8386437"), alt: "AI bot interface interacting with glowing digital network nodes" }
  };

  var SLOT_MAP = {
    // Home (14)
    "home.hero": "A0",
    "home.contest.general": "W0",
    "home.contest.expert": "M0",
    "home.contest.sunday-mega": "E0",
    "home.contest.ranked-duel": "C0",
    "home.contest.url-rival": "N0",
    "home.contest.shadow-bot": "A4",
    "home.contest.championships": "E8",
    "home.contest.academy-clashes": "M4",
    "home.contest.world-cup": "E9",
    "home.pillar.0": "W1",
    "home.pillar.1": "C1",
    "home.pillar.2": "M8",
    "home.pillar.3": "N1",
    "home.pillar.4": "C9",

    // 01. General Mode (3)
    "general.hero": "C8",
    "general.deep.0": "W2",
    "general.deep.1": "C2",

    // 02. Expert Mode (3)
    "expert.hero": "M1",
    "expert.deep.0": "M2",
    "expert.deep.1": "N2",

    // 03. Sunday Mega (7)
    "sunday-mega.hero": "A1",
    "sunday-mega.card.0": "E1",
    "sunday-mega.card.1": "A5",
    "sunday-mega.card.2": "M3",
    "sunday-mega.card.3": "C3",
    "sunday-mega.deep.0": "W3",
    "sunday-mega.deep.1": "N3",

    // 04. Ranked Duel (6)
    "ranked-duel.hero": "E2",
    "ranked-duel.pack.0": "W4",
    "ranked-duel.pack.1": "A2",
    "ranked-duel.pack.2": "E3",
    "ranked-duel.deep.0": "N4",
    "ranked-duel.deep.1": "C4",

    // 05. URL Rival (6)
    "url-rival.hero": "W5",
    "url-rival.pack.0": "N5",
    "url-rival.pack.1": "E4",
    "url-rival.pack.2": "C5",
    "url-rival.deep.0": "W6",
    "url-rival.deep.1": "N6",

    // 06. Shadow Bot (6)
    "shadow-bot.hero": "N7",
    "shadow-bot.pack.0": "A6",
    "shadow-bot.pack.1": "A3",
    "shadow-bot.pack.2": "C6",
    "shadow-bot.deep.0": "W7",
    "shadow-bot.deep.1": "A7",

    // 07. Championships (7)
    "championships.hero": "E5",
    "championships.cat.0": "M5",
    "championships.cat.1": "W8",
    "championships.cat.2": "A8",
    "championships.cat.3": "M6",
    "championships.deep.0": "E8",
    "championships.deep.1": "M7",

    // 08. Academy Clashes (6)
    "academy-clashes.hero": "M9",
    "academy-clashes.div.0": "W9",
    "academy-clashes.div.1": "C7",
    "academy-clashes.div.2": "E6",
    "academy-clashes.deep.0": "M4",
    "academy-clashes.deep.1": "N0",

    // 09. World Cup (7)
    "world-cup.hero": "A9",
    "world-cup.card.0": "E7",
    "world-cup.card.1": "C9",
    "world-cup.card.2": "W10",
    "world-cup.card.3": "E9",
    "world-cup.deep.0": "W11",
    "world-cup.deep.1": "N1",

    // Virtual Practice (7)
    "virtual-practice.hero": "W0",
    "virtual-practice.card.0": "W1",
    "virtual-practice.card.1": "W2",
    "virtual-practice.card.2": "A0",
    "virtual-practice.card.3": "A4",
    "virtual-practice.deep.0": "W4",
    "virtual-practice.deep.1": "C0",

    // Hacking (7)
    "hacking.hero": "C1",
    "hacking.card.0": "M0",
    "hacking.card.1": "A9",
    "hacking.card.2": "E0",
    "hacking.card.3": "C2",
    "hacking.deep.0": "M1",
    "hacking.deep.1": "C3",

    // Problem Setting (7)
    "problem-setting.hero": "M8",
    "problem-setting.card.0": "W3",
    "problem-setting.card.1": "M2",
    "problem-setting.card.2": "C4",
    "problem-setting.card.3": "M5",
    "problem-setting.deep.0": "A5",
    "problem-setting.deep.1": "N4",

    // Governance (8)
    "governance.hero": "N2",
    "governance.tier.0": "C5",
    "governance.tier.1": "M3",
    "governance.tier.2": "N5",
    "governance.tier.3": "A1",
    "governance.tier.4": "M7",
    "governance.deep.0": "N6",
    "governance.deep.1": "C6",

    // Version Control (3)
    "version-control.hero": "A8",
    "version-control.deep.0": "W8",
    "version-control.deep.1": "N3"
  };

  function resolve(slotOrAssetKey) {
    if (ASSETS[slotOrAssetKey]) {
      return ASSETS[slotOrAssetKey];
    }
    var assetId = SLOT_MAP[slotOrAssetKey] || "A0";
    return ASSETS[assetId] || ASSETS.A0;
  }

  function buildFallbackSvg(theme, accentHex) {
    var sec = accentHex || "#22d3ee";
    var uid = String(theme || "abstract-3d").replace(/[^a-z0-9]/gi, "");
    var art = "";

    if (theme === "cyber-grid") {
      art =
        '<g stroke="#00ff88" stroke-opacity="0.22" stroke-width="0.9">' +
        '<line x1="0" y1="30" x2="400" y2="30"/><line x1="0" y1="60" x2="400" y2="60"/>' +
        '<line x1="0" y1="90" x2="400" y2="90"/><line x1="0" y1="120" x2="400" y2="120"/>' +
        '<line x1="0" y1="150" x2="400" y2="150"/>' +
        '<line x1="50" y1="0" x2="50" y2="180"/><line x1="120" y1="0" x2="120" y2="180"/>' +
        '<line x1="200" y1="0" x2="200" y2="180"/><line x1="280" y1="0" x2="280" y2="180"/>' +
        '<line x1="350" y1="0" x2="350" y2="180"/>' +
        "</g>" +
        '<path d="M24 140 L92 140 L122 104 L196 104 L228 62 L318 62 L352 94" fill="none" stroke="#00ff88" stroke-width="2.2" filter="url(#ae-fb-glow-' + uid + ')"/>' +
        '<rect x="184" y="88" width="32" height="32" rx="6" fill="rgba(6,9,19,0.9)" stroke="' + sec + '" stroke-width="1.8"/>' +
        '<circle cx="92" cy="140" r="4" fill="#00ff88"/><circle cx="318" cy="62" r="4.5" fill="' + sec + '"/>';
    } else if (theme === "mathematics-geometry") {
      art =
        '<polygon points="200,18 292,148 108,148" fill="none" stroke="#00ff88" stroke-width="1.8" stroke-opacity="0.72"/>' +
        '<polygon points="200,44 264,136 136,136" fill="none" stroke="' + sec + '" stroke-width="1.4" stroke-dasharray="4 3"/>' +
        '<circle cx="200" cy="102" r="56" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1.2"/>' +
        '<line x1="70" y1="102" x2="330" y2="102" stroke="' + sec + '" stroke-opacity="0.35" stroke-width="1"/>' +
        '<circle cx="200" cy="18" r="3.5" fill="#00ff88"/><circle cx="292" cy="148" r="3.5" fill="' + sec + '"/><circle cx="108" cy="148" r="3.5" fill="' + sec + '"/>';
    } else if (theme === "championship-arena") {
      art =
        '<ellipse cx="200" cy="138" rx="145" ry="26" fill="none" stroke="' + sec + '" stroke-opacity="0.45" stroke-width="1.5"/>' +
        '<ellipse cx="200" cy="138" rx="95" ry="15" fill="none" stroke="#00ff88" stroke-opacity="0.7" stroke-width="1.6"/>' +
        '<polygon points="200,26 226,74 200,122 174,74" fill="rgba(0,255,136,0.16)" stroke="#00ff88" stroke-width="2"/>' +
        '<line x1="90" y1="12" x2="178" y2="128" stroke="' + sec + '" stroke-opacity="0.28" stroke-width="1.2"/>' +
        '<line x1="310" y1="12" x2="222" y2="128" stroke="#00ff88" stroke-opacity="0.28" stroke-width="1.2"/>';
    } else if (theme === "network-nodes") {
      art =
        '<g stroke="' + sec + '" stroke-opacity="0.45" stroke-width="1.4">' +
        '<line x1="72" y1="54" x2="196" y2="38"/><line x1="72" y1="54" x2="152" y2="124"/>' +
        '<line x1="196" y1="38" x2="318" y2="68"/><line x1="196" y1="38" x2="152" y2="124"/>' +
        '<line x1="152" y1="124" x2="274" y2="136"/><line x1="318" y1="68" x2="274" y2="136"/>' +
        "</g>" +
        '<circle cx="72" cy="54" r="7" fill="#060913" stroke="#00ff88" stroke-width="2"/>' +
        '<circle cx="196" cy="38" r="9" fill="#060913" stroke="' + sec + '" stroke-width="2"/>' +
        '<circle cx="318" cy="68" r="7" fill="#060913" stroke="#00ff88" stroke-width="2"/>' +
        '<circle cx="152" cy="124" r="8" fill="#060913" stroke="#00ff88" stroke-width="2"/>' +
        '<circle cx="274" cy="136" r="7" fill="#060913" stroke="' + sec + '" stroke-width="2"/>';
    } else if (theme === "dark-workspace") {
      art =
        '<rect x="64" y="28" width="272" height="118" rx="10" fill="rgba(15,23,42,0.85)" stroke="rgba(255,255,255,0.16)" stroke-width="1.4"/>' +
        '<circle cx="84" cy="44" r="3" fill="#00ff88"/><circle cx="96" cy="44" r="3" fill="' + sec + '"/><circle cx="108" cy="44" r="3" fill="rgba(255,255,255,0.35)"/>' +
        '<line x1="84" y1="68" x2="210" y2="68" stroke="#00ff88" stroke-width="3" stroke-linecap="round"/>' +
        '<line x1="84" y1="88" x2="296" y2="88" stroke="' + sec + '" stroke-opacity="0.7" stroke-width="2.5" stroke-linecap="round"/>' +
        '<line x1="104" y1="108" x2="248" y2="108" stroke="rgba(226,232,240,0.45)" stroke-width="2.5" stroke-linecap="round"/>' +
        '<line x1="84" y1="126" x2="180" y2="126" stroke="#00ff88" stroke-opacity="0.75" stroke-width="2.5" stroke-linecap="round"/>';
    } else {
      // abstract-3d
      art =
        '<polygon points="200,20 278,64 278,130 200,164 122,130 122,64" fill="rgba(0,255,136,0.08)" stroke="#00ff88" stroke-width="1.8"/>' +
        '<polygon points="200,42 252,72 252,118 200,142 148,118 148,72" fill="none" stroke="' + sec + '" stroke-width="1.5"/>' +
        '<line x1="200" y1="20" x2="200" y2="164" stroke="rgba(255,255,255,0.18)" stroke-width="1"/>' +
        '<line x1="122" y1="64" x2="278" y2="130" stroke="' + sec + '" stroke-opacity="0.32" stroke-width="1"/>' +
        '<circle cx="200" cy="92" r="10" fill="#00ff88" fill-opacity="0.28" stroke="#00ff88" stroke-width="1.8"/>';
    }

    return (
      '<svg class="ae-fallback-svg" viewBox="0 0 400 180" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      "<defs>" +
      '<radialGradient id="ae-fb-bg-' + uid + '" cx="72%" cy="22%" r="85%">' +
      '<stop offset="0%" stop-color="#00ff88" stop-opacity="0.26"/>' +
      '<stop offset="48%" stop-color="' + sec + '" stop-opacity="0.14"/>' +
      '<stop offset="100%" stop-color="#060913" stop-opacity="1"/>' +
      "</radialGradient>" +
      '<filter id="ae-fb-glow-' + uid + '" x="-20%" y="-20%" width="140%" height="140%">' +
      '<feGaussianBlur stdDeviation="2.5" result="blur"/>' +
      '<feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>' +
      "</filter>" +
      "</defs>" +
      '<rect width="400" height="180" fill="#060913"/>' +
      '<rect width="400" height="180" fill="url(#ae-fb-bg-' + uid + ')"/>' +
      art +
      "</svg>"
    );
  }

  global.AE_IMAGE_REGISTRY = {
    ASSETS: ASSETS,
    SLOT_MAP: SLOT_MAP,
    resolve: resolve,
    buildFallbackSvg: buildFallbackSvg
  };
})(window);
