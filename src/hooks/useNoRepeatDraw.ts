import { useCallback } from 'react';
import { useGameStore } from '../store/useGameStore';
import { library } from '../data/library';
import type { Card, Tag } from '../data/library';
import { getLevelForPoints } from '../data/levels';

export function useNoRepeatDraw() {
  const points = useGameStore((s) => s.points);
  const offLimitsTags = useGameStore((s) => s.offLimitsTags);
  const sessionDrawnIds = useGameStore((s) => s.sessionDrawnIds);
  const markDrawn = useGameStore((s) => s.markDrawn);
  const setCurrentCard = useGameStore((s) => s.setCurrentCard);

  const currentLevel = getLevelForPoints(points);

  const getAvailablePool = useCallback((): Card[] => {
    return library.filter((card) => {
      if (card.level > currentLevel.maxCardLevel) return false;
      if (card.tags.some((tag) => (offLimitsTags as Tag[]).includes(tag))) return false;
      return true;
    });
  }, [currentLevel.maxCardLevel, offLimitsTags]);

  const draw = useCallback((): Card | null => {
    const pool = getAvailablePool();
    if (pool.length === 0) return null;

    const undrawn = pool.filter((c) => !sessionDrawnIds.includes(c.id));
    const candidates = undrawn.length > 0 ? undrawn : pool;

    const card = candidates[Math.floor(Math.random() * candidates.length)];
    markDrawn(card.id);
    setCurrentCard(card.id);
    return card;
  }, [getAvailablePool, sessionDrawnIds, markDrawn, setCurrentCard]);

  const remaining = useCallback((): number => {
    const pool = getAvailablePool();
    return pool.filter((c) => !sessionDrawnIds.includes(c.id)).length;
  }, [getAvailablePool, sessionDrawnIds]);

  return { draw, remaining };
}
