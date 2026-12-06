# Arithmo-Edge Arena & Forge Rulebook Portal

Official interactive rulebook, rating telemetry documentation, and simulator portal for **Arithmo-Edge** competitive arithmetic arenas, Virtual Practice, Find-the-Flaw Hacking, Portal #10 Problem Setting, and Academy Governance.

- **Live Portal:** [https://arithmo-edge.github.io/Contest-Portal/](https://arithmo-edge.github.io/Contest-Portal/)
- **Repository:** [https://github.com/Arithmo-Edge/Contest-Portal](https://github.com/Arithmo-Edge/Contest-Portal)

---

## Architecture Overview

The portal uses an extensionless **Subfolder-Index Multi-Page Architecture** tailored for zero-config GitHub Pages hosting and local Vite MPA routing:

```text
Contest-Portal/
├── index.html                          # Depth 0 — Rulebook Hub & Format Finder
├── robots.txt
├── sitemap.xml                         # Canonical trailing-slash URLs for all 15 routes
├── vite.config.ts                      # MPA subfolder middleware & static bundle copier
├── .github/
│   └── workflows/
│       ├── ci-audit.yml                # Automated route, JSON-LD, link, lint & build audit
│       └── deploy.yml                  # GitHub Pages deployment
├── assets/
│   ├── css/
│   │   └── theme.css                   # Obsidian design system, hover spotlight, mobile card tables
│   ├── img/
│   │   └── favicon.ico                 # Multi-size 16–64px Echo wave ICO favicon
│   └── js/
│       ├── core/
│       │   ├── data.js                 # Canonical rulebook constants & route registry
│       │   ├── layout.js               # Depth-aware header, dropdown, mobile drawer & reveal engine
│       │   ├── render.js               # Shared UI components, custom selects & table builders
│       │   └── command-palette.js      # Global Ctrl+K / Cmd+K rulebook search palette
│       └── pages/                      # 15 guarded page renderers & interactive simulators
├── contest/
│   ├── general/index.html              # 01. General Mode
│   ├── expert/index.html               # 02. Expert Mode
│   ├── sunday-mega/index.html          # 03. Sunday Mega Contest
│   ├── ranked-duel/index.html          # 04. Ranked Arena Duel
│   ├── url-rival/index.html            # 05. URL Direct Rival Challenge
│   ├── shadow-bot/index.html           # 06. Shadow Bot Gauntlet
│   ├── championships/index.html        # 07. Weekly Championships
│   ├── academy-clashes/index.html      # 08. Academy Clashes
│   └── world-cup/index.html            # 09. Annual World Cup
├── virtual-practice/index.html         # 10. Virtual Practice Arena
├── hacking/index.html                  # 11. Find-the-Flaw Hacking Protocol
├── problem-setting/index.html          # 12. Problem Setting & Portal #10 Forge
├── governance/index.html               # 13. Governance, 20-ELO Telemetry & QPRT-4 Charter
└── version-control/index.html          # 14. Version Control & Rollout Waves
```

---

## Clean Endpoint Directory (15 Routes)

| # | Route | Depth | `data-page` | Purpose |
| :--- | :--- | :---: | :--- | :--- |
| 00 | `/` | 0 | `home` | Rulebook Hub, Format Finder (`<select>`), Rotational Schedule |
| 01 | `/contest/general/` | 2 | `contest/general/` | Daily 6-problem sprint, `+30s` increment & General Mode simulator |
| 02 | `/contest/expert/` | 2 | `contest/expert/` | Contract-based `5-min` mastery & multiplier calculator |
| 03 | `/contest/sunday-mega/` | 2 | `contest/sunday-mega/` | Weekly flagship `Total + 1` backup & rank telemetry |
| 04 | `/contest/ranked-duel/` | 2 | `contest/ranked-duel/` | Live 1v1 matchmaking, anti-stall & duel outcome estimator |
| 05 | `/contest/url-rival/` | 2 | `contest/url-rival/` | Direct challenge links, custom stakes & rematch parameters |
| 06 | `/contest/shadow-bot/` | 2 | `contest/shadow-bot/` | 12 Shadow Bots tier gauntlet & pacing comparison |
| 07 | `/contest/championships/` | 2 | `contest/championships/` | Monthly/weekly championship brackets & title points |
| 08 | `/contest/academy-clashes/` | 2 | `contest/academy-clashes/` | Squad-based academy team battles & 20th Academy ELO |
| 09 | `/contest/world-cup/` | 2 | `contest/world-cup/` | Annual `128 → 4` elimination bracket & Finals seeding |
| 10 | `/virtual-practice/` | 1 | `virtual-practice/` | PAYG credit model, ghost replays & practice cost simulator |
| 11 | `/hacking/` | 1 | `hacking/` | Find-the-Flaw challenge window & bounty/penalty audit |
| 12 | `/problem-setting/` | 1 | `problem-setting/` | Portal #10 Forge `1500+` pathways, 5-pillar validation & audits |
| 13 | `/governance/` | 1 | `governance/` | 5-Tier HQ Merit Ladder, non-monotonic 20-ELO architecture (100 Ranks) & QPRT-4 |
| 14 | `/version-control/` | 1 | `version-control/` | Release waves (V1.0–V4.0+), Dec 16–22 rollout & sequential domain unlocks through Mar 2027 |

---

## Local Development & Verification

```bash
npm install
npm run dev      # Starts Vite MPA server at http://localhost:3000
npm run lint     # TypeScript check
npm run build    # Builds static bundle into dist/
```
