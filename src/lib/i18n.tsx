"use client";

import { useSyncExternalStore } from "react";
import { fr } from "./fr";

/**
 * Minimal English/French translation.
 *
 * - Content is written in English in the code. `<T>English text</T>` (or
 *   `useT()("English text")`) shows the French from `./fr.ts` when French is
 *   selected, and falls back to the English text if no translation exists.
 * - The chosen language is stored in localStorage; English is the default.
 */
export type Locale = "en" | "fr";

const KEY = "lang";
const listeners = new Set<() => void>();

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

const getSnapshot = (): Locale => {
  try {
    return localStorage.getItem(KEY) === "fr" ? "fr" : "en";
  } catch {
    return "en";
  }
};

export function setLocale(locale: Locale) {
  try {
    localStorage.setItem(KEY, locale);
  } catch {
    /* storage unavailable: language just won't persist */
  }
  listeners.forEach((l) => l());
}

export function useLocale(): Locale {
  return useSyncExternalStore(subscribe, getSnapshot, () => "en");
}

export function useT() {
  const locale = useLocale();
  return (text: string) => (locale === "fr" ? (fr[text] ?? text) : text);
}

export function T({ children }: { children: string }) {
  const t = useT();
  return <>{t(children)}</>;
}
