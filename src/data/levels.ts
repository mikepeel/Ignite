import type { Tag } from './library';

export interface Level {
  id: number;
  name: string;
  tagline: string;
  requiredPoints: number;
  unlockedTags: Tag[];
  maxCardLevel: 1 | 2 | 3 | 4 | 5;
}

export const LEVELS: Level[] = [
  {
    id: 1,
    name: 'Sparks',
    tagline: 'Every great flame begins with a spark.',
    requiredPoints: 0,
    unlockedTags: [],
    maxCardLevel: 1,
  },
  {
    id: 2,
    name: 'Flame',
    tagline: 'You are finding your rhythm.',
    requiredPoints: 100,
    unlockedTags: [],
    maxCardLevel: 2,
  },
  {
    id: 3,
    name: 'Burn',
    tagline: 'The heat between you is undeniable.',
    requiredPoints: 300,
    unlockedTags: [],
    maxCardLevel: 3,
  },
  {
    id: 4,
    name: 'Inferno',
    tagline: 'You have built something fierce.',
    requiredPoints: 700,
    unlockedTags: [],
    maxCardLevel: 4,
  },
  {
    id: 5,
    name: 'Wildfire',
    tagline: 'There are no limits left between you.',
    requiredPoints: 1500,
    unlockedTags: [],
    maxCardLevel: 5,
  },
];

export function getLevelForPoints(points: number): Level {
  let current = LEVELS[0];
  for (const level of LEVELS) {
    if (points >= level.requiredPoints) {
      current = level;
    }
  }
  return current;
}

export function getNextLevel(currentLevel: number): Level | null {
  return LEVELS.find(l => l.id === currentLevel + 1) ?? null;
}

export function pointsToNextLevel(points: number): number {
  const next = getNextLevel(getLevelForPoints(points).id);
  if (!next) return 0;
  return next.requiredPoints - points;
}
