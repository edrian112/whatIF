// src/constants/index.ts
import type { Scenario, VideoLength } from "../types";

export interface ScenarioOption {
  id: Scenario;
  emoji: string;
  title: string;
  template: string;
  category: string;
  promptGuide: string;
}

export const SCENARIOS: ScenarioOption[] = [
  {
    id: "fitness",
    emoji: "💪",
    title: "운동 & 건강",
    template: "매일 30분 운동을 시작했더라면...",
    category: "health",
    promptGuide: "운동, 건강 습관, 다이어트 등",
  },
  {
    id: "reading",
    emoji: "📚",
    title: "독서 & 학습",
    template: "매일 1시간씩 책을 읽었더라면...",
    category: "learning",
    promptGuide: "독서, 공부, 자격증, 언어 학습 등",
  },
  {
    id: "music",
    emoji: "🎸",
    title: "악기 & 취미",
    template: "대학 때 기타를 계속 쳤더라면...",
    category: "hobby",
    promptGuide: "악기, 그림, 사진, 운동 등",
  },
  {
    id: "startup",
    emoji: "💼",
    title: "창업 & 사업",
    template: "그때 창업을 시작했더라면...",
    category: "career",
    promptGuide: "창업, 이직, 진로 변경 등",
  },
  {
    id: "relationship",
    emoji: "❤️",
    title: "관계 & 소통",
    template: "용기내서 고백했더라면...",
    category: "relationship",
    promptGuide: "고백, 화해, 연락, 만남 등",
  },
  {
    id: "custom",
    emoji: "✨",
    title: "직접 입력",
    template: "",
    category: "custom",
    promptGuide: "자유롭게 작성하세요",
  },
];

export interface PricingTier {
  id: string;
  name: string;
  duration: VideoLength;
  price: number;
  credits: number;
  features: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "free",
    name: "무료 체험",
    duration: 5,
    price: 0,
    credits: 0,
    features: ["5초 영상", "기본 퀄리티", "워터마크 포함", "1일 3회 제한"],
  },
  {
    id: "basic",
    name: "베이직",
    duration: 10,
    price: 1000,
    credits: 10,
    features: ["10초 영상", "HD 퀄리티", "워터마크 제거", "다운로드 가능"],
  },
  {
    id: "standard",
    name: "스탠다드",
    duration: 15,
    price: 2000,
    credits: 20,
    features: [
      "15초 영상",
      "HD 퀄리티",
      "워터마크 제거",
      "다운로드 가능",
      "우선 생성",
    ],
  },
  {
    id: "premium",
    name: "프리미엄",
    duration: 30,
    price: 5000,
    credits: 50,
    features: [
      "30초 영상",
      "Full HD 퀄리티",
      "워터마크 제거",
      "다운로드 가능",
      "최우선 생성",
      "배경음악 추가",
    ],
  },
];
