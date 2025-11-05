// src/store/useStore.ts
import { create } from "zustand";
import type {
  AppState,
  Screen,
  ScenarioOption,
  PricingTier,
  User,
} from "../types";

export const useStore = create<AppState>((set) => ({
  // 초기 상태
  currentScreen: "hero",
  prompt: "",
  selectedScenario: null,
  selectedTier: null,
  videoUrl: null,
  generationId: null,
  isLoading: false,
  progress: 0,
  loadingMessage: "준비 중...",
  error: null,
  user: null,

  // Actions
  setScreen: (screen: Screen) => set({ currentScreen: screen }),

  setPrompt: (prompt: string) => set({ prompt }),

  setScenario: (scenario: ScenarioOption) =>
    set({
      selectedScenario: scenario,
      prompt: scenario.template,
      currentScreen: "prompt",
    }),

  setTier: (tier: PricingTier) => set({ selectedTier: tier }),

  setVideoUrl: (url: string) =>
    set({
      videoUrl: url,
      isLoading: false,
      currentScreen: "result",
    }),

  setGenerationId: (id: string) => set({ generationId: id }),

  setLoading: (loading: boolean) => set({ isLoading: loading }),

  updateProgress: (progress: number, message: string) =>
    set({ progress, loadingMessage: message }),

  setError: (error: string | null) => set({ error }),

  setUser: (user: User | null) => set({ user }),

  startGeneration: () =>
    set({
      isLoading: true,
      progress: 0,
      loadingMessage: "스토리 구성 중...",
      currentScreen: "loading",
    }),

  reset: () =>
    set({
      currentScreen: "hero",
      prompt: "",
      selectedScenario: null,
      selectedTier: null,
      videoUrl: null,
      generationId: null,
      isLoading: false,
      progress: 0,
      loadingMessage: "준비 중...",
      error: null,
    }),
}));
