"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

export type Lang = "he" | "en";

type Ctx = {
  lang: Lang;
  dir: "rtl" | "ltr";
  setLang: (l: Lang) => void;
  toggle: () => void;
  /** Returns the string for the active language. */
  t: (he: string, en: string) => string;
};

const LanguageContext = createContext<Ctx | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    // Read saved preference on first render (client-only)
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("lang");
      if (saved === "he" || saved === "en") return saved;
    }
    return "he";
  });

  // Reflect language on <html> (lang + dir) and persist
  useEffect(() => {
    const el = document.documentElement;
    el.lang = lang;
    el.dir = lang === "he" ? "rtl" : "ltr";
    localStorage.setItem("lang", lang);
  }, [lang]);

  const value: Ctx = {
    lang,
    dir: lang === "he" ? "rtl" : "ltr",
    setLang,
    toggle: () => setLang((l) => (l === "he" ? "en" : "he")),
    t: (he, en) => (lang === "he" ? he : en),
  };

  return (
    <LanguageContext.Provider value={value}>
      {/* Honour the OS "reduce motion" setting for every framer-motion animation. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LanguageContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
