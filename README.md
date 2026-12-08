# pickleball-round-robin

Zero-dependency TypeScript/JavaScript scheduler for **Pickleball Round Robin & Rotating Doubles Mixers** (4–24 players, 1–6 courts, balanced partners, fair sit-out rotation, and live standings).

> Want a ready-to-use browser tool with QR courtside scoring, live Clubhouse TV leaderboard, and PDF/CSV export? Try the free **[Pickleball Round Robin Generator](https://courtbracket.com/pickleball-round-robin-generator)** on **[CourtBracket.com](https://courtbracket.com)**.

## Install

```bash
npm install pickleball-round-robin
```

## Quick Start

```js
import { generatePickleballMixer, computePickleballStandings } from 'pickleball-round-robin';

const players = [
  'Alex', 'Sam', 'Jordan', 'Taylor',
  'Morgan', 'Casey', 'Riley', 'Quinn',
  'Avery', 'Jamie', 'Drew', 'Skyler'
];

const schedule = generatePickleballMixer(players, { courts: 3, rounds: 7 });

// Record a match score (11-point game)
schedule.rounds[0].matches[0].scoreA = 11;
schedule.rounds[0].matches[0].scoreB = 7;

const standings = computePickleballStandings(schedule);
console.log(standings);
```

## Features
- **Balanced Rotating Partners**: Penalizes repeat partners and balances opponents across rounds.
- **Fair Bye Rotation**: Automatically prioritizes players with fewer matches played when player count is not a multiple of 4 (e.g., 10 or 14 players).
- **Live Standings Engine**: Ranks players by Wins → Point Differential → Points Scored.
- **Zero Dependencies**: Works in Node.js 18+, Cloudflare Workers, and browsers.

## Related Open-Source Packages
- [`padel-americano`](https://www.npmjs.com/package/padel-americano) — Padel Americano, Mexicano, Berger Round-Robin & Swiss scheduler
- Full hosted web app: [CourtBracket.com](https://courtbracket.com/?utm_source=github&utm_medium=readme)

---

## Ready-to-Print Pickleball Round Robin Schedules (0 Repeat Partners)

Organizing weekly open play or a 2-hour Pickleball mixer right now? Copy any verified rotation sheet below, or open the interactive browser scheduler on [**CourtBracket Pickleball Round Robin Generator**](https://courtbracket.com/pickleball-round-robin-generator?utm_source=github&utm_medium=readme) to plug in player names, print clean PDFs, display a live Clubhouse TV leaderboard, and let players submit 11-point scores courtside via a 4-digit PIN QR code.

### 8 Players · 2 Courts · 7 Rounds (Exact `Whist(8)` — 0 Repeat Partners)

| Round | Court 1 | Court 2 |
| :---: | :---: | :---: |
| R1 | **P8 + P1** vs **P3 + P7** | **P2 + P4** vs **P5 + P6** |
| R2 | **P8 + P2** vs **P4 + P1** | **P3 + P5** vs **P6 + P7** |
| R3 | **P8 + P3** vs **P5 + P2** | **P4 + P6** vs **P7 + P1** |
| R4 | **P8 + P4** vs **P6 + P3** | **P5 + P7** vs **P1 + P2** |
| R5 | **P8 + P5** vs **P7 + P4** | **P6 + P1** vs **P2 + P3** |
| R6 | **P8 + P6** vs **P1 + P5** | **P7 + P2** vs **P3 + P4** |
| R7 | **P8 + P7** vs **P2 + P6** | **P1 + P3** vs **P4 + P5** |

### 12 Players · 3 Courts · 7 Rounds (Standard 2-Hour Club Mixer)

| Round | Court 1 | Court 2 | Court 3 |
| :---: | :---: | :---: | :---: |
| R1 | **P1 + P2** vs **P3 + P4** | **P5 + P6** vs **P7 + P8** | **P9 + P10** vs **P11 + P12** |
| R2 | **P7 + P2** vs **P10 + P12** | **P3 + P5** vs **P9 + P4** | **P11 + P1** vs **P8 + P6** |
| R3 | **P8 + P2** vs **P9 + P7** | **P5 + P10** vs **P1 + P3** | **P12 + P4** vs **P6 + P11** |
| R4 | **P4 + P1** vs **P12 + P7** | **P9 + P5** vs **P10 + P6** | **P3 + P2** vs **P8 + P11** |
| R5 | **P8 + P5** vs **P12 + P2** | **P3 + P10** vs **P6 + P4** | **P11 + P9** vs **P7 + P1** |
| R6 | **P4 + P10** vs **P9 + P8** | **P6 + P1** vs **P2 + P5** | **P11 + P7** vs **P12 + P3** |
| R7 | **P9 + P3** vs **P8 + P12** | **P10 + P11** vs **P5 + P1** | **P2 + P4** vs **P6 + P7** |

### 16 Players · 4 Courts · 7 Rounds (Full Open Play Session)

| Round | Court 1 | Court 2 | Court 3 | Court 4 |
| :---: | :---: | :---: | :---: | :---: |
| R1 | **P1 + P2** vs **P3 + P4** | **P5 + P6** vs **P7 + P8** | **P9 + P10** vs **P11 + P12** | **P13 + P14** vs **P15 + P16** |
| R2 | **P7 + P1** vs **P8 + P2** | **P13 + P15** vs **P5 + P4** | **P11 + P10** vs **P16 + P14** | **P6 + P3** vs **P9 + P12** |
| R3 | **P10 + P5** vs **P3 + P2** | **P7 + P16** vs **P1 + P9** | **P6 + P14** vs **P4 + P13** | **P15 + P12** vs **P8 + P11** |
| R4 | **P7 + P5** vs **P11 + P16** | **P13 + P6** vs **P10 + P3** | **P9 + P8** vs **P4 + P2** | **P12 + P1** vs **P15 + P14** |
| R5 | **P4 + P16** vs **P3 + P12** | **P8 + P1** vs **P5 + P13** | **P6 + P2** vs **P15 + P11** | **P9 + P7** vs **P14 + P10** |
| R6 | **P6 + P8** vs **P16 + P3** | **P4 + P15** vs **P10 + P7** | **P12 + P14** vs **P2 + P5** | **P11 + P9** vs **P1 + P13** |
| R7 | **P9 + P3** vs **P15 + P8** | **P4 + P10** vs **P11 + P5** | **P13 + P16** vs **P2 + P7** | **P1 + P14** vs **P6 + P12** |

## License
MIT © [CourtBracket](https://courtbracket.com/?utm_source=github&utm_medium=readme)
