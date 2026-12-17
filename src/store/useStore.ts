import type { Character, ClueVariable } from "@/helpers/it/gameData";
import type { Difficulty } from "@/helpers/gameConfig";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type SuspectStatus = 'neutral' | 'excluded' | 'suspected';
type GameOverlay = 'clues' | 'suspected';
type GameStep = 'loading' | 'welcomePage' | 'tutorial' | 'intro' | 'choosePlayer' | 'start' | 'chooseGuilty' | 'revealGuilty' | 'gameResult' | 'closure';

interface GameSession {
   gameStep: GameStep;
   showComponents: GameOverlay[];
   suspectStatuses: Partial<Record<number, SuspectStatus>>; //crea come un oggetto con chiavi numeriche e valori di tipo SuspectStatus. Es. { 1: 'neutral', 2: 'excluded' }
   menuOpen: boolean;
   selectedPlayer: Character | null;
   clues: ClueVariable[];
   clueIndex: number;
   guilty: Character | null;
   difficulty: Difficulty;
   selectedGuilty: Character | null;
   musicEnabled: boolean;
   effectsEnabled: boolean;
   isSceneReady: boolean;
   language: 'it' | 'en';
}

interface GameState extends GameSession {
   setShowComponents: (components: GameOverlay[]) => void;
   setGameStep: (gameStep: GameStep) => void;
   setDifficulty: (difficulty: Difficulty) => void;
   cycleSuspect: (characterId: number) => void;
   setMenuOpen: (open: boolean) => void;
   setClueIndex: (index: number) => void;
   startGame: (player: Character, guilty: Character, clues: ClueVariable[]) => void;
   restartGame: () => void;
   resetGame: () => void;
   setSelectedGuilty: (character: Character | null) => void;
   setMusicEnabled: (enabled: boolean) => void;
   setEffectsEnabled: (enabled: boolean) => void;
   setIsSceneReady: (ready: boolean) => void;
   setLanguage: (language: 'it' | 'en') => void;
}

const initialState: GameSession = {
   gameStep: 'loading',
   showComponents: [],
   suspectStatuses: {},
   menuOpen: false,
   selectedPlayer: null,
   clues: [],
   clueIndex: 0,
   guilty: null,
   difficulty: 'medium',
   selectedGuilty: null,
   musicEnabled: false,
   effectsEnabled: false,
   isSceneReady: false,
   language: 'it'
};

export const useStore = create<GameState>()(persist((set) => ({
   ...initialState,
   setShowComponents: (showComponents) => set({showComponents}),
   setDifficulty: (difficulty) => set({difficulty}),
   setSelectedGuilty: (selectedGuilty) => set({selectedGuilty}),
   setMusicEnabled: (musicEnabled) => set({musicEnabled}),
   setEffectsEnabled: (effectsEnabled) => set({effectsEnabled}),
   setIsSceneReady: (isSceneReady) => set({isSceneReady}),
   setLanguage: (language) => set({language}),
   cycleSuspect: (characterId) => set(state => { //state è la variabile di set che sta è a disposizione per leggere lo stato corrente della variabile suspectStatuses
      const current = state.suspectStatuses[characterId] ?? 'neutral';
      const next: SuspectStatus = current === 'neutral' ? 'excluded' : current === 'excluded' ? 'suspected' : 'neutral';
      return {suspectStatuses: {...state.suspectStatuses, [characterId]: next}};
   }),
   setMenuOpen: (menuOpen) => set({menuOpen}),
   setClueIndex: (clueIndex) => set({clueIndex}),
   startGame: (selectedPlayer, guilty, clues) => set(state => ({
      ...initialState,
      gameStep: 'start',
      selectedPlayer,
      guilty,
      clues,
      difficulty: state.difficulty,
      musicEnabled: state.musicEnabled,
      effectsEnabled: state.effectsEnabled,
      language: state.language,
   })),
   resetGame: () => set(state => ({
      ...initialState,
      gameStep: 'welcomePage',
      musicEnabled: state.musicEnabled,
      effectsEnabled: state.effectsEnabled,
      language: state.language,
   })),
   setGameStep: (gameStep) => set({gameStep}),
   restartGame: () => set(state => ({
      ...initialState,
      guilty: state.guilty,
      selectedGuilty: state.selectedGuilty,
      selectedPlayer: state.guilty,
      gameStep: 'revealGuilty',
      difficulty: state.difficulty,
      musicEnabled: state.musicEnabled,
      effectsEnabled: state.effectsEnabled,
      language: state.language,
   })),
}), {
   name: 'xmas2026-audio-preferences',
   partialize: (state) => ({
      musicEnabled: state.musicEnabled,
      effectsEnabled: state.effectsEnabled,
   }),
}));