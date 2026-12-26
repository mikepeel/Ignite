import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Tag } from '../data/library';

export type GameMode = 'warm-up' | 'playful' | 'romantic' | 'passionate' | 'adventurous';

export const GAME_MODES: { id: GameMode; label: string; tagline: string }[] = [
  { id: 'warm-up', label: 'Warm Up', tagline: 'Light, sweet, and tender' },
  { id: 'playful', label: 'Playful', tagline: 'Fun and a little flirty' },
  { id: 'romantic', label: 'Romantic', tagline: 'Deeply connected and intimate' },
  { id: 'passionate', label: 'Passionate', tagline: 'Intense and all-consuming' },
  { id: 'adventurous', label: 'Adventurous', tagline: 'Bold, daring, and free' },
];

interface GameState {
  ageVerified: boolean;
  hasOnboarded: boolean;
  playerCount: 1 | 2;
  mode: GameMode;
  offLimitsTags: Tag[];
  isGameActive: boolean;

  points: number;
  completedCardIds: string[];
  sessionDrawnIds: string[];
  currentCardId: string | null;

  confirmAge: () => void;
  setPlayerCount: (count: 1 | 2) => void;
  setMode: (mode: GameMode) => void;
  toggleOffLimitsTag: (tag: Tag) => void;
  startGame: () => void;
  setCurrentCard: (id: string | null) => void;
  completeCard: (id: string, pointsEarned: number) => void;
  skipCard: (id: string) => void;
  markDrawn: (id: string) => void;
  resetSession: () => void;
  resetAll: () => void;
  eraseAllLocalData: () => Promise<void>;
}

export const GAME_STORE_STORAGE_KEY = 'ignite-game-store';

const DEFAULT_STATE = {
  ageVerified: false,
  hasOnboarded: false,
  playerCount: 2 as const,
  mode: 'romantic' as GameMode,
  offLimitsTags: [] as Tag[],
  isGameActive: false,
  points: 0,
  completedCardIds: [] as string[],
  sessionDrawnIds: [] as string[],
  currentCardId: null as string | null,
};

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...DEFAULT_STATE,

      confirmAge: () => set({ ageVerified: true }),

      setPlayerCount: (count) => set({ playerCount: count }),

      setMode: (mode) => set({ mode }),

      toggleOffLimitsTag: (tag) =>
        set((state) => ({
          offLimitsTags: state.offLimitsTags.includes(tag)
            ? state.offLimitsTags.filter((t) => t !== tag)
            : [...state.offLimitsTags, tag],
        })),

      startGame: () =>
        set({
          isGameActive: true,
          hasOnboarded: true,
          sessionDrawnIds: [],
          currentCardId: null,
        }),

      setCurrentCard: (id) => set({ currentCardId: id }),

      completeCard: (id, pointsEarned) =>
        set((state) => ({
          completedCardIds: state.completedCardIds.includes(id)
            ? state.completedCardIds
            : [...state.completedCardIds, id],
          sessionDrawnIds: state.sessionDrawnIds.includes(id)
            ? state.sessionDrawnIds
            : [...state.sessionDrawnIds, id],
          points: state.points + pointsEarned,
          currentCardId: null,
        })),

      skipCard: (id) =>
        set((state) => ({
          sessionDrawnIds: state.sessionDrawnIds.includes(id)
            ? state.sessionDrawnIds
            : [...state.sessionDrawnIds, id],
          currentCardId: null,
        })),

      markDrawn: (id) =>
        set((state) => ({
          sessionDrawnIds: state.sessionDrawnIds.includes(id)
            ? state.sessionDrawnIds
            : [...state.sessionDrawnIds, id],
        })),

      resetSession: () =>
        set({
          sessionDrawnIds: [],
          currentCardId: null,
          isGameActive: false,
        }),

      resetAll: () => set({ ...DEFAULT_STATE }),

      eraseAllLocalData: async () => {
        // Persist wraps set() and writes the new state; wait for that write,
        // then delete the key so age confirmation and all other local data are gone.
        await Promise.resolve(set({ ...DEFAULT_STATE }) as unknown as Promise<void>);
        await AsyncStorage.removeItem(GAME_STORE_STORAGE_KEY);
      },
    }),
    {
      name: GAME_STORE_STORAGE_KEY,
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
