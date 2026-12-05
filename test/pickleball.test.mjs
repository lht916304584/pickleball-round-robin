import test from 'node:test';
import assert from 'node:assert/strict';
import { generatePickleballMixer, computePickleballStandings } from '../index.mjs';

test('12 players across 3 courts produces zero byes and 3 matches per round', () => {
  const players = Array.from({ length: 12 }, (_, i) => `P${i + 1}`);
  const sched = generatePickleballMixer(players, { courts: 3, rounds: 7 });
  assert.equal(sched.courts, 3);
  assert.equal(sched.rounds.length, 7);
  for (const r of sched.rounds) {
    assert.equal(r.matches.length, 3);
    assert.equal(r.byes.length, 0);
  }
});

test('10 players across 2 courts balances byes fairly', () => {
  const players = Array.from({ length: 10 }, (_, i) => `P${i + 1}`);
  const sched = generatePickleballMixer(players, { courts: 2, rounds: 5 });
  const byeCounts = new Map(players.map((p) => [p, 0]));
  for (const r of sched.rounds) {
    assert.equal(r.byes.length, 2);
    for (const b of r.byes) byeCounts.set(b, byeCounts.get(b) + 1);
  }
  const counts = Array.from(byeCounts.values());
  assert.ok(Math.max(...counts) - Math.min(...counts) <= 1);
});

test('computePickleballStandings ranks by wins then point differential', () => {
  const players = ['Alex', 'Sam', 'Jordan', 'Taylor'];
  const sched = generatePickleballMixer(players, { courts: 1, rounds: 1 });
  sched.rounds[0].matches[0].scoreA = 11;
  sched.rounds[0].matches[0].scoreB = 6;
  const standings = computePickleballStandings(sched);
  assert.equal(standings[0].wins, 1);
  assert.equal(standings[0].diff, 5);
  assert.equal(standings[3].losses, 1);
  assert.equal(standings[3].diff, -5);
});
