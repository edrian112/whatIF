// src/types/index.ts

export type Screen =
  | "hero"
  | "scenario"
  | "prompt"
  | "length"
  | "loading"
  | "result";

export type Scenario =
  | "fitness"
  | "reading"
  | "music"
  | "startup"
  | "relationship"
  | "custom";

export type VideoLength = 5 | 10 | 15 | 30;

export interface ScenarioOption {
  id: Scenario;
  emoji: string;
  title: string;
  template: string;
  category: string;
  promptGuide: string;
}

export interface PricingTier {
  id: string;
  name: string;
  duration: VideoLength;
  price: number;
  credits: number;
  features: string[];
}

export interface Generation {
  id: string;
  userId?: string;
  scenario: Scenario;
  prompt: string;
  duration: VideoLength;
  videoUrl?: string;
  thumbnailUrl?: string;
  status: "pending" | "processing" | "completed" | "failed";
  creditsUsed: number;
  createdAt: Date;
  completedAt?: Date;
  errorMessage?: string;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  credits: number;
  plan: "free" | "starter" | "pro" | "unlimited";
  createdAt: Date;
  lastLogin?: Date;
}

// Zustand Store State
export interface AppState {
  // 현재 화면
  currentScreen: Screen;

  // 사용자 입력
  prompt: string;
  selectedScenario: ScenarioOption | null;
  selectedTier: PricingTier | null;

  // 비디오 데이터
  videoUrl: string | null;
  generationId: string | null;

  // 로딩 상태
  isLoading: boolean;
  progress: number;
  loadingMessage: string;

  // 에러 상태
  error: string | null;

  // 사용자 정보
  user: User | null;

  // Actions
  setScreen: (screen: Screen) => void;
  setPrompt: (prompt: string) => void;
  setScenario: (scenario: ScenarioOption) => void;
  setTier: (tier: PricingTier) => void;
  setVideoUrl: (url: string) => void;
  setGenerationId: (id: string) => void;
  setLoading: (loading: boolean) => void;
  updateProgress: (progress: number, message: string) => void;
  setError: (error: string | null) => void;
  setUser: (user: User | null) => void;
  startGeneration: () => void;
  reset: () => void;
}
