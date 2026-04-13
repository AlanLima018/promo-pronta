"use client";

import { defaultPlanSettings, defaultProfile, starterCodes } from "./defaults";
import type {
  GenerationRecord,
  PlanSettings,
  PremiumCode,
  StorageSnapshot,
  UserProfile,
} from "./types";

const KEYS = {
  profile: "oferta-turbo.profile",
  history: "oferta-turbo.history",
  favorites: "oferta-turbo.favorites",
  codes: "oferta-turbo.codes",
  settings: "oferta-turbo.plan-settings",
};

function parseJSON<T>(value: string | null, fallback: T): T {
  if (!value) {
    return fallback;
  }

  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
}

export function getProfile(): UserProfile {
  if (typeof window === "undefined") {
    return defaultProfile;
  }

  return parseJSON<UserProfile>(window.localStorage.getItem(KEYS.profile), defaultProfile);
}

export function saveProfile(profile: UserProfile) {
  window.localStorage.setItem(KEYS.profile, JSON.stringify(profile));
}

export function getHistory(): GenerationRecord[] {
  if (typeof window === "undefined") {
    return [];
  }

  return parseJSON<GenerationRecord[]>(window.localStorage.getItem(KEYS.history), []);
}

export function saveHistory(history: GenerationRecord[]) {
  window.localStorage.setItem(KEYS.history, JSON.stringify(history.slice(0, 20)));
}

export function getFavorites(): string[] {
  if (typeof window === "undefined") {
    return [];
  }

  return parseJSON<string[]>(window.localStorage.getItem(KEYS.favorites), []);
}

export function saveFavorites(favorites: string[]) {
  window.localStorage.setItem(KEYS.favorites, JSON.stringify(favorites));
}

export function getCodes(): PremiumCode[] {
  if (typeof window === "undefined") {
    return starterCodes;
  }

  const stored = parseJSON<PremiumCode[]>(window.localStorage.getItem(KEYS.codes), starterCodes);
  if (!stored.length) {
    return starterCodes;
  }
  return stored;
}

export function saveCodes(codes: PremiumCode[]) {
  window.localStorage.setItem(KEYS.codes, JSON.stringify(codes));
}

export function getPlanSettings(): PlanSettings {
  if (typeof window === "undefined") {
    return defaultPlanSettings;
  }

  return parseJSON<PlanSettings>(
    window.localStorage.getItem(KEYS.settings),
    defaultPlanSettings,
  );
}

export function savePlanSettings(settings: PlanSettings) {
  window.localStorage.setItem(KEYS.settings, JSON.stringify(settings));
}

export function getSnapshot(): StorageSnapshot {
  return {
    profile: getProfile(),
    history: getHistory(),
    favorites: getFavorites(),
    codes: getCodes(),
    planSettings: getPlanSettings(),
  };
}

export function resetDailyUsageIfNeeded(profile: UserProfile) {
  const today = new Date().toISOString().slice(0, 10);
  if (profile.lastGenerationDate !== today) {
    return {
      ...profile,
      generationsToday: 0,
      lastGenerationDate: today,
    };
  }

  return profile;
}
