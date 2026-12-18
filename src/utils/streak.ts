import { STREAK_LEVELS } from '../data/tools';

export interface StreakState {
  levelIndex: number; // -1 = Newcomer, 0..5 = Bronze 2 .. Gold 1
  streakCount: number;
  paused: boolean;
  totalWins: number;
  totalLosses: number;
}

export interface StreakStepResult {
  state: StreakState;
  eventText: string;
  eventType: 'win' | 'pause' | 'reset';
}

export const INITIAL_STREAK_STATE: StreakState = {
  levelIndex: -1,
  streakCount: 0,
  paused: false,
  totalWins: 0,
  totalLosses: 0,
};

/**
 * Pure state transition for the InteractUp Streak Arena.
 * Rule: Winning advances up the ladder (or resumes from a paused state without rank loss).
 * Losing NEVER resets the user's unlocked rank—it only pauses the streak until the next win.
 */
export function applyStreakAction(
  prev: StreakState,
  action: 'win' | 'lose' | 'reset'
): StreakStepResult {
  if (action === 'reset') {
    return {
      state: { ...INITIAL_STREAK_STATE },
      eventText: 'Simulator reset to Newcomer. Ready for a fresh ladder climb.',
      eventType: 'reset',
    };
  }

  if (action === 'lose') {
    const rankLabel = prev.levelIndex >= 0 ? STREAK_LEVELS[prev.levelIndex].name : 'Newcomer';
    return {
      state: {
        ...prev,
        paused: true,
        totalLosses: prev.totalLosses + 1,
      },
      eventText: `Match lost — Streak PAUSED at ${rankLabel} (Streak ${prev.streakCount}). Your rank is protected and will NOT reset!`,
      eventType: 'pause',
    };
  }

  // Win action
  const nextStreak = prev.streakCount + 1;
  const nextLevel = Math.min(STREAK_LEVELS.length - 1, prev.levelIndex + 1);
  const reachedMax = prev.levelIndex === STREAK_LEVELS.length - 1;
  const levelName = STREAK_LEVELS[nextLevel].name;

  return {
    state: {
      levelIndex: nextLevel,
      streakCount: nextStreak,
      paused: false,
      totalWins: prev.totalWins + 1,
      totalLosses: prev.totalLosses,
    },
    eventText: prev.paused
      ? `Streak RESUMED! Advanced to ${levelName} (${nextStreak} win${nextStreak > 1 ? 's' : ''}).`
      : reachedMax
      ? `Held Gold 1 (Max) mastery! Win streak extended to ${nextStreak}.`
      : `Victory! Promoted to ${levelName} (${nextStreak} win${nextStreak > 1 ? 's' : ''}).`,
    eventType: 'win',
  };
}

export interface VerifiedCertificate {
  id: string;
  recipientName: string;
  rankName: string;
  badgeLabel: string;
  streakCount: number;
  issuedAt: string;
  track: string;
}

const CERT_STORAGE_KEY = 'interactup_verified_certificates_v1';

const SEED_CERTIFICATES: VerifiedCertificate[] = [
  {
    id: 'IUP-2026-GOLD1-8842',
    recipientName: 'Aarav Mehta',
    rankName: 'Gold 1',
    badgeLabel: 'Gold Medal Level 1 (Max)',
    streakCount: 6,
    issuedAt: '2026-05-12',
    track: 'Impromptu Speaking & Turncoat Debate',
  },
  {
    id: 'IUP-2026-SILV1-4109',
    recipientName: 'Ananya Sharma',
    rankName: 'Silver 1',
    badgeLabel: 'Silver Medal Level 1',
    streakCount: 4,
    issuedAt: '2026-05-18',
    track: 'Fluency & Public Speaking Arena',
  },
];

export function getSavedCertificates(): VerifiedCertificate[] {
  try {
    const raw = localStorage.getItem(CERT_STORAGE_KEY);
    if (!raw) return SEED_CERTIFICATES;
    const parsed = JSON.parse(raw) as VerifiedCertificate[];
    const merged = [...parsed];
    for (const seed of SEED_CERTIFICATES) {
      if (!merged.some((c) => c.id === seed.id)) merged.push(seed);
    }
    return merged;
  } catch {
    return SEED_CERTIFICATES;
  }
}

export function saveCertificate(cert: VerifiedCertificate): void {
  try {
    const existing = getSavedCertificates().filter((c) => c.id !== cert.id);
    localStorage.setItem(CERT_STORAGE_KEY, JSON.stringify([cert, ...existing].slice(0, 20)));
  } catch {
    // Ignore storage errors
  }
}

export function findCertificateById(id: string): VerifiedCertificate | undefined {
  return getSavedCertificates().find((c) => c.id.toLowerCase() === id.trim().toLowerCase());
}
