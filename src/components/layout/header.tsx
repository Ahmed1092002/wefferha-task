"use client";
import Link from "next/link";
import { Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import type { SiteConfig } from "@/types";

export function LanguageSwitcher() {
  const { locale, setLocale } = usePreferences(); const t = ui[locale];
  return <button aria-label={t.language} onClick={() => setLocale(locale === "ar" ? "en" : "ar")} className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><Languages size={17} /><span>{locale === "ar" ? "English" : "العربية"}</span></button>;
}
export function ThemeSwitcher() {
  const { theme, setTheme, locale } = usePreferences(); const t = ui[locale];
  return <button aria-label={t.theme} onClick={() => setTheme(theme === "light" ? "dark" : "light")} className="grid size-10 place-items-center rounded-full hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{theme === "light" ? <Moon size={17} /> : <Sun size={17} />}</button>;
}
export function Header({ config }: { config: SiteConfig }) {
  const { locale } = usePreferences(); const t = ui[locale]; const [open, setOpen] = useState(false);
  return <header className="sticky top-0 z-40 border-b border-line/70 bg-background/90 backdrop-blur-xl">
    <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5 lg:px-8">
      <Link href="/" className="flex items-center gap-2" aria-label={config.brand.name}>
        <span className="text-lg font-extrabold tracking-tight">{config.brand.latinName}</span><span className="text-2xl font-black text-primary">◉</span>
      </Link>
      <nav aria-label="Primary" className="hidden items-center gap-7 text-sm font-semibold lg:flex">{config.nav.slice(0,4).map((item) => <Link className="transition hover:text-primary" key={item.key} href={item.href}>{getLocalizedValue(item.label, locale)}</Link>)}</nav>
      <div className="hidden items-center gap-1 lg:flex"><ThemeSwitcher /><LanguageSwitcher /><Link href={config.authAction.href} className="ms-2 rounded-full bg-ink px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-primary">{getLocalizedValue(config.authAction.label, locale)}</Link></div>
      <button className="grid size-10 place-items-center lg:hidden" aria-label={open ? t.close : t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open && <div className="border-t border-line bg-background px-5 pb-5 lg:hidden"><nav className="flex flex-col py-3">{config.nav.map((item) => <Link onClick={() => setOpen(false)} className="border-b border-line py-3 font-semibold" key={item.key} href={item.href}>{getLocalizedValue(item.label, locale)}</Link>)}</nav><div className="flex items-center justify-between"><div className="flex"><ThemeSwitcher /><LanguageSwitcher /></div><Link href={config.authAction.href} className="rounded-full bg-ink px-5 py-2.5 text-sm font-bold text-white">{getLocalizedValue(config.authAction.label, locale)}</Link></div></div>}
  </header>;
}
