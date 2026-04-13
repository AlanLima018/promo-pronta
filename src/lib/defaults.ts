import type { GeneratorFormData, PlanSettings, PremiumCode, UserProfile } from "./types";

export const defaultPlanSettings: PlanSettings = {
  freeDailyLimit: 5,
  premiumPrice: process.env.NEXT_PUBLIC_PREMIUM_PRICE ?? "9,90",
  freeLabel: "Até 5 gerações por dia",
  premiumLabel: "Ilimitado + histórico + extras",
  premiumDescription: "Destrave gerações ilimitadas, histórico completo e modelos premium por código manual.",
};

export const defaultProfile: UserProfile = {
  id: "local-user",
  name: "Usuário local",
  plan: "free",
  generationsToday: 0,
};

export const starterCodes: PremiumCode[] = [
  {
    code: "TURBO-PIX-2026",
    active: true,
    createdAt: new Date("2026-04-01").toISOString(),
    notes: "Código de demonstração",
  },
];

export const demoFormData: GeneratorFormData = {
  productName: "Fritadeira Air Fryer 5L",
  category: "Eletroportáteis",
  oldPrice: "399.90",
  currentPrice: "279.90",
  productLink: "https://exemplo.com/airfryer",
  platform: "Shopee",
  audience: "Quem busca praticidade na cozinha",
  tone: "persuasivo",
  useEmoji: true,
};
