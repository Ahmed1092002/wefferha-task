"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Locale } from "@/types";

type Theme = "light" | "dark";
interface Preferences { locale: Locale; setLocale: (locale: Locale) => void; theme: Theme; setTheme: (theme: Theme) => void }
const PreferencesContext = createContext<Preferences | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ar");
  const [theme, setThemeState] = useState<Theme>("light");
  useEffect(() => {
    const savedLocale = localStorage.getItem("mothmer-locale") as Locale | null;
    const savedTheme = localStorage.getItem("mothmer-theme") as Theme | null;
    setLocaleState(savedLocale === "en" ? "en" : "ar");
    setThemeState(savedTheme ?? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
  }, []);
  useEffect(() => { document.documentElement.lang = locale; document.documentElement.dir = locale === "ar" ? "rtl" : "ltr"; localStorage.setItem("mothmer-locale", locale); }, [locale]);
  useEffect(() => { document.documentElement.classList.toggle("dark", theme === "dark"); document.documentElement.style.colorScheme = theme; localStorage.setItem("mothmer-theme", theme); }, [theme]);
  const value = useMemo(() => ({ locale, setLocale: setLocaleState, theme, setTheme: setThemeState }), [locale, theme]);
  return <PreferencesContext.Provider value={value}>{children}</PreferencesContext.Provider>;
}

export function usePreferences() {
  const value = useContext(PreferencesContext);
  if (!value) throw new Error("usePreferences must be used inside PreferencesProvider");
  return value;
}
