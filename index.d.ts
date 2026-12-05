export interface PickleballMatch {
  court: number;
  teamA: [string, string];
  teamB: [string, string];
  scoreA: number | null;
  scoreB: number | null;
}

export interface PickleballRound {
  round: number;
  matches: PickleballMatch[];
  byes: string[];
}

export interface PickleballSchedule {
  players: string[];
  courts: number;
  rounds: PickleballRound[];
}

export interface PickleballStanding {
  player: string;
  played: number;
  wins: number;
  losses: number;
  pointsFor: number;
  pointsAgainst: number;
  diff: number;
}

export function generatePickleballMixer(
  players: string[],
  options?: { courts?: number; rounds?: number }
): PickleballSchedule;

export function computePickleballStandings(schedule: PickleballSchedule): PickleballStanding[];
