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
- Full hosted web app: [CourtBracket.com](https://courtbracket.com)

## License
MIT © CourtBracket Engineering
