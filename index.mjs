/**
 * Zero-dependency Pickleball Round Robin & Rotating Doubles Mixer Scheduler
 * Open-sourced by CourtBracket (https://courtbracket.com/pickleball-round-robin-generator)
 */

function pairKey(a, b) {
  return a < b ? `${a}|${b}` : `${b}|${a}`;
}

/**
 * Generate a balanced rotating-doubles Pickleball Round Robin schedule.
 * Minimizes repeat partners and balances bye counts across all players.
 *
 * @param {string[]} players - Array of 4 to 24 player names
 * @param {{ courts?: number, rounds?: number }} [options]
 */
export function generatePickleballMixer(players, options = {}) {
  if (!Array.isArray(players) || players.length < 4) {
    throw new Error('Pickleball rotating doubles requires at least 4 players.');
  }
  const uniquePlayers = players.map((p, i) => String(p || `Player ${i + 1}`).trim());
  const n = uniquePlayers.length;
  const maxCourts = Math.floor(n / 4);
  const courts = Math.max(1, Math.min(maxCourts, Number(options.courts) || maxCourts));
  const roundsCount = Math.max(1, Number(options.rounds) || Math.min(n - 1, 11));

  const partnerCount = new Map();
  const opponentCount = new Map();
  const playedCount = new Map(uniquePlayers.map((p) => [p, 0]));
  const rounds = [];

  for (let r = 1; r <= roundsCount; r++) {
    // Prioritize players with fewest matches played so sit-outs stay strictly balanced
    const sorted = [...uniquePlayers].sort((a, b) => {
      const diff = (playedCount.get(a) || 0) - (playedCount.get(b) || 0);
      if (diff !== 0) return diff;
      return ((uniquePlayers.indexOf(a) + r * 3) % n) - ((uniquePlayers.indexOf(b) + r * 3) % n);
    });

    const active = sorted.slice(0, courts * 4);
    const byes = sorted.slice(courts * 4);
    const pool = [...active];
    const matches = [];

    for (let c = 1; c <= courts; c++) {
      // Greedily pick 4 players and choose the split with lowest partner + opponent repeat cost
      const quad = pool.splice(0, 4);
      const splits = [
        [[quad[0], quad[1]], [quad[2], quad[3]]],
        [[quad[0], quad[2]], [quad[1], quad[3]]],
        [[quad[0], quad[3]], [quad[1], quad[2]]],
      ];

      let bestSplit = splits[0];
      let bestCost = Infinity;
      for (const [t1, t2] of splits) {
        const pCost =
          (partnerCount.get(pairKey(t1[0], t1[1])) || 0) * 10 +
          (partnerCount.get(pairKey(t2[0], t2[1])) || 0) * 10;
        const oCost =
          (opponentCount.get(pairKey(t1[0], t2[0])) || 0) +
          (opponentCount.get(pairKey(t1[0], t2[1])) || 0) +
          (opponentCount.get(pairKey(t1[1], t2[0])) || 0) +
          (opponentCount.get(pairKey(t1[1], t2[1])) || 0);
        const total = pCost + oCost;
        if (total < bestCost) {
          bestCost = total;
          bestSplit = [t1, t2];
        }
      }

      const [teamA, teamB] = bestSplit;
      partnerCount.set(pairKey(teamA[0], teamA[1]), (partnerCount.get(pairKey(teamA[0], teamA[1])) || 0) + 1);
      partnerCount.set(pairKey(teamB[0], teamB[1]), (partnerCount.get(pairKey(teamB[0], teamB[1])) || 0) + 1);
      for (const a of teamA) {
        for (const b of teamB) {
          opponentCount.set(pairKey(a, b), (opponentCount.get(pairKey(a, b)) || 0) + 1);
        }
      }
      for (const p of quad) {
        playedCount.set(p, (playedCount.get(p) || 0) + 1);
      }

      matches.push({ court: c, teamA, teamB, scoreA: null, scoreB: null });
    }

    rounds.push({ round: r, matches, byes });
  }

  return {
    players: uniquePlayers,
    courts,
    rounds,
  };
}

/**
 * Compute Pickleball individual standings from completed rounds.
 * Tie-breakers: Wins -> Point Differential -> Points Scored.
 */
export function computePickleballStandings(schedule) {
  const table = new Map();
  for (const p of schedule.players) {
    table.set(p, { player: p, played: 0, wins: 0, losses: 0, pointsFor: 0, pointsAgainst: 0, diff: 0 });
  }

  for (const r of schedule.rounds) {
    for (const m of r.matches) {
      if (typeof m.scoreA !== 'number' || typeof m.scoreB !== 'number') continue;
      const aWon = m.scoreA > m.scoreB;
      const bWon = m.scoreB > m.scoreA;
      for (const p of m.teamA) {
        const s = table.get(p);
        if (!s) continue;
        s.played += 1;
        if (aWon) s.wins += 1;
        else if (bWon) s.losses += 1;
        s.pointsFor += m.scoreA;
        s.pointsAgainst += m.scoreB;
        s.diff = s.pointsFor - s.pointsAgainst;
      }
      for (const p of m.teamB) {
        const s = table.get(p);
        if (!s) continue;
        s.played += 1;
        if (bWon) s.wins += 1;
        else if (aWon) s.losses += 1;
        s.pointsFor += m.scoreB;
        s.pointsAgainst += m.scoreA;
        s.diff = s.pointsFor - s.pointsAgainst;
      }
    }
  }

  return Array.from(table.values()).sort((a, b) => {
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (b.diff !== a.diff) return b.diff - a.diff;
    return b.pointsFor - a.pointsFor;
  });
}
