"use client";
import Link from "next/link";
import { ChevronLeft, Languages, Menu, Moon, Sun, X } from "lucide-react";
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
  const about = config.nav.find((item) => item.key === "about");
  return <header className="sticky top-0 z-40 border-b border-line/40 bg-[linear-gradient(105deg,#effff7_0%,#fff9ed_48%,#fbfbff_100%)] backdrop-blur-xl dark:bg-none dark:bg-background/95">
    <div className="mx-auto flex h-[98px] max-w-[1200px] items-center justify-between px-5 lg:px-0">
      <Link href="/" className="flex items-center gap-2" aria-label={config.brand.name}>
        <span className="text-[22px] font-black tracking-[-.04em]">{config.brand.latinName}</span><span aria-hidden="true" className="relative size-10"><span className="absolute inset-0 rounded-full border-[5px] border-primary border-s-transparent"/><span className="absolute inset-[9px] rounded-full border-[4px] border-primary border-e-transparent"/></span>
      </Link>
      <nav aria-label="Primary" className="hidden items-center gap-12 text-[15px] font-semibold lg:flex"><Link className="transition hover:text-primary" href="/">{getLocalizedValue(config.nav[0]?.label, locale)}</Link>{about ? <Link className="transition hover:text-primary" href={about.href}>{getLocalizedValue(about.label, locale)}</Link> : null}<Link className="transition hover:text-primary" href="/faq">{t.help}</Link></nav>
      <div className="hidden items-center gap-2 lg:flex"><ThemeSwitcher /><LanguageSwitcher /><Link href="/login" className="px-3 py-2 text-sm font-semibold hover:text-primary">{t.login}</Link><Link href={config.cta.button.href} className="ms-2 inline-flex items-center gap-2 rounded-full bg-black px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary">{t.start}<ChevronLeft size={16} className="ltr:rotate-180"/></Link></div>
      <button className="grid size-10 place-items-center lg:hidden" aria-label={open ? t.close : t.menu} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    {open ? <div className="border-t border-line bg-background px-5 pb-5 lg:hidden"><nav className="flex flex-col py-3">{config.nav.map((item) => <Link onClick={() => setOpen(false)} className="border-b border-line py-3 font-semibold" key={item.key} href={item.href}>{getLocalizedValue(item.label, locale)}</Link>)}</nav><div className="flex items-center justify-between"><div className="flex"><ThemeSwitcher /><LanguageSwitcher /></div><Link href={config.cta.button.href} className="rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white">{t.start}</Link></div></div> : null}
  </header>;
}
