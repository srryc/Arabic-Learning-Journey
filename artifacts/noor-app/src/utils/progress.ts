export interface NoorProgress {
  unlockedLevel: number;
  level1Stars: number;
  level1Complete: boolean;
  level2Stars: number;
  level2Complete: boolean;
  level3Stars: number;
  level3Complete: boolean;
  totalSessions: number;
}

const KEY = "ariam_progress";

export const defaultProgress: NoorProgress = {
  unlockedLevel: 1,
  level1Stars: 0,
  level1Complete: false,
  level2Stars: 0,
  level2Complete: false,
  level3Stars: 0,
  level3Complete: false,
  totalSessions: 0,
};

export function loadProgress(): NoorProgress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...defaultProgress };
    return { ...defaultProgress, ...JSON.parse(raw) };
  } catch {
    return { ...defaultProgress };
  }
}

export function saveProgress(progress: NoorProgress): void {
  localStorage.setItem(KEY, JSON.stringify(progress));
}

export function resetProgress(): void {
  localStorage.removeItem(KEY);
}

export function getOverallPercent(progress: NoorProgress): number {
  let total = 0;
  if (progress.level1Complete) total += 33;
  if (progress.level2Complete) total += 33;
  if (progress.level3Complete) total += 34;
  return Math.min(total, 100);
}
