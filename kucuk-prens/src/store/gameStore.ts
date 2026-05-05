import { create } from 'zustand';
import type { GameState, SceneName, LandingState, Position } from './types';

interface GameStore extends GameState {
  setScene: (scene: SceneName) => void;
  setLandingState: (state: LandingState) => void;
  sendHeart: () => void;
  completePortalSequence: () => void;
  setPlayerPosition: (pos: Position) => void;
  setPartnerPosition: (pos: Position) => void;
  openQuest: () => void;
  pinQuest: () => void;
  unpinQuest: () => void;
  visitMemoryCabin: () => void;
  visitAnalogCabin: () => void;
  collectFlower: () => void;
  recoverHeart: () => void;
  dropPaper: () => void;
  readPaper: () => void;
  unlockChest: () => void;
  playCutscene: () => void;
  openFinalLetter: () => void;
}

export const useGameStore = create<GameStore>((set) => ({
  currentScene: 'landing',
  landingState: 'idle',
  heartSent: false,
  portalSequenceCompleted: false,

  playerPosition: { x: 400, y: 300 },
  partnerPosition: { x: 360, y: 300 },

  questOpened: false,
  questPinned: false,

  quests: {
    memoryCabinVisited: false,
    analogCabinVisited: false,
    flowersCollected: 0,
    flowersQuestDone: false,
    heartRecovered: false,
  },

  paperDropped: false,
  paperRead: false,
  chestUnlocked: false,
  chestCutscenePlayed: false,
  finalLetterOpened: false,

  setScene: (scene) => set({ currentScene: scene }),
  setLandingState: (state) => set({ landingState: state }),
  sendHeart: () => set({ heartSent: true, landingState: 'heart_sent' }),
  completePortalSequence: () => set({ portalSequenceCompleted: true }),
  setPlayerPosition: (pos) => set({ playerPosition: pos }),
  setPartnerPosition: (pos) => set({ partnerPosition: pos }),
  openQuest: () => set({ questOpened: true }),
  pinQuest: () => set({ questPinned: true }),
  unpinQuest: () => set({ questPinned: false }),

  visitMemoryCabin: () =>
    set((s) => ({
      quests: { ...s.quests, memoryCabinVisited: true },
    })),

  visitAnalogCabin: () =>
    set((s) => ({
      quests: { ...s.quests, analogCabinVisited: true },
    })),

  collectFlower: () =>
    set((s) => {
      const next = Math.min(s.quests.flowersCollected + 1, 4);
      return {
        quests: {
          ...s.quests,
          flowersCollected: next,
          flowersQuestDone: next >= 4,
        },
        chestUnlocked: s.chestUnlocked || next >= 4,
      };
    }),

  recoverHeart: () =>
    set((s) => ({
      quests: { ...s.quests, heartRecovered: true },
    })),

  dropPaper: () => set({ paperDropped: true }),
  readPaper: () => set({ paperRead: true }),
  unlockChest: () => set({ chestUnlocked: true }),
  playCutscene: () => set({ chestCutscenePlayed: true }),
  openFinalLetter: () => set({ finalLetterOpened: true }),
}));

export const allQuestsCompleted = (quests: GameState['quests']) =>
  quests.memoryCabinVisited &&
  quests.analogCabinVisited &&
  quests.flowersQuestDone &&
  quests.heartRecovered;
