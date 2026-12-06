/**
 * Arithmo-Edge: Contest Mechanisms & Problem Setting Rulebook
 * Centralized Factual Data Store (Powered by Olympiad Edge)
 */
(function (global) {
  "use strict";

  function getRootPath() {
    if (typeof document !== "undefined" && document.querySelector) {
      var meta = document.querySelector('meta[name="root-path"]');
      var rp = meta ? meta.getAttribute("content") : "";
      if (rp) {
        return rp.charAt(rp.length - 1) === "/" ? rp : rp + "/";
      }
    }
    return "./";
  }

  function resolveRoute(route) {
    var rp = getRootPath();
    var clean = String(route || "").replace(/^\/+/, "");
    return clean ? rp + clean : rp;
  }

  global.AE_ROUTES = {
    getRootPath: getRootPath,
    resolveRoute: resolveRoute
  };

  var ARITHMO_DATA = {
    meta: {
      brandShort: "ARITHMO-EDGE · ARENA & FORGE",
      siteTitle: "Arithmo-Edge: Contest Mechanisms & Problem Setting Rulebook",
      poweredBy: "Olympiad Edge",
      baseUrl: "https://arithmo-edge.github.io/Contest-Portal/",
      repositoryUrl: "https://github.com/Arithmo-Edge/Contest-Portal",
      rootPath: getRootPath(),
      resolveRoute: resolveRoute,
      founders: [
        { name: "Rayaan Tasnim", handle: "@rayaantasnim" },
        { name: "Jalees Habib", handle: "@jaleeshabib" }
      ],
      totalContests: 9,
      eloTrackCount: 20,
      totalRoutes: 15
    },

    navigation: [
      { id: "home", label: "Home", route: "/", href: resolveRoute(""), type: "link" },
      { id: "contest", label: "Contest", route: "#contest-directory", href: resolveRoute("#contest-directory"), type: "dropdown" },
      { id: "virtual-practice", label: "Virtual Practice", route: "virtual-practice/", href: resolveRoute("virtual-practice/"), type: "link" },
      { id: "hacking", label: "Hacking", route: "hacking/", href: resolveRoute("hacking/"), type: "link" },
      { id: "problem-setting", label: "Problem Setting", route: "problem-setting/", href: resolveRoute("problem-setting/"), type: "link" },
      { id: "governance", label: "Governance", route: "governance/", href: resolveRoute("governance/"), type: "link" },
      { id: "version-control", label: "Version Control", route: "version-control/", href: resolveRoute("version-control/"), type: "link" }
    ],

    coreArenas: [
      { code: "#01", name: "Number Theory", scope: "Single-Arena Domain · Sequential Unlock (Mid-Jan–Mar 2027)" },
      { code: "#02", name: "Algebra", scope: "Single-Arena Domain · Sequential Unlock (Mid-Jan–Mar 2027)" },
      { code: "#03", name: "Geometry", scope: "Single-Arena Domain · Sequential Unlock (Mid-Jan–Mar 2027)" },
      { code: "#04", name: "Combinatorics & Permutation", scope: "Single-Arena Domain · Sequential Unlock (Mid-Jan–Mar 2027)" },
      { code: "#05", name: "Mixed Mathematical Olympiad", scope: "All-Domain Mixed · Active Day 1 (Dec 16, 2026)" }
    ],

    contests: [
      {
        index: "01",
        id: "general",
        title: "General Mode",
        navLabel: "01. General Mode",
        route: "contest/general/",
        href: resolveRoute("contest/general/"),
        category: "scheduled",
        categoryLabel: "Velocity & Sequential Arena",
        accent: "cyan",
        cadence: "Mon–Thu (#01–#04) & Fri (#05)",
        cadenceShort: "Mon–Fri",
        opponent: "Global Field (4 Segments)",
        teamMode: "solo",
        difficultyTier: "general",
        goalTags: ["rating", "domain-mastery", "olympiad"],
        cadenceGroup: "weekly",
        eloScope: "Isolated General ELO (starts at 200)",
        summary:
          "100% Free high-speed sequential computational arena launching Day 1 (Dec 16, 2026 V1.0) with Flagship Mixed Olympiad (#05), expanding sequentially to single-domain rounds (#01–#04) across Mid-Jan–Mar 2027. Features 4 upper-capped segments, Zen Focus UI, hindsight lock, and +30s increment.",
        highlights: [
          "4 rated segments: Initiate (<=1199), Contender (<=1799), Advanced (<=2399), Finalist (Unlimited)",
          "Dec 16–19 Pure General & Mixed (#05) launch; #01–#04 unlock sequentially Mid-Jan–Mar 2027",
          "3-Strike Tab-Switch Security, +30s server increment, and T+30m to T+3h ELO settlement"
        ]
      },
      {
        index: "02",
        id: "expert",
        title: "Expert Mode",
        navLabel: "02. Expert Mode",
        route: "contest/expert/",
        href: resolveRoute("contest/expert/"),
        category: "scheduled",
        categoryLabel: "Scheduled Domain & Olympiad",
        accent: "violet",
        cadence: "Mon–Thu (#01–#04) & Fri (#05)",
        cadenceShort: "Mon–Fri",
        opponent: "Upper-Tier Field",
        teamMode: "solo",
        difficultyTier: "expert",
        goalTags: ["rating", "domain-mastery", "olympiad"],
        cadenceGroup: "weekly",
        eloScope: "Advanced Domain & Expert ELO Tracks",
        summary:
          "Upper-tier deductive proof arena unlocking Dec 20, 2026 (V2.0) alongside Portal #10 Arithmo Forge—activating TRK-10 (Seed 0) and full 70/30 Arena ELO (Seed 60) across Friday Mixed (#05) in Dec and sequential #01–#04 Domain Rounds from Mid-Jan 2027.",
        highlights: [
          "Unlocks Dec 20 (V2.0) with 0–7 IMO rubric, 2–5 decay, +1m increment & upload pause",
          "6h Room-based Find-the-Flaw hacking + 6h reconciliation (T+12h settlement)",
          "Mixed (#05) runs all of December; #01–#04 unlock sequentially Mid-Jan–Mar 2027"
        ]
      },
      {
        index: "03",
        id: "sunday-mega",
        title: "Sunday Mega Contest",
        navLabel: "03. Sunday Mega Contest",
        route: "contest/sunday-mega/",
        href: resolveRoute("contest/sunday-mega/"),
        category: "scheduled",
        categoryLabel: "Periodic Flagship Round",
        accent: "amber",
        cadence: "Periodic Sunday Window",
        cadenceShort: "Periodic Sun",
        opponent: "All-Platform Field",
        teamMode: "solo",
        difficultyTier: "mixed",
        goalTags: ["olympiad", "rating", "marathon"],
        cadenceGroup: "periodic",
        eloScope: "Composite & Multi-Domain ELO",
        summary:
          "Periodic Sunday flagship contest launching in V4.0+ (February 2027) with Sunday Mega #01: The Infinite Gauntlet—uniting extended multi-domain 42-Engine AI streams, Total + 1 Forge #10 audits, and high-leverage Championship ELO.",
        highlights: [
          "Full V4.0+ flagship launch in Feb 2027 (Sunday Mega #01: The Infinite Gauntlet)",
          "4-Stage Total + 1 Backup audit pipeline via Portal #10 Arithmo Forge",
          "Feeds non-monotonic Championship ELO (TRK-17, Seed 0) and 0.075× weight into TRK-16 Overall All-Rounder ELO"
        ]
      },
      {
        index: "04",
        id: "ranked-duel",
        title: "Ranked Arena Duel",
        navLabel: "04. Ranked Arena Duel",
        route: "contest/ranked-duel/",
        href: resolveRoute("contest/ranked-duel/"),
        category: "on-demand",
        categoryLabel: "On-Demand Arena Duel",
        accent: "cyan",
        cadence: "On-Demand Matchmaking",
        cadenceShort: "On-Demand",
        opponent: "2–10P Matched Pool",
        teamMode: "solo",
        difficultyTier: "adaptive",
        goalTags: ["duel", "rating", "speed"],
        cadenceGroup: "on-demand",
        eloScope: "Arena Duel & Domain ELO",
        summary:
          "Real-time rated 2–10 player global matchmaking (1–120 minutes) active from Day 1 (Dec 16, 2026 V1.0), pairing competitors into synchronized unseen + 42-Engine AI duels with 60s stealth ELO-mirror fallback.",
        highlights: [
          "Day 1 (Dec 16 V1.0) launch: 2–10P rooms across 1–120 minutes",
          "Live head-to-head scoreboard with +5 to +50 pts & 0 negative marks",
          "Enforces Hard Anti-Farming ELO floor & Public Standings (#07)"
        ]
      },
      {
        index: "05",
        id: "url-rival",
        title: "URL Direct Rival Challenge",
        navLabel: "05. URL Direct Rival Challenge",
        route: "contest/url-rival/",
        href: resolveRoute("contest/url-rival/"),
        category: "on-demand",
        categoryLabel: "On-Demand Arena Duel",
        accent: "cyan",
        cadence: "Instant Custom Link",
        cadenceShort: "On-Demand",
        opponent: "Invited Specific Rival",
        teamMode: "solo",
        difficultyTier: "custom",
        goalTags: ["duel", "sparring", "speed"],
        cadenceGroup: "on-demand",
        eloScope: "Direct Challenge / Configurable Rating",
        summary:
          "Direct 15-minute private invite link system active from Day 1 (Dec 16, 2026 V1.0), enabling 2–10 friends to duel with zero quota deduction on unaccepted expiry and optional mutual-consent Rated mode.",
        highlights: [
          "Day 1 (Dec 16 V1.0) launch: 15-min shareable URL & @handle rooms",
          "Zero quota or token deduction if invite expires unaccepted",
          "Unrated sparring default with mutual-consent Rated mode"
        ]
      },
      {
        index: "06",
        id: "shadow-bot",
        title: "Shadow Bot Gauntlet",
        navLabel: "06. Shadow Bot Gauntlet",
        route: "contest/shadow-bot/",
        href: resolveRoute("contest/shadow-bot/"),
        category: "on-demand",
        categoryLabel: "On-Demand Solo Gauntlet",
        accent: "violet",
        cadence: "24/7 Asynchronous",
        cadenceShort: "Always Open",
        opponent: "12 Calibrated Shadow Bots",
        teamMode: "solo",
        difficultyTier: "tiered",
        goalTags: ["practice", "speed", "domain-mastery"],
        cadenceGroup: "on-demand",
        eloScope: "Gauntlet Benchmark & Pace Calibration",
        summary:
          "Asynchronous 24/7 solo gauntlet active from Day 1 (Dec 16, 2026 V1.0) against 12 calibrated Shadow Bots (42s Spark BOT to 7s Apex BOT) with Anti-Farming Rated Shield.",
        highlights: [
          "Day 1 (Dec 16 V1.0) launch: 12 calibrated AI Shadow Bots (0–3200+ ELO)",
          "Below Live ELO locks to Unrated; >= Live ELO defaults to 100% Rated",
          "Pairs directly with Ranked Arena Duel pacing & Virtual Practice"
        ]
      },
      {
        index: "07",
        id: "championships",
        title: "National & Seasonal Championships",
        navLabel: "07. National & Seasonal Championships",
        route: "contest/championships/",
        href: resolveRoute("contest/championships/"),
        category: "championship",
        categoryLabel: "Championship & Institutional",
        accent: "amber",
        cadence: "Saturday & Seasonal Windows",
        cadenceShort: "Seasonal / Sat",
        opponent: "Regional & Seasonal Qualifiers",
        teamMode: "solo",
        difficultyTier: "championship",
        goalTags: ["olympiad", "title"],
        cadenceGroup: "seasonal",
        eloScope: "Championship Standings & Title Tracks",
        summary:
          "100% Free seasonal and national flagship championships launching V2.1+ with the Dec 21–22, 2026 BdMO Special Warm-Up Championship across 4 standalone categories and TRK-17 Championship ELO (Seed 0, 500-baseline provisional calibration for first 6 contests); December runs strictly Mixed (#05) & seasonal showcases.",
        highlights: [
          "Inaugural Dec 21–22 BdMO Warm-Up: Primary 60m, Junior 75m, Secondary 100m, HS 120m",
          "Isolated non-monotonic TRK-17 Championship ELO (Seed 0, 500-baseline provisional first 6 contests, 0.075× All-Rounder weight)",
          "Strictly Mixed Olympiad (#05) & seasonal rounds in Dec; no isolated #01–#04"
        ]
      },
      {
        index: "08",
        id: "academy-clashes",
        title: "Inter-Academy Clashes",
        navLabel: "08. Inter-Academy Clashes",
        route: "contest/academy-clashes/",
        href: resolveRoute("contest/academy-clashes/"),
        category: "championship",
        categoryLabel: "Championship & Institutional",
        accent: "violet",
        cadence: "Scheduled Saturday & Seasonal",
        cadenceShort: "Seasonal / Sat",
        opponent: "Academy & Cohort Teams",
        teamMode: "team",
        difficultyTier: "mixed",
        goalTags: ["team", "title", "olympiad"],
        cadenceGroup: "seasonal",
        eloScope: "Institutional & Team Roster Standings",
        summary:
          "Structured team-based clashes uniting schools, math circles, and training academies in multi-board institutional competition.",
        highlights: [
          "Team roster and multi-board institutional scoring",
          "Scheduled within Saturday Rest & Seasonal/Sponsored windows",
          "Builds collaborative cohort accountability"
        ]
      },
      {
        index: "09",
        id: "world-cup",
        title: "Annual World Cup",
        navLabel: "09. Annual World Cup",
        route: "contest/world-cup/",
        href: resolveRoute("contest/world-cup/"),
        category: "championship",
        categoryLabel: "Premier Annual Event",
        accent: "amber",
        cadence: "Annual Global Cycle",
        cadenceShort: "Annual",
        opponent: "Global Qualifiers",
        teamMode: "solo",
        difficultyTier: "world-cup",
        goalTags: ["olympiad", "title", "marathon"],
        cadenceGroup: "annual",
        eloScope: "Premier Global Championship Track",
        summary:
          "The flagship annual global tournament of Arithmo-Edge, crowning overall champions across multi-stage qualification and final Olympiad rounds.",
        highlights: [
          "Pinnacle annual competitive cycle on Arithmo-Edge",
          "Multi-stage qualification linked to seasonal standings",
          "Full governance, proctoring, and problem-setting oversight"
        ]
      }
    ],

    weeklySchedule: [
      {
        window: "Monday – Thursday",
        slotCode: "Rounds #01–#04",
        eventType: "Frequent Codeforces-Div Style Domain Rounds",
        accent: "cyan",
        description:
          "High-frequency domain-isolated rounds (#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation) unlocking one by one sequentially over a 2-month window (Mid-January–March 2027); December runs Mixed Olympiad (#05) and seasonal contests only.",
        relatedLinks: [
          { label: "01. General Mode", href: resolveRoute("contest/general/") },
          { label: "02. Expert Mode", href: resolveRoute("contest/expert/") },
          { label: "Version Control", href: resolveRoute("version-control/") }
        ]
      },
      {
        window: "Friday",
        slotCode: "Round #05",
        eventType: "Guaranteed Mixed Olympiad",
        accent: "violet",
        description:
          "The guaranteed weekly Mixed Mathematical Olympiad (#05): active Day 1 (Dec 16, 2026) in General Mode only, uniting with Expert Mode on Dec 20 (V2.0) and serving as the exclusive scheduled format throughout December.",
        relatedLinks: [
          { label: "01. General Mode", href: resolveRoute("contest/general/") },
          { label: "02. Expert Mode", href: resolveRoute("contest/expert/") }
        ]
      },
      {
        window: "Saturday",
        slotCode: "Rest & Special Window",
        eventType: "Rest Day & Seasonal / Sponsored Events",
        accent: "amber",
        description:
          "Official weekly recovery window reserved for National & Seasonal Championships (launching Dec 21–22 BdMO Warm-Up), Inter-Academy Clashes, and sponsored special events.",
        relatedLinks: [
          { label: "07. National & Seasonal", href: resolveRoute("contest/championships/") },
          { label: "08. Inter-Academy Clashes", href: resolveRoute("contest/academy-clashes/") }
        ]
      },
      {
        window: "Sunday",
        slotCode: "Periodic Flagship",
        eventType: "Periodic Sunday Mega Contest",
        accent: "amber",
        description:
          "Periodic extended marathon contest launching in V4.0+ (February 2027) with Sunday Mega #01: The Infinite Gauntlet for deep multi-domain ELO calibration.",
        relatedLinks: [
          { label: "03. Sunday Mega Contest", href: resolveRoute("contest/sunday-mega/") }
        ]
      },
      {
        window: "Daily / 24×7",
        slotCode: "Always Open",
        eventType: "On-Demand Arena Duels, Rival URLs & Shadow Bots",
        accent: "cyan",
        description:
          "Continuous non-scheduled competitive access via automated Ranked Arena matchmaking, direct URL rival challenges, and asynchronous Shadow Bot gauntlets.",
        relatedLinks: [
          { label: "04. Ranked Arena Duel", href: resolveRoute("contest/ranked-duel/") },
          { label: "05. URL Direct Rival", href: resolveRoute("contest/url-rival/") },
          { label: "06. Shadow Bot Gauntlet", href: resolveRoute("contest/shadow-bot/") }
        ]
      }
    ],

    eloEcosystem: {
      headline: "The 20-ELO Non-Monotonic Ecosystem Architecture",
      summary:
        "Rather than compressing all mathematical skill into a single rating, Arithmo-Edge operates a non-monotonic 20-ELO ecosystem featuring 100 Canonical ELO Ranks & Divisions (60 Arena Tiers across 5 core arenas + 40 Non-Arena Tiers) so every track can rise or fall based on performance, accuracy, or system audits.",
      pillars: [
        {
          index: "01",
          title: "Domain-Isolated Weighted (70/30) Ratings",
          detail:
            "Mon–Thu Codeforces-Div style Domain Rounds (#01–#04) update targeted General (Seed 200) and Expert (Seed 0) tracks independently, feeding Weighted (70/30) Arena ELOs (Seed 60, Provisional Boost in first 3–4 contests with strict anti-smurfing protections)."
        },
        {
          index: "02",
          title: "Mixed Olympiad Calibration",
          detail:
            "Friday Guaranteed Mixed Olympiad (#05) and Periodic Sunday Mega Contests evaluate cross-domain synthesis across balanced multi-branch problem sets."
        },
        {
          index: "03",
          title: "Arena & Duel Separation",
          detail:
            "Real-time Ranked Arena Duels and custom URL Direct Rival Challenges maintain dedicated head-to-head rating tracks separate from long-form Olympiad standings."
        },
        {
          index: "04",
          title: "RMS All-Rounder Qualification Routing",
          detail:
            "National & Seasonal Championships, Inter-Academy Clashes, and the Annual World Cup use non-monotonic ELO tracks and the RMS TRK-16 Overall All-Rounder ELO (Seed 240.00, 10 Tiers) to seed divisions and enforce competitive parity."
        }
      ]
    },

    rulebookPillars: [
      {
        title: "Virtual Practice",
        route: "virtual-practice/",
        href: resolveRoute("virtual-practice/"),
        kicker: "Archive & Simulation",
        summary:
          "Replay past Domain Rounds (#01–#04), Friday Olympiads (#05), and Sunday Mega Contests under authentic timer conditions without affecting live rating."
      },
      {
        title: "Hacking",
        route: "hacking/",
        href: resolveRoute("hacking/"),
        kicker: "Verification & Counterexamples",
        summary:
          "Structured post-submission and live challenge mechanics for exposing edge-case flaws, invalid assumptions, and boundary failures."
      },
      {
        title: "Problem Setting",
        route: "problem-setting/",
        href: resolveRoute("problem-setting/"),
        kicker: "The Forge Standards",
        summary:
          "Authoring guidelines, difficulty calibration, originality checks, test-case rigor, and editorial review protocols for Arithmo-Edge contributors."
      },
      {
        title: "Governance",
        route: "governance/",
        href: resolveRoute("governance/"),
        kicker: "Integrity & Oversight",
        summary:
          "Anti-cheating enforcement, dispute resolution, rating audit policies, and Olympiad Edge stewardship led by the co-founders."
      },
      {
        title: "Version Control",
        route: "version-control/",
        href: resolveRoute("version-control/"),
        kicker: "Rollout & Release Waves",
        summary:
          "Release wave changelog detailing Dec 16–19 Pure General & Mixed (#05), Dec 20 Expert & Forge #10 unlock, Dec 21–22 BdMO Warm-Up, and Mid-Jan–Mar 2027 sequential domain unlocks."
      }
    ],

    finderOptions: {
      goal: [
        { value: "all", label: "Any Goal" },
        { value: "rating", label: "Climb ELO Rating" },
        { value: "domain-mastery", label: "Domain Mastery" },
        { value: "duel", label: "1v1 Head-to-Head" },
        { value: "olympiad", label: "Mixed Olympiad" },
        { value: "title", label: "Championship / Team" }
      ],
      cadenceGroup: [
        { value: "all", label: "Any Schedule" },
        { value: "weekly", label: "Mon–Fri Weekly" },
        { value: "on-demand", label: "On-Demand 24/7" },
        { value: "periodic", label: "Periodic Sunday" },
        { value: "seasonal", label: "Sat / Seasonal" },
        { value: "annual", label: "Annual Cycle" }
      ],
      teamMode: [
        { value: "all", label: "Solo or Team" },
        { value: "solo", label: "Individual (Solo)" },
        { value: "team", label: "Team / Academy" }
      ]
    },

    generalModeSpec: {
      title: "01. General Mode — Velocity & Sequential Arena",
      entryFee: "100% Free",
      interfaceRules: [
        {
          label: "Zero-Dashboard Sequential UI",
          detail: "Questions appear strictly one-by-one with a native touch numpad and Zen Focus Mode."
        },
        {
          label: "Strict Hindsight Lock",
          detail: "Once submitted or skipped on the 1st chance, competitors cannot jump back freely to prior questions."
        },
        {
          label: "Deterministic Numeric Answers",
          detail: "Integer or exact numeric answers only — no proof uploads and no peer-hacking phase."
        },
        {
          label: "Chess-Style +30s Increment",
          detail: "Every submission adds +30 seconds to the competitor's remaining clock so server verification latency never penalizes speed."
        }
      ],
      segments: [
        {
          code: "Segment 1",
          name: "Initiate",
          maxCap: "1199 ELO",
          maxEloNumeric: 1199,
          questions: 25,
          durationMinutes: 30
        },
        {
          code: "Segment 2",
          name: "Contender",
          maxCap: "1799 ELO",
          maxEloNumeric: 1799,
          questions: 20,
          durationMinutes: 35
        },
        {
          code: "Segment 3",
          name: "Advanced",
          maxCap: "2399 ELO",
          maxEloNumeric: 2399,
          questions: 18,
          durationMinutes: 45
        },
        {
          code: "Segment 4",
          name: "Finalist",
          maxCap: "Unlimited ELO",
          maxEloNumeric: null,
          questions: 15,
          durationMinutes: 60
        }
      ],
      scoringRules: {
        firstChanceDirect: 10,
        firstChanceMcq: 5,
        overtimeDirect: 5,
        overtimeMcq: 2.5,
        wrongPenaltyPoints: 0,
        wrongOvertimeGrants: 1,
        wrongMaxAttempts: 2,
        skipOvertimeGrants: 2,
        skipMaxAttempts: 3,
        serverIncrementSeconds: 30
      },
      strikes: [
        {
          level: "Strike 1",
          penalty: "Official Warning",
          effect: "Recorded in session integrity log; zero point deduction."
        },
        {
          level: "Strike 2",
          penalty: "-2 Points Penalty",
          effect: "Immediate 2-point deduction from live contest score."
        },
        {
          level: "Strike 3",
          penalty: "Forced Submission",
          effect: "Automatic forced submission ('paper taken away') and immediate contest termination."
        }
      ],
      lifecycle: [
        {
          phase: "Registration Window",
          window: "Closes T-30s",
          detail: "Open until 30 seconds before contest start. Competitors choose Rated or Unrated entry."
        },
        {
          phase: "Live Contest & Standings",
          window: "T+0 to Finish",
          detail: "No live appeals permitted. Submissions verify server-side (+30s clock increment) and update Live Public Standings immediately."
        },
        {
          phase: "Appeal & Ambiguity Window",
          window: "T+0 to T+3h",
          detail: "3-hour post-contest window for answer-key or ambiguity challenges. Gemini/SymPy AI + HQ Team verify valid alternatives and credit ALL affected solvers retroactively."
        },
        {
          phase: "General ELO Settlement",
          window: "T+30m to T+3h",
          detail: "Isolated General ELO (starting at 200) updates gradually based on final standing and System Expectation (Arena ELO + Overall All-Rounder ELO for #01–#04, or Overall All-Rounder + Championship ELO for Mixed #05, plus last 6 performance form). Top 3 earn permanent stacking profile medals (×N)."
        }
      ]
    },

    expertModeSpec: {
      title: "02. Expert Mode — Deductive Proof Arena",
      entryFee: "100% Free",
      workspaceFeatures: [
        {
          label: "3-Column Olympiad Workspace",
          detail: "Dedicated A–Z problem navigation rail, built-in GeoGebra studio, and full LaTeX editor or handwritten proof photo upload."
        },
        {
          label: "5-Min Contract & Late-Entry 1-Min Lock",
          detail: "Registration closes 5 minutes before start to reveal the mandatory Contest Contract Page. Late entrants must read the Contract Page for 1 full minute (counting inside their active clock) before accessing problems."
        },
        {
          label: "Checkpoints & Submission Quotas (2–5)",
          detail: "Every problem requires completing mandatory intermediate Checkpoints prior to final submission. Setters configure 2 to 5 max submissions per problem with time penalties on extra attempts."
        },
        {
          label: "Codeforces-Style Resubmission",
          detail: "Competitors who uncover a mathematical flaw in an earlier accepted automated check may still resubmit their proof even if their 2–5 attempt quota is exhausted."
        },
        {
          label: "Rolling Last-6 Watermark & Upload Pause",
          detail: "Handwritten photo proofs require an ink @handle watermark checked against the competitor's Rolling Last 6 Submissions/Contests. Submissions grant +1 minute clock increment, and the timer pauses completely during photo upload."
        },
        {
          label: "5-Strike Tab-Switch Security",
          detail: "Tab switching is strictly prohibited with a 5-Strike tolerance rule protecting Olympiad-grade deductive integrity."
        }
      ],
      segments: [
        {
          code: "Segment 1",
          name: "Apprentice",
          maxCap: "1199 ELO",
          problems: 15,
          durationMinutes: 75
        },
        {
          code: "Segment 2",
          name: "Intermediate",
          maxCap: "1799 ELO",
          problems: 12,
          durationMinutes: 90
        },
        {
          code: "Segment 3",
          name: "Vanguard",
          maxCap: "2399 ELO",
          problems: 10,
          durationMinutes: 120
        },
        {
          code: "Segment 4",
          name: "Apex",
          maxCap: "Unlimited ELO",
          problems: 8,
          durationMinutes: 150
        }
      ],
      attemptDecay: [
        { attempt: "1st Submission", multiplier: "100%", factor: 1, note: "Full rubric-scaled problem value." },
        { attempt: "2nd Submission", multiplier: "50%", factor: 0.5, note: "Halved point award plus time penalty." },
        { attempt: "3rd–5th Submissions", multiplier: "33.3% (1/3)", factor: 1 / 3, note: "One-third point cap across remaining setter-configured attempts." }
      ],
      tieBreakers: [
        { rank: "Priority 1", rule: "Fewer Multi-Attempt Submissions", detail: "Competitors with fewer 2–5 multi-attempt submissions rank higher." },
        { rank: "Priority 2", rule: "Highest-Difficulty Problem Solved", detail: "Solving the highest-point (10–50 pts) problem breaks remaining ties." },
        { rank: "Priority 3", rule: "Fastest Completion Time", detail: "Earlier effective completion timestamp wins." },
        { rank: "Priority 4", rule: "Lower Current Expert ELO", detail: "Underdog priority favors the competitor with lower current Expert ELO." },
        { rank: "Priority 5", rule: "Joint Standing", detail: "Exact tie in all metrics including Expert ELO awards Joint Standing." }
      ],
      postContestPhases: [
        {
          window: "T+0 to T+6h",
          phase: "Room-Based 'Find the Flaw' Hacking",
          detail: "Competitors split into Rooms to inspect peer proofs and click 'Hack' with a short flaw explanation. Gemini + 42-Node AI Engine issues instant verdicts: Successful Hack = +5 to +20 pts for hacker (0 extra penalty for victim); Failed Hack = -5 pts deducted from hacker and +5 pts awarded to victim."
        },
        {
          window: "T+6h to T+12h",
          phase: "Server Grading & Reconciliation",
          detail: "6-hour server reconciliation pipeline finalizes ProofGrader AI + SymPy 0–7 rubric audits, Sentinel checks, and room hack adjustments toward T+12h total settlement."
        },
        {
          window: "T+0 to T+12h",
          phase: "Dual Appeal Channels & HQ Certification",
          detail: "Supports Hack Appeals (disputing AI hack verdicts) and Server/Rubric Error Appeals ('Accepted answer is wrong' or 'Alongside the accepted answer, --- is also valid'). Requires Gemini verification + HQ certification (2 officers from Tiers 1–3, or 1 officer from Tiers 4–5), crediting ALL valid solvers retroactively."
        },
        {
          window: "T+12h Settlement",
          phase: "Supreme Accountability & Isolated Expert ELO",
          detail: "Prime Sovereign (Tier 5) decisions are final; Tiers 1–4 decisions appeal to Prime Sovereigns. System audits can slash errant officers' non-monotonic HQ Merit ELO (TRK-19), while ONLY the Prime Sovereign holds authority to promote, demote, or expel HQ members. Isolated non-monotonic Expert ELO (starting at 0) updates via standing & System Expectation (Arena + Overall All-Rounder ELO for #01–#04, or Overall All-Rounder + Championship ELO for Mixed #05). Top 3 earn stacking medals (×N)."
        }
      ]
    },

    sundayMegaSpec: {
      title: "03. Sunday Mega Contest — Flagship Custom Arena & The Infinite Gauntlet",
      entryFee: "100% Free",
      cadenceNote: "Periodic Sunday Showcase (similar to Codeforces Kotlin Heroes or ICPC warm-ups; rules evolve per edition)",
      inauguralEdition: {
        name: "Sunday Mega #01: The Infinite Gauntlet",
        launchWindow: "February 2027 Full Launch",
        durationMinutes: 60,
        badge: "Gauntlet Pioneer",
        rules: [
          {
            label: "60-Minute Zero-Dashboard Speed-Run",
            detail: "Non-stop sequential speed-run with Zero Dashboard where problems stream one after another continuously."
          },
          {
            label: "42-Engine AI Unlimited Problem Stream",
            detail: "Powered by Arithmo-Edge's 42-Engine AI core generating an unlimited problem stream to stress-test AI authoring rigor against human solvers."
          },
          {
            label: "Checkpoints, Optional MCQ & Formal Proofs",
            detail: "Every problem scales points dynamically by difficulty and includes intermediate Checkpoints, optional MCQ unlocks, final numeric answers, and formal proof requirements where specified."
          },
          {
            label: "Max 3 Attempts & Point-of-No-Return Skip",
            detail: "Competitors get up to 3 submission attempts per problem (immediate retry on wrong answer). Skipping is permitted on sight, but permanently locks that problem (never revisitable)."
          }
        ]
      },
      customRulesAndSafeguards: [
        {
          label: "Setter-Controlled Custom Rules",
          detail: "Problem setters customize point scales, checkpoint weights, ELO rating boundaries (solvers above the cap automatically play Unrated; eligible solvers may toggle Rated/Unrated), and optional 3 to 6 hour post-contest room-based Hacking."
        },
        {
          label: "Immutable Core Safeguards",
          detail: "Anti-cheat telemetry, tab-switch strike enforcement, Rolling Last-6 handwriting watermarks, and submission clock increments always remain locked and active regardless of edition rules."
        },
        {
          label: "5-Min Contract & 1-Min Late Lock",
          detail: "Registration closes 5 minutes before start to display the edition's custom Contract Page. Latecomers must read the Contract Page for at least 1 full minute (counted inside their active clock) before unlocking problem #1."
        },
        {
          label: "Championship ELO + 0.075× All-Rounder Weight",
          detail: "System Expectation uses Overall All-Rounder ELO + Championship ELO. Results update non-monotonic TRK-17 Championship ELO (Seed 0 with 500-baseline provisional calibration for first 6 contests) and contribute 0.075× weight into TRK-16 Overall All-Rounder ELO. Top 3 earn GitHub-style stacking medals (e.g. Sunday Mega Champion (1st) ×4)."
        }
      ],
      auditPipeline: [
        {
          stage: "Stage 1",
          name: "Authoring + Backup (Total + 1)",
          detail: "The setter authors Total + 1 problems, creating 1 extra backup problem beyond the planned live count."
        },
        {
          stage: "Stage 2",
          name: "Gemini AI Audit & Auto-Fix",
          detail: "Gemini audits first: minor numerical or solution flaws are auto-fixed rather than discarded. Fundamentally invalid problems are dropped and slightly reduce the setter's non-monotonic Contribution ELO (TRK-18) or HQ Merit ELO (TRK-19). If no problem is dropped, the backup problem is automatically included."
        },
        {
          stage: "Stage 3",
          name: "Independent HQ Human Audit",
          detail: "Independent HQ human auditors verify clarity, check mathematical soundness, and test-solve the surviving set."
        },
        {
          stage: "Stage 4",
          name: "Final Tier 4 / Tier 5 Ratification",
          detail: "Final sign-off by Tier 4 (Chief Arbiter) or Tier 5 (Prime Sovereign) locks and publishes the Sunday Mega edition."
        }
      ]
    },

    rankedDuelSpec: {
      title: "04. Ranked Arena Duel — Global Multiplayer Pool",
      durations: [1, 5, 15, 30, 60, 120],
      playerRange: { min: 2, max: 10 },
      prePaidOffer: "50 free duels/month until paid tiers activate",
      joiningPolicy: "Joining anyone else's duel is 100% Free & Unlimited. Quota applies ONLY to the challenge creator/host.",
      coreMechanics: [
        {
          label: "2–10 Player Pool & 60s Mirror Fallback",
          detail: "Real-time global pool matchmaking supports 2 to 10 players across 1, 5, 15, 30, 60, or 120 minutes. If no human matches within 60 seconds in the 1v1 pool, stealth ELO-mirror cadence fallback engages."
        },
        {
          label: "Unlimited Unseen & 42-Engine AI Stream",
          detail: "Continuous infinite problem stream sourced strictly from unseen past contests (rounds none of the participants ever joined or solved even in Virtual Practice) plus unlimited original problems from Arithmo-Edge's 42-Engine AI core."
        },
        {
          label: "Dynamic Scoring (+5 to +50 pts) & Zero Penalty",
          detail: "Correct answers award +5 to +50 points scaled by difficulty. Wrong answers incur zero negative points, while wrong-attempt counts are tracked for tie-breaking."
        },
        {
          label: "3-Level Tie-Breaker & Hard Anti-Farming Rule",
          detail: "Ties resolve via (1) Fewer wrong submissions, (2) Faster completion speed, and (3) Lower current ELO rating (underdog priority). Custom problem ELO can NEVER be set below the host's own live ELO."
        }
      ],
      tiers: [
        {
          id: "free",
          name: "Free",
          price: "$0",
          rankedQuota: "5 lifetime duels",
          urlQuota: "5 direct challenges/month",
          eloWindow: "±100 ELO matchmaking",
          questionControl: "Default infinite stream",
          overtimeToggle: false,
          customEloControl: false,
          maxPlayers: 2,
          summary: "5 lifetime hosted duels (±100 ELO range, default infinite stream). Joining others is always free."
        },
        {
          id: "plus",
          name: "Plus",
          price: "$2.99/mo",
          rankedQuota: "5 daily duels",
          urlQuota: "Expanded monthly challenges",
          eloWindow: "Configurable pool range",
          questionControl: "Custom count (10 / 15 / 20)",
          overtimeToggle: true,
          customEloControl: false,
          maxPlayers: 4,
          summary: "5 daily hosted duels with custom question count (10, 15, or 20) and Overtime Loop toggle."
        },
        {
          id: "pro",
          name: "Pro",
          price: "$5.99/mo",
          rankedQuota: "20 daily duels",
          urlQuota: "High-volume rival challenges",
          eloWindow: "Custom floor >= Host ELO",
          questionControl: "Custom count (5–50)",
          overtimeToggle: true,
          customEloControl: true,
          maxPlayers: 6,
          summary: "20 daily hosted duels with custom question count (5–50), Overtime Loop, and custom problem ELO floor (>= host's own ELO)."
        },
        {
          id: "singularity",
          name: "Singularity",
          price: "$12.99/mo",
          rankedQuota: "Unlimited duels & 10-player rooms",
          urlQuota: "Unlimited private 10-player rooms",
          eloWindow: "Full forensic floor (>= Host ELO)",
          questionControl: "Full forensic difficulty & topic control",
          overtimeToggle: true,
          customEloControl: true,
          maxPlayers: 10,
          summary: "Unlimited hosted duels and 10-player rooms with full forensic difficulty and topic control."
        }
      ],
      paygPacks: [
        {
          id: "duelist-5",
          name: "Duelist 5-Pack",
          price: "$0.99",
          rule: "Zero expiration — adds 5 host duel/challenge credits to your Arithmo Wallet."
        },
        {
          id: "modifier-pass",
          name: "Custom Arena Modifier Pass",
          price: "$0.29/match",
          rule: "Unlocks custom question count, Overtime Loop, and difficulty floor controls for a single match."
        },
        {
          id: "day-room-pass",
          name: "24-Hour Unlimited Arena & 10-Player Room Pass",
          price: "$1.99",
          rule: "24 hours of unlimited hosted arena matches and full 10-player room capacity."
        }
      ]
    },

    urlRivalSpec: {
      title: "05. URL Direct Rival Challenge — Private Link & @Handle Rooms",
      durations: [1, 5, 15, 30, 60, 120],
      playerRange: { min: 2, max: 10 },
      inviteValidityMinutes: 15,
      coreMechanics: [
        {
          label: "15-Min Invite Link & Zero Deduction on Expiry",
          detail: "Host generates a private shareable URL or direct @handle invite valid for 15 minutes. If rivals do not join within 15 minutes, the link expires automatically and zero quota or tokens are deducted from the host."
        },
        {
          label: "Private Room Mechanics (2–10 Friends, 1–120 Mins)",
          detail: "Once accepted, the room runs the same unseen past contest + 42-Engine AI stream, +5 to +50 difficulty-scaled scoring, zero negative marks, and 3-level tie-breaker across 1, 5, 15, 30, 60, or 120 minutes."
        },
        {
          label: "Unrated Default + Mutual-Consent Rated Option",
          detail: "Challenges default to Unrated for friendly sparring, with an optional Rated mode available only if all participating rivals explicitly consent (monitored by anti-collusion telemetry)."
        },
        {
          label: "Host Quotas, Anti-Farming & PAYG Passes",
          detail: "Joining a friend's invite is always free. Once paid tiers launch, Free ($0) includes 5 direct challenges/month, scaling through Plus, Pro, and Singularity, plus Arithmo Wallet PAYG passes."
        }
      ],
      paygPacks: [
        {
          id: "duelist-5",
          name: "Duelist 5-Pack",
          price: "$0.99",
          rule: "Zero expiration — adds 5 private rival challenge host credits in Arithmo Wallet."
        },
        {
          id: "day-room-pass",
          name: "24-Hour Room Pass",
          price: "$1.99",
          rule: "24 hours of unlimited private challenge hosting and 10-player room capacity."
        },
        {
          id: "extended-link",
          name: "Extended 1-Hour Invite Link Pass",
          price: "PAYG Token",
          rule: "Extends private invite link acceptance window from 15 minutes to 1 full hour (zero deduction if unaccepted)."
        }
      ]
    },

    shadowBotSpec: {
      title: "06. Shadow Bot Gauntlet — 12 Calibrated AI Personas (0–3200+ ELO)",
      coreMechanics: [
        {
          label: "Ranked Arena Duel vs AI Ruleset",
          detail: "Located inside the 3-Button Arena Contest Tab across all 5 Core Arenas (#01–#05). Runs Ranked Arena Duel rules (1, 5, 15, 30, 60, or 120 minute durations, infinite unseen + 42-Engine AI problem stream, +5 to +50 dynamic points, zero negative marks, and 3-level tie-breaker) against calibrated AI Shadow Bots."
        },
        {
          label: "0–3200+ ELO Dial & Anti-Farming Rated Shield",
          detail: "Dial any bot rating from 0 to 3200+ ELO. Selecting a bot strictly below your Live Arena ELO forcibly locks the match to Unrated to block rating farming. Selecting a bot at or above your Live Arena ELO defaults to 100% Rated (updating that domain's General ELO), with an optional Unrated practice toggle."
        },
        {
          label: "12 Human-Like Cadence & Mastery Personas",
          detail: "Each persona models authentic human solve cadences from 42 seconds (Spark BOT) down to 7 seconds (Apex BOT), paired with calibrated theorem mastery from modular warm-ups to Putnam & RMM Gold synthesis."
        },
        {
          label: "Host Plan Bands & PAYG Wallet Passes",
          detail: "Free ($0.00/mo) and Plus ($2.99/mo) restrict target bots to ±200 ELO of your Live ELO unless unlocked via the Apex Unbounded Bot Unlock Pass ($1.49 / 24h), while Pro ($5.99/mo) and Singularity ($12.99/mo) include Unbounded 0–3200+ targeting."
        }
      ],
      personas: [
        { num: "01", id: "Bot #01 · Spark BOT", band: "0–499", minElo: 0, maxElo: 499, exampleElo: 380, cadence: "42s", mastery: "Foundational arithmetic & modular warm-ups" },
        { num: "02", id: "Bot #02 · Novice BOT", band: "500–899", minElo: 500, maxElo: 899, exampleElo: 740, cadence: "36s", mastery: "Elementary prime patterns, linear systems & angle chasing" },
        { num: "03", id: "Bot #03 · Scout BOT", band: "900–1199", minElo: 900, maxElo: 1199, exampleElo: 1080, cadence: "31s", mastery: "Binomial identities, chord geometry & modular orders" },
        { num: "04", id: "Bot #04 · Tactician BOT", band: "1200–1399", minElo: 1200, maxElo: 1399, exampleElo: 1310, cadence: "27s", mastery: "Pigeonhole bounds, Ceva ratios & polynomial roots" },
        { num: "05", id: "Bot #05 · Striker BOT", band: "1400–1599", minElo: 1400, maxElo: 1599, exampleElo: 1520, cadence: "23s", mastery: "Cyclic quadrilaterals, AM-GM equality & Chinese Remainder Theorem" },
        { num: "06", id: "Bot #06 · Strategist BOT", band: "1600–1799", minElo: 1600, maxElo: 1799, exampleElo: 1715, cadence: "20s", mastery: "Radical axes, recurrences & extremal set arguments" },
        { num: "07", id: "Bot #07 · Vector BOT", band: "1800–1999", minElo: 1800, maxElo: 1999, exampleElo: 1905, cadence: "18s", mastery: "Homothety, functional equations & bipartite matching" },
        { num: "08", id: "Bot #08 · Sentinel BOT", band: "2000–2199", minElo: 2000, maxElo: 2199, exampleElo: 2110, cadence: "15s", mastery: "Circle inversion, Cauchy-Schwarz bounds & generating functions" },
        { num: "09", id: "Bot #09 · Overlord BOT", band: "2200–2399", minElo: 2200, maxElo: 2399, exampleElo: 2315, cadence: "13s", mastery: "Vieta jumping, barycentric coordinates & Ramsey bounds" },
        { num: "10", id: "Bot #10 · Archon BOT", band: "2400–2699", minElo: 2400, maxElo: 2699, exampleElo: 2560, cadence: "11s", mastery: "Projective harmonic bundles & Galois roots (IMO Gold simulation)" },
        { num: "11", id: "Bot #11 · Vanguard BOT", band: "2700–2999", minElo: 2700, maxElo: 2999, exampleElo: 2885, cadence: "9s", mastery: "Mixtilinear inversion, Turan extremals & Riemann bounds" },
        { num: "12", id: "Bot #12 · Apex BOT", band: "3000+", minElo: 3000, maxElo: 9999, exampleElo: 3140, cadence: "7s", mastery: "Omni-Olympiad synthesis, Putnam & RMM Gold ceiling calibration" }
      ],
      tiers: [
        { id: "free", name: "Free", price: "$0.00/mo", monthlyQuota: "10 matches/month", rateCap: "1 daily cap", bandRule: "±200 ELO band", unbounded: false },
        { id: "plus", name: "Plus", price: "$2.99/mo", monthlyQuota: "20 matches/month", rateCap: "2 daily cap", bandRule: "±200 ELO band", unbounded: false },
        { id: "pro", name: "Pro", price: "$5.99/mo", monthlyQuota: "50 matches/month", rateCap: "3 daily cap", bandRule: "Unbounded 0–3200+", unbounded: true },
        { id: "singularity", name: "Singularity", price: "$12.99/mo", monthlyQuota: "150 matches/month", rateCap: "2 hourly cap", bandRule: "Unbounded 0–3200+", unbounded: true }
      ],
      paygPacks: [
        {
          id: "sparring-pack",
          name: "Bot Sparring Packs",
          price: "10 / 25 / 50 Matches from $0.99",
          rule: "Adds banked Shadow Bot match credits directly to your Arithmo Wallet."
        },
        {
          id: "apex-unbounded",
          name: "Apex Unbounded Bot Unlock Pass",
          price: "$1.49 / 24h",
          rule: "Unlocks Unbounded 0–3200+ ELO bot targeting for 24 hours for Free and Plus users."
        },
        {
          id: "domain-marathon",
          name: "Domain-Specific Bot Marathon Pass",
          price: "$1.99 / 3 days per domain",
          rule: "3 days of dedicated Shadow Bot training marathons within a chosen mathematical domain."
        }
      ]
    },

    championshipsSpec: {
      title: "07. National & Seasonal Championships — BdMO Warm-Up & Championship ELO",
      inauguralEvent: {
        name: "BdMO Warm-Up Championship",
        dates: "December 21–22, 2026",
        entryFee: "100% Free",
        badge: "BdMO Vanguard"
      },
      categories: [
        {
          id: "primary",
          name: "Primary Category (Grades 3–5)",
          durationMinutes: 60,
          problems: 8,
          modeLabel: "100% Auto-Graded Pure Integer Input (Numeric Only)",
          uploadGrace: "Not applicable (Pure Integer)",
          detail: "Standalone contest room for Grades 3–5 using pure integer numeric entry with instant automated grading."
        },
        {
          id: "junior",
          name: "Junior Category (Grades 6–8)",
          durationMinutes: 75,
          problems: 8,
          modeLabel: "Dual-Mode Risk-Reward (10 pts Direct Numeric vs 5 pts 4-Option MCQ)",
          uploadGrace: "Not applicable (Dual-Mode Numeric / MCQ)",
          detail: "Solvers earn 10 pts for a direct numeric answer or 5 pts after locking the numeric box to unlock 4 MCQ options."
        },
        {
          id: "secondary",
          name: "Secondary Category (Grades 9–10)",
          durationMinutes: 100,
          problems: 6,
          modeLabel: "Hybrid Checkpoints (5 pts Numeric vs 3 pts MCQ) + Handwritten Proof Upload",
          uploadGrace: "2-Minute Upload Grace Window",
          detail: "Combines Hybrid Checkpoints (5 pts numeric vs 3 pts MCQ) with handwritten ink @handle watermarked proof uploads and a 2-Minute Upload Grace Window."
        },
        {
          id: "higher-secondary",
          name: "Higher Secondary Category (Grades 11–12)",
          durationMinutes: 120,
          problems: 6,
          modeLabel: "Hybrid Checkpoints (5 pts Numeric vs 3 pts MCQ) + Handwritten Proof Upload",
          uploadGrace: "2-Minute Upload Grace Window",
          detail: "Full Olympiad-grade Secondary/Higher Secondary model pairing Hybrid Checkpoints (5 pts numeric vs 3 pts MCQ) with ink @handle watermarked proof uploads and a 2-Minute Upload Grace Window."
        }
      ],
      integrityAndAwards: [
        {
          label: "Saturday Seasonal Window & Free Entry",
          detail: "Scheduled on non-weekly Saturday seasonal or corporate-sponsored flagship dates rather than routine weekly slots. 100% Free entry for all students with Expert-grade Olympiad rigor."
        },
        {
          label: "100% Human-Authored & QPRT-4 Anti-Cheat",
          detail: "Every problem is 100% human-authored and protected by QPRT-4 Anti-Cheat: per-handle problem shuffling, hidden problem code P4A, tab-switch lock, and Rolling Last-6 handwriting watermark verification."
        },
        {
          label: "'All Papers Passed' Settlement Gate",
          detail: "Official Championship ELO updates ONLY after every submitted script and post-contest appeal clears the 'All Papers Passed' verification gate."
        },
        {
          label: "Top-10 Medals, Printable Certificates & Badges",
          detail: "Unlike regular arenas (Top 3 medals only, no printable certificates), Championships award both permanent stacking profile medals (×N) and verified printable digital certificates to the Top 10 finishers per category, plus BdMO Vanguard badges."
        }
      ],
      calibrationCurve: [
        { step: "Pre-Round", elo: 0, label: "Pre-Round: 0 (500 Provisional Base)", note: "Actual Championship ELO starting seed is 0 while backend applies Codeforces-style 500-baseline provisional calibration for the first 6 contests." },
        { step: "Contest #1", elo: 118, label: "Contest #1: 118", note: "Initial provisional climb (+118) after clearing All Papers Passed gate." },
        { step: "Contest #2", elo: 245, label: "Contest #2: 245", note: "Progressive climb during the 6-contest 500-baseline provisional calibration window." },
        { step: "Contest #3", elo: 362, label: "Contest #3: 362", note: "Mid-cycle provisional calibration across Championship standings." },
        { step: "Contest #4", elo: 448, label: "Contest #4: 448", note: "Approaching completion of the 500-baseline provisional calibration threshold." },
        { step: "Contest #6", elo: 564, label: "Contest #6: 564 Calibrated", note: "Crossed 500+ & completed 6 contests (reverting to standard deltas); contributes +42.3 pts (0.075 × 564) into TRK-16 Overall All-Rounder ELO." }
      ]
    },

    academyClashesSpec: {
      title: "08. Inter-Academy Clashes — Portal #09 Team Lockout & 20th Academy ELO",
      portalAndIdentity: [
        {
          label: "Portal #09 (Arithmo Academy Arena) & KYB",
          detail: "Official institutional battles between schools, colleges, university guilds, and Olympiad academies hosted inside Portal #09 after clearing Pop-Up KYB Verification."
        },
        {
          label: "Dual-Handle Isolation (@username vs @username-academyname)",
          detail: "Dual-handle routing isolates institutional competition: @username holds personal arena ELOs, while @username-academyname ensures academy drills never pollute personal arena ELOs."
        }
      ],
      clashFormats: [
        {
          id: "direct-academy-duel",
          name: "Format 01 · Direct Academy Duel Challenge",
          cadence: "Admin-Initiated Head-to-Head",
          rule: "An academy admin sends a direct challenge link to a rival academy for a head-to-head institutional duel between verified squads."
        },
        {
          id: "scheduled-group-lockout",
          name: "Format 02 · Scheduled Group Clash (Fastest First-Solve Lockout)",
          cadence: "Concurrent Multi-Academy Lockout",
          rule: "Multiple academies compete simultaneously on an identical problem set. Whoever submits the fastest accurate 1st-attempt solution claims the points for their academy and locks out all rival teams from scoring on that problem. Every problem includes mandatory Checkpoints with MCQ options."
        }
      ],
      divisions: [
        {
          id: "rising-guild",
          name: "Segment 1 — Rising Guild",
          capValue: 5499,
          capLabel: "Max Cap 5,499 Academy ELO",
          problems: 12,
          durationMinutes: 45,
          detail: "No lower floor. Entry-to-intermediate schools and newly formed Olympiad circles competing up to 5,499 Group Academy ELO."
        },
        {
          id: "premier-league",
          name: "Segment 2 — Premier League",
          capValue: 8999,
          capLabel: "Max Cap 8,999 Academy ELO",
          problems: 15,
          durationMinutes: 60,
          detail: "No lower floor. High-performing institutional squads up to 8,999 Group Academy ELO across a 15-problem lockout sprint."
        },
        {
          id: "sovereign-citadel",
          name: "Segment 3 — Sovereign Citadel",
          capValue: null,
          capLabel: "Unlimited Academy ELO",
          problems: 18,
          durationMinutes: 90,
          detail: "No lower floor and no upper ceiling. Premier university guilds and national training academies competing over 18 problems in 90 minutes."
        }
      ],
      eloSystem: [
        {
          label: "Group Academy ELO (Institutional Tier Rating)",
          formula: "Avg(Top 50% Roster All-Rounder ELO) + Academy Group Clash ELO + Sum(Top 3 Members' All-Rounder ELO)",
          detail: "Determines division placement across Rising Guild (<= 5,499), Premier League (<= 8,999), and Sovereign Citadel (Unlimited)."
        },
        {
          label: "Member Academy ELO (Individual Institutional Rating)",
          formula: "0.075× -> TRK-16 Overall All-Rounder ELO (Active Membership Only)",
          detail: "Non-monotonic individual rating earned from institutional clash performance. Contributes 0.075× weight directly into TRK-16 Overall All-Rounder ELO ONLY while academy membership is active, and freezes immediately upon leaving or removal (zero Contribution ELO spillover)."
        }
      ],
      settingAndTickets: [
        {
          label: "Mode 1 · Custom Host Setting ($2.00 Fee — Primarily Saturdays)",
          detail: "A host academy group or single admin pays $2.00 to author custom clash problems (strict COI lock prevents the setter from competing in that clash)."
        },
        {
          label: "Mode 2 · HQ Official Problem Set",
          detail: "Authored and audited directly by Arithmo-Edge HQ for impartial institutional benchmarking across multi-academy clashing brackets."
        },
        {
          label: "B2B Entry Tickets (General & Premium)",
          detail: "Academy General ($29.99/mo) and Academy Premium ($49.99/mo) pay $4.99 per Clash Ticket (or $19.99 for a 5-Clash Bundle)."
        },
        {
          label: "Supreme & Enterprise Included Free",
          detail: "Academy Supreme ($79.99/mo) and Enterprise subscriptions receive All Clashes Included Free with zero per-clash ticket charges."
        }
      ],
      internalContestsAndArchive: [
        {
          label: "Free Internal Academy Assessment Contests",
          detail: "Every academy can host free internal assessment contests for its own members. The mentor/admin authors problems, sets checkpoint values, and defines answer keys while members compete under Expert Mode rules."
        },
        {
          label: "Dual-Rating Settlement (Member Academy + Overall All-Rounder)",
          detail: "Internal contests award 2 non-monotonic ratings simultaneously: (1) Member Academy ELO (TRK-20, active-only 0.075× weight) and (2) Overall All-Rounder ELO (TRK-16, RMS Seed 240.00)."
        },
        {
          label: "Automatic Portal #13 (Arithmo Database) Ingestion",
          detail: "All internal academy problems automatically flow into Arithmo Database (Portal #13) after contest completion."
        },
        {
          label: "Adaptation Safeguard (Never Copied Verbatim)",
          detail: "Archived internal problems ingested into Portal #13 may later be adapted structurally into public arena rounds, never copied verbatim."
        }
      ]
    },

    worldCupSpec: {
      title: "09. Annual World Cup — Top 128 Global Elimination Championship",
      qualificationAndAwards: [
        {
          label: "Top 128 Global All-Rounder Seeding (100% Free)",
          detail: "At the end of the competitive year, the Top 128 solvers on the TRK-16 Overall All-Rounder ELO leaderboard (240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2)/5) + 0.075 × (Championship_ELO + Active_Member_Academy_ELO)) automatically qualify with 100% Free entry."
        },
        {
          label: "Zero-Segment Open Championship Field",
          detail: "No rating segments or divisions exist inside the Annual World Cup—all 128 elite competitors battle head-to-head in one unified open elimination bracket."
        },
        {
          label: "Direct Overall All-Rounder ELO Feedback",
          detail: "Every ELO gain or adjustment earned during World Cup rounds feeds directly into the competitor's Overall All-Rounder ELO."
        },
        {
          label: "World Cup Finalist Medal & Top-8 Certificates",
          detail: "All 128 qualifiers permanently unlock the World Cup Finalist medal in Achievements. Top 8 Quarter-Finalists additionally earn verified printable digital certificates and stacking podium medals (×N)."
        }
      ],
      eliminationStages: [
        {
          round: 1,
          code: "Round 1",
          name: "Round 1 (Round of 128)",
          entrants: 128,
          advancing: 64,
          eliminated: 64,
          advancementText: "Top 64 advance",
          difficultyNote: "Opening Championship Baseline — Dynamic problem set & time limit",
          rewardMilestone: "World Cup Finalist Medal unlocked by all 128 entrants"
        },
        {
          round: 2,
          code: "Round 2",
          name: "Round 2 (Round of 64)",
          entrants: 64,
          advancing: 32,
          eliminated: 32,
          advancementText: "Top 32 advance",
          difficultyNote: "Escalated Olympiad Synthesis — Expanded difficulty & time allocation",
          rewardMilestone: "Top 64 Survivor Standing"
        },
        {
          round: 3,
          code: "Round 3",
          name: "Round 3 (Round of 32)",
          entrants: 32,
          advancing: 16,
          eliminated: 16,
          advancementText: "Top 16 advance",
          difficultyNote: "Pre-Quarterfinal Deep Proof Escalation — Higher proof weight & hacking pressure",
          rewardMilestone: "Top 32 Survivor Standing"
        },
        {
          round: 4,
          code: "Round 4",
          name: "Round 4 (Round of 16)",
          entrants: 16,
          advancing: 8,
          eliminated: 8,
          advancementText: "Top 8 advance (Quarter-Finalists)",
          difficultyNote: "Quarter-Final Qualification Gate — Extreme multi-lemma Olympiad problems",
          rewardMilestone: "Top-8 Verified Printable Digital Certificates + Stacking Podium Medals (×N) Unlocked"
        },
        {
          round: 5,
          code: "Round 5",
          name: "Round 5 (Semifinal of 8)",
          entrants: 8,
          advancing: 4,
          eliminated: 4,
          advancementText: "Top 4 advance",
          difficultyNote: "Semifinal Extreme Gauntlet — Maximum time scale & formal verification rigor",
          rewardMilestone: "Top-8 Printable Certificate + Semifinalist Distinction"
        },
        {
          round: 6,
          code: "Round 6",
          name: "Round 6 (Grand Final of 4)",
          entrants: 4,
          advancing: 1,
          eliminated: 3,
          advancementText: "Crowned World Cup Champion & Podium",
          difficultyNote: "Unprecedented Final 4 Escalation — Peak Olympiad difficulty, overtime & peer hacking",
          rewardMilestone: "Annual World Cup Champion Crown, Podium Medals (×N) & Verified Printable Certificate"
        }
      ],
      hybridMechanics: [
        {
          label: "Mandatory Checkpoints",
          detail: "Every World Cup problem enforces structured Checkpoints patterned after Expert Mode rigor before full proof lock-in."
        },
        {
          label: "Formal Proof Submissions (LaTeX / Rolling Last-6 Ink)",
          detail: "Competitors submit full deductive proofs either natively in LaTeX or via Rolling Last-6 ink @handle watermarked handwritten script photos."
        },
        {
          label: "Second-Chance Overtime Loops",
          detail: "Targeted Second-Chance Overtime Loops allow disciplined proof refinement and error recovery on near-threshold scripts."
        },
        {
          label: "Room-Based Peer Hacking (Find the Flaw)",
          detail: "Post-round room-based Peer Hacking lets qualifiers audit rival proofs and expose logical flaws before final elimination cutoffs lock."
        }
      ]
    },

    hackingSpec: {
      title: "Hacking (Find the Flaw) & Supreme Appeals Protocol",
      applicability: [
        {
          mode: "Expert Mode",
          status: "Active (Mandatory)",
          window: "6-Hour Room Window (T+0 to T+6h)",
          detail: "Mandatory 6-hour post-contest room-based peer hacking phase preceding the 6-hour Server Reconciliation Phase."
        },
        {
          mode: "Annual World Cup",
          status: "Active (Mandatory)",
          window: "Post-Round Elimination Window",
          detail: "Mandatory post-round room hacking across all progressive halving elimination stages (128 -> Final 4)."
        },
        {
          mode: "Sunday Mega Contests",
          status: "Optional Setter Toggle",
          window: "3 to 6 Hours (If Enabled)",
          detail: "Enabled or disabled per edition by the problem setter; when active, runs for 3 to 6 hours as configured."
        },
        {
          mode: "General Mode",
          status: "Not Active (Zero Hacking)",
          window: "3-Hour Answer-Key Appeal Only",
          detail: "Pure numeric speed-run with zero peer hacking; relies solely on a 3-hour post-contest Answer-Key Appeal window."
        }
      ],
      roomAndAiWorkflow: [
        {
          label: "T+0 Hacking Room Partitioning",
          detail: "Immediately after the contest ends (T+0), competitors are partitioned into smaller Hacking Rooms to inspect peers' proofs and solutions—significantly reducing server AI processing bottlenecks."
        },
        {
          label: "'Hack' Button & Flaw Submission Box",
          detail: "Clicking the Hack button next to a peer's proof opens a concise flaw or counterexample submission box targeting a specific logical gap."
        },
        {
          label: "Gemini + 42-Node AI Instant Verdict",
          detail: "Gemini combined with Arithmo-Edge's 42-Node AI Engine evaluates the submitted claim immediately and returns an instant verdict (Successful Hack or Unsuccessful Hack)."
        },
        {
          label: "T+6h -> T+12h Server Reconciliation",
          detail: "In Expert Mode, the 6-hour Hacking Phase (T+0 to T+6h) transitions into a 6-hour Server Reconciliation Phase (T+6h to T+12h) to finalize proofs, hacks, and dual-track appeals."
        }
      ],
      payoffMatrix: [
        {
          outcome: "Successful Hack",
          hackerDelta: "+5 to +20 bonus points (per problem setter weight)",
          victimDelta: "Problem score drops to 0 points (no extra negative penalty)",
          rule: "Invalidates the targeted peer proof on that specific problem while awarding the configured setter bonus to the hacker."
        },
        {
          outcome: "Failed / Unsuccessful Hack",
          hackerDelta: "-5 points deducted from Hacker's total score",
          victimDelta: "+5 point bonus transferred directly to Victim",
          rule: "Enforces disciplined hack targeting through direct asymmetric point transfer from the challenger to the defender."
        }
      ],
      appealTracksAndQuorum: [
        {
          label: "Track 1 · Hack Appeal (T+0 to T+12h)",
          detail: "Filed across the full 12-hour window either by a Hacker whose valid hack was rejected by the AI, or by a Victim whose valid proof was wrongly marked as hacked."
        },
        {
          label: "Track 2 · Server / Rubric Error Appeal",
          detail: "Features two explicit action buttons: 'Accepted answer is wrong' or 'Alongside the accepted answer, \"---\" is also valid'."
        },
        {
          label: "Secondary Gemini AI + HQ Certification Quorum",
          detail: "Every appeal undergoes secondary Gemini AI verification followed by HQ Certification: Tiers 1–3 require 2 HQ officers to certify; Tiers 4–5 require 1 HQ officer."
        },
        {
          label: "Retroactive Global Credit & Prime Sovereign Review",
          detail: "When a Server/Rubric Error Appeal is upheld, ALL competitors who submitted that valid answer/proof receive full retroactive points. Tier 5 (Prime Sovereign) rulings are final; Tiers 1–4 rulings can be appealed to Prime Sovereigns, exposing negligent/biased officers to HQ ELO loss, Tier demotion, or permanent expulsion."
        }
      ],
      hqTiers: [
        { tier: "Tier 1", title: "Core Sentinel", quorum: 2, appealableToSovereign: true },
        { tier: "Tier 2", title: "Problem Architect", quorum: 2, appealableToSovereign: true },
        { tier: "Tier 3", title: "Round Coordinator", quorum: 2, appealableToSovereign: true },
        { tier: "Tier 4", title: "Chief Arbiter", quorum: 1, appealableToSovereign: true },
        { tier: "Tier 5", title: "Prime Sovereign", quorum: 1, appealableToSovereign: false }
      ]
    },

    problemSettingSpec: {
      title: "Problem Setting & Portal #10 Arithmo Forge Standards",
      pathways: [
        {
          id: "merit-custom",
          tag: "Pathway 01 · Merit-Unlocked",
          name: "Merit-Unlocked Non-HQ Custom Setter",
          requirement: "1500+ Overall All-Rounder ELO (TRK-16) & 6 Clean Rated Matches",
          detail: "Requires 1500+ TRK-16 Overall All-Rounder ELO (RMS Seed 240.00 + Weighted 70/30 Arenas + 0.075 × (Championship + Active Member Academy)) AND 6 consecutive clean rated matches with zero anti-cheat flags—no invitation needed. Hosting a standalone custom contest uses the $2.49 Forge Contest Host Token."
        },
        {
          id: "guest-setter",
          tag: "Pathway 02 · Direct Invitation",
          name: "Invited Guest Setter",
          requirement: "Invited by Tier 4 (Chief Arbiter) or Tier 5 (Prime Sovereign)",
          detail: "Selected directly by Tier 4 Chief Arbiters or Tier 5 Prime Sovereigns to contribute signature problems for special showcase rounds or seasonal championships."
        },
        {
          id: "hq-officers",
          tag: "Pathway 03 · Internal HQ",
          name: "Internal HQ Officers (Tiers 1 & 2)",
          requirement: "Core Sentinel & Problem Architect Roles",
          detail: "Tier 1 (Core Sentinel) drafts problems and blind test-solves; Tier 2 (Problem Architect) calibrates difficulty, point weights (10–50 pts), and official proof editorials."
        },
        {
          id: "academy-mentors",
          tag: "Pathway 04 · Portal #09 Mentors",
          name: "Academy Admins & Mentors (Portal #09)",
          requirement: "Free Internal Contests · $2.00 Clash Setting",
          detail: "Author free internal academy assessment contests (auto-ingesting into Arithmo Database Portal #13 for later structural adaptation, never verbatim copying), or pay $2.00 to set custom Saturday Inter-Academy Clash problems."
        }
      ],
      controlsAndCoi: [
        {
          label: "Per-Problem Authoring Controls",
          detail: "Set point weights (10–50 pts in Expert Mode), mandatory intermediate Checkpoints and checkpoint values, optional MCQ unlocks, formal proof requirements, max submission attempts (2–5), and post-contest Hacking toggles (3–6h in Sunday Mega, +5 to +20 hack weights)."
        },
        {
          label: "Hardware-Isolated Conflict-of-Interest (COI) Lock",
          detail: "Any author, tester, or auditor involved in a round is automatically blocked from competing in that round via Cloudflare Worker token isolation, serving instead as a non-competing judge or appeal reviewer."
        },
        {
          label: "Contribution ELO (TRK-18 · Non-Monotonic)",
          detail: "Regular non-HQ members earn non-monotonic TRK-18 Contribution ELO (mutually exclusive with TRK-19 HQ Merit ELO)—increasing on valid authoring, audits, and valid post-contest 'Find the Flaw' hacks while decreasing on failed hacks or dropped problems without triggering Blackhole flags—unlocking wallet credits at +50, +100, +250, and +500 milestones, plus HQ Tier 1 eligibility at +200."
        },
        {
          label: "Dynamic HQ Merit ELO (TRK-19 · Non-Monotonic)",
          detail: "Internal HQ staff hold non-monotonic TRK-19 HQ Merit ELO (Seed 100, mutually exclusive with TRK-18) for authored rounds, blind test-solves, and high-reliability editorial audits, subject to system slashes for poor problem-setting or abuse of power."
        }
      ],
      validationPillars: [
        {
          pillar: "Pillar 01",
          name: "PlagioGuard",
          threshold: ">75% Structural Similarity Block",
          detail: "Automatically scans and blocks drafts exceeding >75% structural similarity against AoPS threads and historical Olympiad archives."
        },
        {
          pillar: "Pillar 02",
          name: "AdversarialRedTeam AI",
          threshold: "Edge Cases (n=0, p=2, Degenerate Bounds)",
          detail: "Systematically attacks edge cases such as n=0, p=2, and degenerate boundary geometries to expose logical loopholes or missing constraints."
        },
        {
          pillar: "Pillar 03",
          name: "SymPy Veritas",
          threshold: "Deterministic Symbolic Execution",
          detail: "Verifies official solutions, algebraic identities, and alternative solving paths through deterministic symbolic computation."
        },
        {
          pillar: "Pillar 04",
          name: "DifficultyCalibrator",
          threshold: "Segment Mapping (<=1199, <=1799, <=2399, Unlimited)",
          detail: "Maps calibrated problem complexity accurately onto the platform's 4 Codeforces-Div style rating segment caps."
        },
        {
          pillar: "Pillar 05",
          name: "Legal Originality Attestation",
          threshold: "Cryptographic Author Signature",
          detail: "Requires a signed cryptographic originality declaration confirming independent creation or authorized institutional adaptation."
        }
      ],
      auditPipelines: {
        standardRatedSummary: "Standard Rated Rounds follow a strict 3-Stage Audit Pipeline: Authoring Team -> Independent HQ Blind Test-Solve & Audit -> Tier 5 (Prime Sovereign) cryptographic ratification.",
        sundayMegaStages: [
          {
            stage: "Stage 1 · Draft & Total + 1 Backup",
            detail: "Setter authors Total + 1 problems—producing 1 extra backup problem beyond the target contest count."
          },
          {
            stage: "Stage 2 · Gemini AI Audit & Auto-Fix",
            detail: "Gemini audits first: minor numerical or solution errors are auto-fixed rather than discarded, while a fundamentally invalid problem is dropped and reduces setter Contribution ELO (TRK-18) or HQ Merit ELO (TRK-19). If zero problems drop, the +1 backup problem automatically enters the live round."
          },
          {
            stage: "Stage 3 · Independent HQ Human Audit",
            detail: "Independent HQ human auditors test-solve and inspect the surviving problem set, checkpoints, and editorial proofs."
          },
          {
            stage: "Stage 4 · Final Ratification",
            detail: "Tier 4 (Chief Arbiter) or Tier 5 (Prime Sovereign) grants final cryptographic launch approval."
          }
        ]
      }
    },

    governanceSpec: {
      title: "Governance, 20-ELO Telemetry & Integrity Charter",
      charterAndInduction: [
        {
          label: "Co-Founder Stewardship (Olympiad Edge)",
          detail: "Arithmo-Edge is co-founded by Rayaan Tasnim (@rayaantasnim) and Jalees Habib (@jaleeshabib) under Olympiad Edge to enforce Olympiad-grade mathematical rigor and transparent governance."
        },
        {
          label: "Zero Pay-to-Win Constitution",
          detail: "Strict Zero Pay-to-Win enforcement across all portals: money never buys ELO, segment access, HQ rank, or competitive contest advantages."
        },
        {
          label: "3-Gate HQ Induction Protocol",
          detail: "To join HQ, a candidate must clear all 3 gates: (1) +200 Contribution ELO, (2) 6 consecutive clean rated matches, and (3) Prime Sovereign endorsement."
        },
        {
          label: "Mutual Exclusion: TRK-18 vs Dynamic TRK-19 HQ Merit ELO",
          detail: "All 20 tracks are non-monotonic. Regular members hold TRK-18 Contribution ELO only (no TRK-19); inducted HQ staff hold TRK-19 HQ Merit ELO only (Seed 100, TRK-18 freezes). The system can slash TRK-19 HQ Merit ELO for poor problem-setting or abuse of power, while ONLY the Prime Sovereign holds authority to promote, demote, or expel HQ members."
        }
      ],
      hqLadder: [
        {
          tier: "Tier 01 · Core Sentinel",
          threshold: 100,
          thresholdLabel: "100+ HQ Merit ELO",
          reward: "Free Plus",
          powers: "Drafts Forge problems, blind test-solves, and reviews Tier-1 appeals."
        },
        {
          tier: "Tier 02 · Problem Architect",
          threshold: 300,
          thresholdLabel: "300+ HQ Merit ELO",
          reward: "Free Pro",
          powers: "Calibrates difficulty/point scales (10–50 pts), writes official editorials, and audits Dual-Mode MCQ options."
        },
        {
          tier: "Tier 03 · Round Coordinator",
          threshold: 500,
          thresholdLabel: "500+ HQ Merit ELO",
          reward: "Free Pro+",
          powers: "Manages live clarifications, upload grace queues, and the 'All Papers Passed' gate."
        },
        {
          tier: "Tier 04 · Chief Arbiter",
          threshold: 750,
          thresholdLabel: "750+ HQ Merit ELO",
          reward: "Singularity + HQ AI",
          powers: "Invites guest setters, accesses Portal #12 (HQ War-Room), grants Stage-4 Sunday Mega ratification, and adjudicates escalations."
        },
        {
          tier: "Tier 05 · Prime Sovereign",
          threshold: 1000,
          thresholdLabel: "1000+ HQ Merit ELO · Top 3",
          reward: "All Unlimited",
          powers: "Final cryptographic contest ratification, QPRT-4 security enforcement, HQ induction approvals, Supreme Final Appeal authority, and exclusive authority to promote, demote, or expel HQ members (system audits can slash errant officers' non-monotonic HQ Merit ELO)."
        }
      ],
      twentyEloTracks: [
        {
          tracks: "Tracks 1–5",
          name: "5 Arena General ELOs",
          start: "Seed 200 · Non-Monotonic",
          formula: "NT, Algebra, Geometry, Combinatorics, Mixed",
          detail: "Dynamic non-monotonic rating measuring speed-accuracy across Monday–Friday General Mode rounds, Ranked Arena Duels, URL Rivals, and Shadow Bot Gauntlets."
        },
        {
          tracks: "Tracks 6–10",
          name: "5 Arena Expert ELOs",
          start: "Seed 0 · Non-Monotonic",
          formula: "NT, Algebra, Geometry, Combinatorics, Mixed",
          detail: "Dynamic non-monotonic rating measuring deep deductive Olympiad proof performance in Expert Mode across the 5 core arenas."
        },
        {
          tracks: "Tracks 11–15",
          name: "5 Arena Weighted ELOs",
          start: "Seed 60 · Non-Monotonic",
          formula: "Weighted (70/30): Math.round((0.70 × Expert) + (0.30 × General))",
          detail: "Weighted (70/30) domain rating with initial Seed 60, 12 tiers per arena (60 Arena Tiers of 100 Canonical Ranks), Codeforces-style Provisional Boost during the first 3–4 contests, and strict anti-smurfing protections."
        },
        {
          tracks: "Track 16",
          name: "Overall All-Rounder ELO",
          start: "Seed 240.00 (RMS) · Non-Monotonic",
          formula: "round(240 + sqrt(sum(max(0, Arena_ELO_i - 60)^2)/5) + 0.075 × (Championship + Active_Member_Academy), 2)",
          detail: "RMS composite rating across 10 Tiers (0–599 to 3000+, part of 40 Non-Arena Tiers), governing global standings, Forge eligibility (1500+), and Top 128 Annual World Cup qualification."
        },
        {
          tracks: "Track 17",
          name: "Championship ELO",
          start: "Seed 0 (500-Baseline Provisional) · Non-Monotonic",
          formula: "500-baseline provisional first 6 contests · 0.075× -> TRK-16",
          detail: "Actual starting seed is 0 while backend applies Codeforces-style 500-baseline provisional calibration for the first 6 contests (reverting to standard deltas at 500+ or after 6 contests); contributes 0.075× weight into TRK-16."
        },
        {
          tracks: "Track 18",
          name: "Contribution ELO",
          start: "Seed 0 (General Members Only) · Non-Monotonic",
          formula: "Mutually exclusive with TRK-19 · Hacks + Audits + Authoring",
          detail: "During contests/hack phases 'Find the Flaw' hacks affect contest points; post-contest outcomes increase TRK-18 on valid hacks and decrease it on failed hacks without triggering Blackhole flags (zero Member Academy spillover)."
        },
        {
          tracks: "Track 19",
          name: "HQ Merit ELO",
          start: "Seed 100 (HQ Staff Only) · Non-Monotonic",
          formula: "Mutually exclusive with TRK-18 · System audit slashes + Prime Sovereign governance",
          detail: "Dynamic HQ governance track (100+ to 1000+ Tiers): system can slash HQ Merit ELO for poor problem-setting or abuse of power, while ONLY the Prime Sovereign holds authority to promote, demote, or expel HQ members."
        },
        {
          tracks: "Track 20",
          name: "Dual-Layer Academy ELO",
          start: "Group + Member · Non-Monotonic",
          formula: "Group = Avg(Top 50%) + Group Clash + Sum(Top 3) · Member: 0.075× -> TRK-16 (Active Only)",
          detail: "Group Academy ELO seeds Portal #09 divisions (<=5,499 / <=8,999 / Unlimited); Member Academy ELO contributes 0.075× bonus to TRK-16 ONLY while academy membership is active and freezes immediately upon leaving or removal (40 Non-Arena Tiers + 60 Arena Tiers = 100 Canonical Ranks)."
        }
      ],
      securityAndBadges: [
        {
          label: "QPRT-4 Anti-Cheat & Tab-Switch Strikes",
          detail: "Enforces per-handle problem shuffling, hidden tracking code P4A, 3-Strike tab lock in General Mode vs 5-Strike tab lock in Expert Mode, and isolated dual handles (@username vs @username-academyname)."
        },
        {
          label: "Adaptive Rolling Last-6 Watermark Verification",
          detail: "AI verifies handwritten @handle ink watermarks on submitted proof photos against a competitor's Rolling Last 6 Submissions / Contests."
        },
        {
          label: "Early-Bird Legacy Badges",
          detail: "Founding Singularity 50 (#01–#50), Founding Pro 100 (#51–#150), Genesis Wave 500 (#151–#500), Pioneer Contestant, Harbinger Champion (1st contest Top 3), BdMO Vanguard / Medalist, First Blood Bug Hunter, Gauntlet Pioneer, and Genesis Patron."
        },
        {
          label: "Stacking Medals (×N), Top-10 Certs & Friend Gifts",
          detail: "GitHub-style stacking medals (×N) award Top 3 in regular arenas (no printable certificates) vs Top 10 medals + verified printable digital certificates in Seasonal Championships, plus $1.99 (Free for Pro/Singularity) Custom Friend Badge Gifts (max 1 lifetime custom badge per friend)."
        }
      ]
    },

    virtualPracticeSpec: {
      title: "Virtual Practice — Archive Replay & Simulation",
      subtitle:
        "Replay completed Domain Rounds (#01–#04), Friday Mixed Olympiads (#05), Sunday Mega Contests, and Portal #13 Archive sets under authentic timer conditions without affecting live rating.",
      pillars: [
        {
          label: "100% Mandatory Unrated Shield",
          detail: "Virtual Practice replays never modify General, Expert, Composite, or All-Rounder ELO tracks, keeping live standings mathematically isolated from hindsight practice."
        },
        {
          label: "Authentic Timer vs Self-Paced Modes",
          detail: "Run exact division clocks (including General +30s increments or Expert +1m upload pause simulation) or practice self-paced with post-solve editorial inspection."
        },
        {
          label: "Ranked Duel Unseen-Pool Tracking",
          detail: "Rounds opened or solved inside Virtual Practice are automatically marked as seen so Ranked Arena Duels and URL Direct Rival rooms never serve them in unseen-pool matchmaking."
        },
        {
          label: "Shadow Bot Pace Pairing & PAYG Archive Access",
          detail: "Pair archive replays with Shadow Bot Gauntlet training cycles (0–3200+ personas) and access extended archive replays via platform tiers or Arithmo Wallet PAYG passes."
        }
      ],
      modes: [
        {
          id: "general",
          name: "General Mode Archive Replay",
          cadence: "Mon–Thu (#01–#04) & Fri (#05)",
          clockRule: "30m–60m · +30s Submit Increment",
          ratingEffect: "Mandatory Unrated",
          detail: "Sequential zero-dashboard interface with deterministic numeric answers, optional halved MCQ unlock, and conditional second-chance overtime."
        },
        {
          id: "expert",
          name: "Expert Mode Proof Replay",
          cadence: "Mon–Thu (#01–#04) & Fri (#05)",
          clockRule: "60m–150m · ProofGrader AI Rubric",
          ratingEffect: "Mandatory Unrated",
          detail: "Practice Checkpoints, 0–7 IMO rubric proofs, and review archived post-contest peer hacking cases without live ELO stakes."
        },
        {
          id: "sunday-mega",
          name: "Sunday Mega & Portal #13 Archive",
          cadence: "Periodic Sunday & Academy Feed",
          clockRule: "60m Gauntlet · Unseen Pool Sync",
          ratingEffect: "Mandatory Unrated",
          detail: "Simulate historic Sunday Mega flagship sets and Portal #13 Arithmo Database adapted problems with full solution walkthroughs after completion."
        }
      ]
    },

    versionControlSpec: {
      title: "Platform Rollout Timeline & Version Control",
      subtitle:
        "Canonical release wave architecture tracking how Arithmo-Edge evolves from Pure General & Mixed (#05) on Dec 16–19, 2026 through Expert Mode + Forge #10 on Dec 20, BdMO Warm-Up on Dec 21–22, 2-month sequential Domain Arena unlocks (#01–#04) in Mid-Jan–Mar 2027, and full 42-Engine AI, Academy Clashes, and World Cup deployment.",
      phases: [
        {
          id: "v1-0-general-mixed",
          version: "V1.0 – V1.3",
          dates: "Dec 16 – Dec 19, 2026",
          name: "Pure General & Mixed Phase",
          accent: "cyan",
          status: "Launch Baseline",
          badge: "Day 1 · General Only",
          activePortals: "Core Portal (#00) + Public Standings (#07) + Mixed Olympiad (#05)",
          activeArenas: "#05 Mixed Mathematical Olympiad ONLY (No isolated #01–#04)",
          activeFormats: "General Mode (TRK-05), 2–10p Arena Duels (1–120m), 15-min URL Direct Rival, 12 Shadow Bots",
          activeTracks: "TRK-05 (Mixed General ELO, Seed 200)",
          expertState: "Locked until Dec 20 (Zero proof grading)",
          forgeState: "Locked until Dec 20 (HQ-authored launch rounds)",
          summary:
            "Launches Core Portal (#00) and Flagship Mixed Mathematical Olympiad (#05) ONLY in speed/numeric/MCQ General Mode (TRK-05, Seed 200), alongside 2–10p Arena Duels (1–120m), 15-min URL Direct Rival rooms, 12 Shadow Bots, and live Public Standings (#07).",
          deltas: [
            "Core Portal (#00) & Public Standings (#07) go live for global competition",
            "Only Mixed Olympiad (#05) runs in General Mode (TRK-05, Seed 200); Expert proof grading remains locked until Dec 20",
            "On-demand 2–10p Ranked Arena Duels (1–120m), 15-min URL Direct Rivals, and 12 Shadow Bots launch Day 1",
            "3-Strike Tab-Switch Security, +30s server clock increment, and 3-hour Answer-Key appeals active"
          ]
        },
        {
          id: "v2-0-expert-forge",
          version: "V2.0",
          dates: "Dec 20, 2026",
          name: "Expert System + Arithmo Forge #10 Unlock",
          accent: "violet",
          status: "Core Rating Activation",
          badge: "Weighted (70/30) + Forge #10",
          activePortals: "Core Portal (#00), Public Standings (#07), Arithmo Forge (#10)",
          activeArenas: "#05 Mixed Mathematical Olympiad (General + Expert)",
          activeFormats: "Expert Mode (TRK-10) + General Mode (#05) + 5-Pillar Forge Problem Authoring",
          activeTracks: "TRK-05 (200), TRK-10 (0), TRK-15 (Weighted 70/30 Seed 60), TRK-16 (240.00 RMS baseline), TRK-18/19 (Mutually Exclusive)",
          expertState: "Unlocked (0–7 IMO rubric, 2–5 decay, +1m + upload pause, 6h Hack + 6h grade = T+12h)",
          forgeState: "Portal #10 Arithmo Forge Launches (5-Pillar validation & Total + 1 audits)",
          summary:
            "Unlocks Expert Mode (TRK-10, Seed 0) with 0–7 Olympiad rubric grading, 2–5 attempt decay, +1m increment + upload pause, and 6h Find-the-Flaw + 6h server grading (T+12h settlement)—activating full Weighted (70/30) Arena ELO (Math.round(0.70 × Expert + 0.30 × General), Seed 60) while launching Portal #10 Arithmo Forge ahead of championships.",
          deltas: [
            "Expert Mode (TRK-10, Seed 0) activates with 5-min Contract Lock, 1m late-entry lock, and 5-Strike protection",
            "Full Weighted (70/30) Arena ELO activates: Math.round((0.70 × Expert) + (0.30 × General)), Seed 60 (TRK-16 RMS baseline 240.00)",
            "6h Room-based Find-the-Flaw Hacking (T+0–6h) + 6h Server Reconciliation (T+6h–12h) = T+12h settlement",
            "Portal #10 Arithmo Forge opens with 5-Pillar automated validation (PlagioGuard >75%, RedTeam, SymPy, DifficultyCalibrator, Attestation)"
          ]
        },
        {
          id: "v2-1-bdmo-december",
          version: "V2.1+",
          dates: "Dec 21 – Dec 31, 2026",
          name: "BdMO Warm-Up & Seasonal Mixed Championships",
          accent: "amber",
          status: "December Championship Wave",
          badge: "BdMO · TRK-17 Seed 0 (500 Provisional)",
          activePortals: "Core Portal (#00), Standings (#07), Forge (#10), Seasonal Championship Rooms",
          activeArenas: "Strictly Mixed Olympiad (#05) & Seasonal Contests (Zero isolated #01–#04)",
          activeFormats: "BdMO Special Warm-Up Championship (Dec 21–22) + Mixed (#05) General/Expert + On-Demand",
          activeTracks: "TRK-05, TRK-10, TRK-15 (60), TRK-16 (240.00 RMS), TRK-17 Championship ELO (Seed 0, 500-baseline provisional first 6 contests, 0.075× weight)",
          expertState: "Active in Mixed (#05) + Secondary/HS Championship proof rooms",
          forgeState: "Active for human-authored QPRT-4 Championship & seasonal sets",
          summary:
            "Hosts the inaugural BdMO Special Warm-Up Championship on Dec 21–22 across Primary (60m), Junior (75m), Secondary (100m), and Higher Secondary (120m) standalone rooms, activating non-monotonic TRK-17 Championship ELO (Seed 0 with 500-baseline provisional calibration for the first 6 contests). Throughout all of December, only Mixed Olympiad (#05) and custom seasonal contests run—no isolated single-subject domain arenas run in December.",
          deltas: [
            "Dec 21–22: Inaugural BdMO Special Warm-Up Championship (Primary 60m, Junior 75m, Secondary 100m, Higher Secondary 120m)",
            "Activates non-monotonic Track #17 Championship ELO (Seed 0 with 500-baseline provisional calibration for first 6 contests; 0.075× weight into Track #16)",
            "QPRT-4 Anti-Cheat, 'All Papers Passed' gate, Top-10 stacking medals (×N) & printable certificates go live",
            "December Policy Lock: Strictly Mixed Olympiad (#05) + seasonal/custom rounds only; #01–#04 domain arenas remain held until Mid-January"
          ]
        },
        {
          id: "v3-0-domain-rollout",
          version: "V3.0",
          dates: "Mid-Jan – Mar 2027",
          name: "2-Month Sequential Domain Arena Rollout",
          accent: "green",
          status: "Domain Expansion Wave",
          badge: "Sequential #01–#04 Unlocks",
          activePortals: "Core Portal (#00), Standings (#07), Forge (#10), Portal #13 Archive",
          activeArenas: "#05 Mixed + Sequential Unlock of #01 NT, #02 Algebra, #03 Geometry, #04 Combinatorics",
          activeFormats: "Full Mon–Thu Domain Rounds (#01–#04) + Fri Mixed (#05) across General & Expert + Virtual Practice",
          activeTracks: "TRK-01..15 (All 5 General, 5 Expert & 5 Weighted 70/30 Arena ELOs), TRK-16 (240.00 RMS baseline), TRK-17..19",
          expertState: "Active across all 5 Core Arenas as each domain unlocks",
          forgeState: "Expanded to domain-specific Mon–Thu Forge authoring queues",
          summary:
            "Starting Mid-January 2027, the 4 single-subject Domain Arenas (#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation) unlock one by one sequentially over a 2-month window—completing the full Mon–Thu Domain Round schedule and all 15 Core General/Expert/Arena rating tracks.",
          deltas: [
            "Sequential 2-month rollout starting Mid-January 2027: #01 Number Theory -> #02 Algebra -> #03 Geometry -> #04 Combinatorics & Permutation",
            "Activates isolated domain tracks TRK-01..04 (General, Seed 200) and TRK-06..09 (Expert, Seed 0)",
            "Activates all 5 Weighted (70/30) Core Arena tracks TRK-11..15 (Math.round(0.70 × Expert + 0.30 × General), Seed 60; RMS TRK-16 Seed 240.00)",
            "Establishes full Mon–Thu (#01–#04) + Friday Guaranteed Mixed (#05) rotational cadence"
          ]
        },
        {
          id: "v4-0-ecosystem-full",
          version: "V4.0+",
          dates: "Feb – End of March 2027",
          name: "42-Engine AI, Academy Clashes & Annual World Cup",
          accent: "cyan",
          status: "Full Ecosystem Horizon",
          badge: "42-Engine · Portal #09 · World Cup",
          activePortals: "All 14 Federated Portals (#00–#13 incl. #07 Standings, #09 Academy Arena, #10 Forge, #12 HQ War-Room, #13 Database)",
          activeArenas: "All 5 Core Arenas (#01–#05) + Infinite Gauntlet Stream + Institutional Lockout Brackets",
          activeFormats: "Sunday Mega #01: Infinite Gauntlet (Feb 2027), Portal #09 Inter-Academy Clashes, Annual World Cup (128 -> 4)",
          activeTracks: "All 20 Non-Monotonic ELO Tracks (TRK-01..20 · 100 Canonical Ranks: 60 Arena + 40 Non-Arena Tiers)",
          expertState: "Full weekly Expert Mode + Hybrid World Cup & Academy Proof/Lockout integration",
          forgeState: "Full 4-Stage Total + 1 Sunday Mega pipeline + Portal #09 custom/internal authoring",
          summary:
            "Completes Arithmo-Edge's full non-monotonic 20-ELO ecosystem through End of March 2027: launches Sunday Mega #01: The Infinite Gauntlet in Feb 2027 on the 42-Engine AI core, opens Portal #09 Inter-Academy Clashes with Dual-Handle isolation and Track #20 Academy ELO, and seeds the Top 128 Annual World Cup elimination funnel from RMS Track #16.",
          deltas: [
            "Feb 2027 Full Launch: Sunday Mega #01: The Infinite Gauntlet (60m Zero-Dashboard 42-Engine AI stream, 3 tries, Point-of-No-Return skip)",
            "Portal #09 (Arithmo Academy Arena) unlocks with KYB verification, @username-academyname dual handles, Fastest First-Solve Lockout & TRK-20",
            "TRK-20 Member Academy ELO contributes 0.075× bonus into Track #16 ONLY while membership is active (freezes immediately on leave/removal; zero TRK-18 spillover)",
            "Annual World Cup seeds Top 128 Overall All-Rounders via TRK-16 RMS formula (Seed 240.00 + Weighted 70/30 Arenas + 0.075 × (Champ + Active Academy))"
          ]
        }
      ],
      domainUnlockSchedule: [
        {
          arena: "#05 Mixed Mathematical Olympiad",
          unlockWindow: "Dec 16, 2026 (V1.0 Day 1)",
          generalLaunch: "Dec 16, 2026 (TRK-05, Seed 200)",
          expertLaunch: "Dec 20, 2026 (TRK-10, Seed 0)",
          arenaSeed: "60 (Weighted 70/30: 0.70×0 + 0.30×200)",
          notes: "Only active arena throughout December alongside Dec 21–22 BdMO Warm-Up Championship."
        },
        {
          arena: "#01 Number Theory",
          unlockWindow: "Sequential Wave 1 · Mid-Jan 2027",
          generalLaunch: "Mid-Jan 2027 (TRK-01, Seed 200)",
          expertLaunch: "Mid-Jan 2027 (TRK-06, Seed 0)",
          arenaSeed: "60 (TRK-11 · Weighted 70/30)",
          notes: "First single-domain Subject Arena unlocked in the 2-month Mid-Jan–Mar 2027 rollout."
        },
        {
          arena: "#02 Algebra",
          unlockWindow: "Sequential Wave 2 · Late Jan / Feb 2027",
          generalLaunch: "Wave 2 2027 (TRK-02, Seed 200)",
          expertLaunch: "Wave 2 2027 (TRK-07, Seed 0)",
          arenaSeed: "60 (TRK-12 · Weighted 70/30)",
          notes: "Second sequential domain unlock expanding Mon–Thu Codeforces-Div style rounds."
        },
        {
          arena: "#03 Geometry",
          unlockWindow: "Sequential Wave 3 · Feb 2027",
          generalLaunch: "Wave 3 2027 (TRK-03, Seed 200)",
          expertLaunch: "Wave 3 2027 (TRK-08, Seed 0)",
          arenaSeed: "60 (TRK-13 · Weighted 70/30)",
          notes: "Third sequential domain unlock pairing computational geometry with GeoGebra Expert proofs."
        },
        {
          arena: "#04 Combinatorics & Permutation",
          unlockWindow: "Sequential Wave 4 · Mar 2027",
          generalLaunch: "Mar 2027 (TRK-04, Seed 200)",
          expertLaunch: "Mar 2027 (TRK-09, Seed 0)",
          arenaSeed: "60 (TRK-14 · Weighted 70/30)",
          notes: "Completes all 5 Core Arenas (#01–#05) feeding Track #16 RMS Overall All-Rounder ELO (Seed 240.00)."
        }
      ],
      faqs: [
        {
          tag: "Dec 16–19 Lock",
          question: "Why is Expert Mode proof grading locked during Dec 16–19, 2026 (V1.0–V1.3)?",
          answer: "V1.0–V1.3 isolates launch telemetry around General Mode (#05 Mixed Olympiad, TRK-05 Seed 200), 2–10p Arena Duels, 15-min URL Direct Rivals, 12 Shadow Bots, and Public Standings (#07). On Dec 20 (V2.0), Expert Mode (TRK-10 Seed 0) and Portal #10 Arithmo Forge unlock simultaneously, activating full Weighted (70/30) Arena ELO (Math.round(0.70 × Expert + 0.30 × General), Seed 60)."
        },
        {
          tag: "December Scope",
          question: "Do single-subject Domain Arenas (#01–#04) run during December 2026?",
          answer: "No. Throughout all of December 2026, only Mixed Mathematical Olympiad (#05) and custom seasonal championships (such as the Dec 21–22 BdMO Special Warm-Up Championship) run. The 4 single-domain Subject Arenas (#01 Number Theory, #02 Algebra, #03 Geometry, #04 Combinatorics & Permutation) unlock sequentially one by one over a 2-month window starting Mid-January 2027."
        },
        {
          tag: "ELO Calibration",
          question: "How do Track #16 (240.00 RMS Seed) and Track #17 (Seed 0, 500 Provisional) align with the rollout?",
          answer: "When Expert Mode unlocks on Dec 20, each Weighted (70/30) Core Arena starts at (0.70 × 0) + (0.30 × 200) = 60, establishing Track #16 Overall All-Rounder ELO at its canonical RMS Seed of 240.00. Track #17 Championship ELO launches Dec 21–22 for the BdMO Warm-Up with actual Seed 0 and a Codeforces-style 500-baseline provisional calibration for the first 6 contests, contributing 0.075× weight into Track #16."
        },
        {
          tag: "Forge & Feb 2027",
          question: "Why does Portal #10 Arithmo Forge launch on Dec 20 ahead of Sunday Mega in Feb 2027?",
          answer: "Launching Portal #10 Arithmo Forge on Dec 20 (V2.0) gives setters, HQ Officers, and Gemini/SymPy validation pipelines full authoring lead time for the Dec 21–22 BdMO Warm-Up, seasonal Mixed rounds, the Mid-Jan–Mar 2027 sequential domain rollout, and the Feb 2027 full launch of Sunday Mega #01: The Infinite Gauntlet on the 42-Engine AI core."
        }
      ]
    }
  };

  global.ARITHMO_DATA = ARITHMO_DATA;
})(window);
