export type ImageTheme =
  | "abstract-3d"
  | "dark-workspace"
  | "cyber-grid"
  | "mathematics-geometry"
  | "championship-arena"
  | "network-nodes";

export interface PexelsAsset {
  readonly id: string;
  readonly pexelsId: string;
  readonly theme: ImageTheme;
  readonly url: string;
  readonly alt: string;
}

function pexelsUrl(pexelsId: string): string {
  return `https://images.pexels.com/photos/${pexelsId}/pexels-photo-${pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
}

export const IMAGE_POOL: Readonly<Record<ImageTheme, readonly PexelsAsset[]>> = {
  "abstract-3d": [
    {
      id: "A0",
      pexelsId: "28494632",
      theme: "abstract-3d",
      url: pexelsUrl("28494632"),
      alt: "Vibrant 3D dark obsidian and glowing neon geometric render"
    },
    {
      id: "A1",
      pexelsId: "30903758",
      theme: "abstract-3d",
      url: pexelsUrl("30903758"),
      alt: "Abstract geometric light structures against a deep dark backdrop"
    },
    {
      id: "A2",
      pexelsId: "13800328",
      theme: "abstract-3d",
      url: pexelsUrl("13800328"),
      alt: "Dark futuristic abstract neon light waves and reflections"
    },
    {
      id: "A3",
      pexelsId: "28214290",
      theme: "abstract-3d",
      url: pexelsUrl("28214290"),
      alt: "Futuristic neon abstract geometric torus and cyber forms"
    },
    {
      id: "A4",
      pexelsId: "17483869",
      theme: "abstract-3d",
      url: pexelsUrl("17483869"),
      alt: "3D neural lattice rendering representing algorithmic search paths"
    },
    {
      id: "A5",
      pexelsId: "17489158",
      theme: "abstract-3d",
      url: pexelsUrl("17489158"),
      alt: "Glowing 3D volumetric network topology visualization"
    },
    {
      id: "A6",
      pexelsId: "17489159",
      theme: "abstract-3d",
      url: pexelsUrl("17489159"),
      alt: "Dynamic 3D render of geometric data blocks and computation nodes"
    },
    {
      id: "A7",
      pexelsId: "30472483",
      theme: "abstract-3d",
      url: pexelsUrl("30472483"),
      alt: "Futuristic dark neon light tunnel with geometric reflections"
    },
    {
      id: "A8",
      pexelsId: "12187128",
      theme: "abstract-3d",
      url: pexelsUrl("12187128"),
      alt: "Blue-cyan digital data corridor with futuristic symmetry"
    },
    {
      id: "A9",
      pexelsId: "7672873",
      theme: "abstract-3d",
      url: pexelsUrl("7672873"),
      alt: "Modern dark space prism illuminated by electric neon contours"
    }
  ],
  "dark-workspace": [
    {
      id: "W0",
      pexelsId: "546819",
      theme: "dark-workspace",
      url: pexelsUrl("546819"),
      alt: "Close-up of structured algorithms and code on a dark monitor"
    },
    {
      id: "W1",
      pexelsId: "577585",
      theme: "dark-workspace",
      url: pexelsUrl("577585"),
      alt: "Dark developer laptop screen showing source code in low light"
    },
    {
      id: "W2",
      pexelsId: "29562728",
      theme: "dark-workspace",
      url: pexelsUrl("29562728"),
      alt: "Dual-monitor dark workstation configured for late-night rounds"
    },
    {
      id: "W3",
      pexelsId: "6078127",
      theme: "dark-workspace",
      url: pexelsUrl("6078127"),
      alt: "Illuminated terminal workspace running problem verification tools"
    },
    {
      id: "W4",
      pexelsId: "4439901",
      theme: "dark-workspace",
      url: pexelsUrl("4439901"),
      alt: "Detailed programming IDE view on dark developer workstation"
    },
    {
      id: "W5",
      pexelsId: "3888151",
      theme: "dark-workspace",
      url: pexelsUrl("3888151"),
      alt: "Minimalist dark desk laptop setup for timed rival challenges"
    },
    {
      id: "W6",
      pexelsId: "8438907",
      theme: "dark-workspace",
      url: pexelsUrl("8438907"),
      alt: "Competitor coding and solving on a dark laptop terminal"
    },
    {
      id: "W7",
      pexelsId: "30374667",
      theme: "dark-workspace",
      url: pexelsUrl("30374667"),
      alt: "High-contrast green and dark syntax console for live analysis"
    },
    {
      id: "W8",
      pexelsId: "777001",
      theme: "dark-workspace",
      url: pexelsUrl("777001"),
      alt: "Multi-display dark technical workstation in ambient lighting"
    },
    {
      id: "W9",
      pexelsId: "1787220",
      theme: "dark-workspace",
      url: pexelsUrl("1787220"),
      alt: "Illuminated keyboard under glowing dual monitors in dark studio"
    },
    {
      id: "W10",
      pexelsId: "31076951",
      theme: "dark-workspace",
      url: pexelsUrl("31076951"),
      alt: "Mechanical keyboard on dark surface with electric accents"
    },
    {
      id: "W11",
      pexelsId: "30043137",
      theme: "dark-workspace",
      url: pexelsUrl("30043137"),
      alt: "Moody minimalist desk hardware designed for focus sessions"
    }
  ],
  "cyber-grid": [
    {
      id: "C0",
      pexelsId: "1089438",
      theme: "cyber-grid",
      url: pexelsUrl("1089438"),
      alt: "Green Shock binary matrix grid stream on dark obsidian backdrop"
    },
    {
      id: "C1",
      pexelsId: "5380664",
      theme: "cyber-grid",
      url: pexelsUrl("5380664"),
      alt: "Dark silhouette operating green-lit security verification terminal"
    },
    {
      id: "C2",
      pexelsId: "5380655",
      theme: "cyber-grid",
      url: pexelsUrl("5380655"),
      alt: "Anti-cheat operator auditing live telemetry on dark terminal"
    },
    {
      id: "C3",
      pexelsId: "18372332",
      theme: "cyber-grid",
      url: pexelsUrl("18372332"),
      alt: "Macro architecture of high-density dark motherboard grid traces"
    },
    {
      id: "C4",
      pexelsId: "6477216",
      theme: "cyber-grid",
      url: pexelsUrl("6477216"),
      alt: "Precision monochrome microchip pathways and logic gates"
    },
    {
      id: "C5",
      pexelsId: "6477203",
      theme: "cyber-grid",
      url: pexelsUrl("6477203"),
      alt: "Dark macro silicon layout depicting low-latency verification"
    },
    {
      id: "C6",
      pexelsId: "31932379",
      theme: "cyber-grid",
      url: pexelsUrl("31932379"),
      alt: "Microchip core embedded on glowing cyber circuit grid"
    },
    {
      id: "C7",
      pexelsId: "1337753",
      theme: "cyber-grid",
      url: pexelsUrl("1337753"),
      alt: "Deep-shadow circuit traces representing deterministic rule paths"
    },
    {
      id: "C8",
      pexelsId: "8108682",
      theme: "cyber-grid",
      url: pexelsUrl("8108682"),
      alt: "Electric neon geometric light grid matrix in dark gallery"
    },
    {
      id: "C9",
      pexelsId: "5474295",
      theme: "cyber-grid",
      url: pexelsUrl("5474295"),
      alt: "Futuristic dark corridor lined with glowing grid light arrays"
    }
  ],
  "mathematics-geometry": [
    {
      id: "M0",
      pexelsId: "5428833",
      theme: "mathematics-geometry",
      url: pexelsUrl("5428833"),
      alt: "Handwritten mathematical Olympiad equations across dark blackboard"
    },
    {
      id: "M1",
      pexelsId: "5428830",
      theme: "mathematics-geometry",
      url: pexelsUrl("5428830"),
      alt: "Formal algebraic and number theory proofs chalked on dark board"
    },
    {
      id: "M2",
      pexelsId: "5428826",
      theme: "mathematics-geometry",
      url: pexelsUrl("5428826"),
      alt: "Deductive chalkboard derivation illustrating Olympiad steps"
    },
    {
      id: "M3",
      pexelsId: "28607217",
      theme: "mathematics-geometry",
      url: pexelsUrl("28607217"),
      alt: "Complex mathematical formulas mapped across a dark slate surface"
    },
    {
      id: "M4",
      pexelsId: "28533446",
      theme: "mathematics-geometry",
      url: pexelsUrl("28533446"),
      alt: "High-contrast monochrome architectural citadel geometry"
    },
    {
      id: "M5",
      pexelsId: "30514930",
      theme: "mathematics-geometry",
      url: pexelsUrl("30514930"),
      alt: "Moody structural geometry lines converging in dark perspective"
    },
    {
      id: "M6",
      pexelsId: "30799797",
      theme: "mathematics-geometry",
      url: pexelsUrl("30799797"),
      alt: "Symmetrical geometric architectural pattern in deep shadows"
    },
    {
      id: "M7",
      pexelsId: "29972359",
      theme: "mathematics-geometry",
      url: pexelsUrl("29972359"),
      alt: "Minimalist structural facade showing strict mathematical ratios"
    },
    {
      id: "M8",
      pexelsId: "196644",
      theme: "mathematics-geometry",
      url: pexelsUrl("196644"),
      alt: "Precision drafting grid and problem blueprint composition"
    },
    {
      id: "M9",
      pexelsId: "4252899",
      theme: "mathematics-geometry",
      url: pexelsUrl("4252899"),
      alt: "Geometric polyhedral light and shadow study"
    }
  ],
  "championship-arena": [
    {
      id: "E0",
      pexelsId: "29528340",
      theme: "championship-arena",
      url: pexelsUrl("29528340"),
      alt: "Vibrant neon-lit competitive gaming arena battle station"
    },
    {
      id: "E1",
      pexelsId: "29528344",
      theme: "championship-arena",
      url: pexelsUrl("29528344"),
      alt: "Multi-screen neon competition setup for marathon gauntlets"
    },
    {
      id: "E2",
      pexelsId: "29177309",
      theme: "championship-arena",
      url: pexelsUrl("29177309"),
      alt: "Head-to-head competitive duel station with dual displays"
    },
    {
      id: "E3",
      pexelsId: "7919245",
      theme: "championship-arena",
      url: pexelsUrl("7919245"),
      alt: "High-intensity neon arena rig in a darkened tournament room"
    },
    {
      id: "E4",
      pexelsId: "30790450",
      theme: "championship-arena",
      url: pexelsUrl("30790450"),
      alt: "Ambient emerald and cyan competitive match desk setup"
    },
    {
      id: "E5",
      pexelsId: "30790458",
      theme: "championship-arena",
      url: pexelsUrl("30790458"),
      alt: "Dark championship stage setup illuminated by neon hardware"
    },
    {
      id: "E6",
      pexelsId: "30477172",
      theme: "championship-arena",
      url: pexelsUrl("30477172"),
      alt: "Competitive inter-academy arena console with RGB telemetry"
    },
    {
      id: "E7",
      pexelsId: "30043132",
      theme: "championship-arena",
      url: pexelsUrl("30043132"),
      alt: "Precision tactile backlit keyboard ready for finals sprint"
    },
    {
      id: "E8",
      pexelsId: "36728008",
      theme: "championship-arena",
      url: pexelsUrl("36728008"),
      alt: "Golden championship trophies and honors arranged on dark stage"
    },
    {
      id: "E9",
      pexelsId: "40317556",
      theme: "championship-arena",
      url: pexelsUrl("40317556"),
      alt: "Illuminated global championship stadium arena under night spotlights"
    }
  ],
  "network-nodes": [
    {
      id: "N0",
      pexelsId: "4508751",
      theme: "network-nodes",
      url: pexelsUrl("4508751"),
      alt: "Modern high-availability data center corridor housing server racks"
    },
    {
      id: "N1",
      pexelsId: "37730212",
      theme: "network-nodes",
      url: pexelsUrl("37730212"),
      alt: "Active data center compute racks glowing inside dark vault"
    },
    {
      id: "N2",
      pexelsId: "2881229",
      theme: "network-nodes",
      url: pexelsUrl("2881229"),
      alt: "Fiber optic patch panels routing verified contest submissions"
    },
    {
      id: "N3",
      pexelsId: "17489163",
      theme: "network-nodes",
      url: pexelsUrl("17489163"),
      alt: "Cluster node architecture bathed in deep cyan telemetry glow"
    },
    {
      id: "N4",
      pexelsId: "4864249",
      theme: "network-nodes",
      url: pexelsUrl("4864249"),
      alt: "High-speed network interconnects inside server cabinet"
    },
    {
      id: "N5",
      pexelsId: "12932191",
      theme: "network-nodes",
      url: pexelsUrl("12932191"),
      alt: "Multicolor glowing fiber optic strands transmitting live state"
    },
    {
      id: "N6",
      pexelsId: "4497197",
      theme: "network-nodes",
      url: pexelsUrl("4497197"),
      alt: "Edge switch fiber links powering conflict-of-interest checks"
    },
    {
      id: "N7",
      pexelsId: "8386437",
      theme: "network-nodes",
      url: pexelsUrl("8386437"),
      alt: "AI bot interface interacting with glowing digital network nodes"
    }
  ]
};

const ASSET_BY_ID: Record<string, PexelsAsset> = Object.values(IMAGE_POOL)
  .flat()
  .reduce<Record<string, PexelsAsset>>((acc, asset) => {
    acc[asset.id] = asset;
    return acc;
  }, {});

export const PAGE_IMAGE_SLOTS: Readonly<Record<string, string>> = {
  // Home (14 slots)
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

  // 01. General Mode (3 slots)
  "general.hero": "C8",
  "general.deep.0": "W2",
  "general.deep.1": "C2",

  // 02. Expert Mode (3 slots)
  "expert.hero": "M1",
  "expert.deep.0": "M2",
  "expert.deep.1": "N2",

  // 03. Sunday Mega Contest (7 slots)
  "sunday-mega.hero": "A1",
  "sunday-mega.card.0": "E1",
  "sunday-mega.card.1": "A5",
  "sunday-mega.card.2": "M3",
  "sunday-mega.card.3": "C3",
  "sunday-mega.deep.0": "W3",
  "sunday-mega.deep.1": "N3",

  // 04. Ranked Arena Duel (6 slots)
  "ranked-duel.hero": "E2",
  "ranked-duel.pack.0": "W4",
  "ranked-duel.pack.1": "A2",
  "ranked-duel.pack.2": "E3",
  "ranked-duel.deep.0": "N4",
  "ranked-duel.deep.1": "C4",

  // 05. URL Direct Rival Challenge (6 slots)
  "url-rival.hero": "W5",
  "url-rival.pack.0": "N5",
  "url-rival.pack.1": "E4",
  "url-rival.pack.2": "C5",
  "url-rival.deep.0": "W6",
  "url-rival.deep.1": "N6",

  // 06. Shadow Bot Gauntlet (6 slots)
  "shadow-bot.hero": "N7",
  "shadow-bot.pack.0": "A6",
  "shadow-bot.pack.1": "A3",
  "shadow-bot.pack.2": "C6",
  "shadow-bot.deep.0": "W7",
  "shadow-bot.deep.1": "A7",

  // 07. National & Seasonal Championships (7 slots)
  "championships.hero": "E5",
  "championships.cat.0": "M5",
  "championships.cat.1": "W8",
  "championships.cat.2": "A8",
  "championships.cat.3": "M6",
  "championships.deep.0": "E8",
  "championships.deep.1": "M7",

  // 08. Inter-Academy Clashes (6 slots)
  "academy-clashes.hero": "M9",
  "academy-clashes.div.0": "W9",
  "academy-clashes.div.1": "C7",
  "academy-clashes.div.2": "E6",
  "academy-clashes.deep.0": "M4",
  "academy-clashes.deep.1": "N0",

  // 09. Annual World Cup (7 slots)
  "world-cup.hero": "A9",
  "world-cup.card.0": "E7",
  "world-cup.card.1": "C9",
  "world-cup.card.2": "W10",
  "world-cup.card.3": "E9",
  "world-cup.deep.0": "W11",
  "world-cup.deep.1": "N1",

  // Virtual Practice (7 slots)
  "virtual-practice.hero": "W0",
  "virtual-practice.card.0": "W1",
  "virtual-practice.card.1": "W2",
  "virtual-practice.card.2": "A0",
  "virtual-practice.card.3": "A4",
  "virtual-practice.deep.0": "W4",
  "virtual-practice.deep.1": "C0",

  // Hacking (7 slots)
  "hacking.hero": "C1",
  "hacking.card.0": "M0",
  "hacking.card.1": "A9",
  "hacking.card.2": "E0",
  "hacking.card.3": "C2",
  "hacking.deep.0": "M1",
  "hacking.deep.1": "C3",

  // Problem Setting (7 slots)
  "problem-setting.hero": "M8",
  "problem-setting.card.0": "W3",
  "problem-setting.card.1": "M2",
  "problem-setting.card.2": "C4",
  "problem-setting.card.3": "M5",
  "problem-setting.deep.0": "A5",
  "problem-setting.deep.1": "N4",

  // Governance (8 slots)
  "governance.hero": "N2",
  "governance.tier.0": "C5",
  "governance.tier.1": "M3",
  "governance.tier.2": "N5",
  "governance.tier.3": "A1",
  "governance.tier.4": "M7",
  "governance.deep.0": "N6",
  "governance.deep.1": "C6"
};

export function resolvePageSlotAsset(slotKey: string): PexelsAsset {
  const assetId = PAGE_IMAGE_SLOTS[slotKey] || "A0";
  return ASSET_BY_ID[assetId] || IMAGE_POOL["abstract-3d"][0];
}
