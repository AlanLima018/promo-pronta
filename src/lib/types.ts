export type Platform =
  | "Shopee"
  | "Amazon"
  | "Mercado Livre"
  | "Magalu"
  | "Loja própria"
  | "Outra";

export type Tone = "urgente" | "persuasivo" | "direto" | "premium" | "casual";

export interface GeneratorFormData {
  productName: string;
  category: string;
  oldPrice: string;
  currentPrice: string;
  productLink: string;
  platform: Platform;
  audience: string;
  tone: Tone;
  useEmoji: boolean;
}

export interface GeneratedPieces {
  whatsapp: string;
  instagram: string;
  tiktok: string;
  telegram: string;
  title: string;
  cta: string;
  hashtags: string;
  clean: string;
}

export interface GenerationRecord {
  id: string;
  createdAt: string;
  formData: GeneratorFormData;
  result: GeneratedPieces;
  metrics: {
    oldPrice?: number;
    currentPrice?: number;
    savings?: number;
    discountPercent?: number;
  };
  isFavorite: boolean;
}

export interface PlanSettings {
  freeDailyLimit: number;
  premiumPrice: string;
  freeLabel: string;
  premiumLabel: string;
  premiumDescription: string;
}

export interface PremiumCode {
  code: string;
  active: boolean;
  createdAt: string;
  redeemedAt?: string;
  notes?: string;
}

export interface UserProfile {
  id: string;
  name: string;
  plan: "free" | "premium";
  premiumCode?: string;
  generationsToday: number;
  lastGenerationDate?: string;
  unlockedAt?: string;
}

export interface StorageSnapshot {
  profile: UserProfile;
  history: GenerationRecord[];
  favorites: string[];
  codes: PremiumCode[];
  planSettings: PlanSettings;
}
