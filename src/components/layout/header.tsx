"use client";

import Link from "next/link";
import { ChevronLeft, Languages, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import type { Locale, SiteConfig } from "@/types";

const FOCUS_CLASS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

export function LanguageSwitcher() {
  const { locale, setLocale } = usePreferences();
  const t = ui[locale];
  const nextLocale: Locale = locale === "ar" ? "en" : "ar";

  return (
    <button
      type="button"
      aria-label={t.language}
      onClick={() => setLocale(nextLocale)}
      className={`inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm hover:bg-muted ${FOCUS_CLASS}`}
    >
      <Languages size={17} aria-hidden="true" />
      <span>{locale === "ar" ? "English" : "العربية"}</span>
    </button>
  );
}

export function ThemeSwitcher() {
  const { theme, setTheme, locale } = usePreferences();
  const t = ui[locale];
  const isLight = theme === "light";

  return (
    <button
      type="button"
      aria-label={t.theme}
      onClick={() => setTheme(isLight ? "dark" : "light")}
      className={`grid size-10 place-items-center rounded-full hover:bg-muted ${FOCUS_CLASS}`}
    >
      {isLight ? <Moon size={17} aria-hidden="true" /> : <Sun size={17} aria-hidden="true" />}
    </button>
  );
}

function StartLink({ config, label }: { config: SiteConfig; label: string }) {
  return (
    <Link
      href={config.cta.button.href}
      className="inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-sm font-bold text-white transition hover:bg-primary"
    >
      {label}
      <ChevronLeft size={16} aria-hidden="true" className="ltr:rotate-180" />
    </Link>
  );
}

function DesktopNavigation({ config, locale }: { config: SiteConfig; locale: Locale }) {
  const t = ui[locale];
  const about = config.nav.find((item) => item.key === "about");

  return (
    <nav aria-label="Primary" className="hidden items-center gap-12 text-[15px] font-semibold lg:flex">
      <Link className="transition hover:text-primary" href="/">
        {getLocalizedValue(config.nav[0]?.label, locale)}
      </Link>
      {about ? (
        <Link className="transition hover:text-primary" href={about.href}>
          {getLocalizedValue(about.label, locale)}
        </Link>
      ) : null}
      <Link className="transition hover:text-primary" href="/faq">{t.help}</Link>
    </nav>
  );
}

interface MobileMenuProps {
  config: SiteConfig;
  locale: Locale;
  onNavigate: () => void;
}

function MobileMenu({ config, locale, onNavigate }: MobileMenuProps) {
  const t = ui[locale];

  return (
    <div id="mobile-navigation" className="border-t border-line bg-background px-5 pb-5 lg:hidden">
      <nav aria-label="Mobile" className="flex flex-col py-3">
        {config.nav.map((item) => (
          <Link key={item.key} href={item.href} onClick={onNavigate} className="border-b border-line py-3 font-semibold">
            {getLocalizedValue(item.label, locale)}
          </Link>
        ))}
      </nav>
      <div className="flex items-center justify-between">
        <div className="flex">
          <ThemeSwitcher />
          <LanguageSwitcher />
        </div>
        <StartLink config={config} label={t.start} />
      </div>
    </div>
  );
}

export function Header({ config }: { config: SiteConfig }) {
  const { locale, theme } = usePreferences();
  const t = ui[locale];
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line/40 bg-[linear-gradient(105deg,#effff7_0%,#fff9ed_48%,#fbfbff_100%)] backdrop-blur-xl dark:bg-none dark:bg-background/95">
      <div className="mx-auto flex h-[98px] max-w-[1200px] items-center justify-between px-5 lg:px-0">
        <Link href="/" className="flex items-center gap-2" aria-label={config.brand.name}>
          <BrandLogo className="w-[140px]" inverse={theme === "dark"} priority />
        </Link>

        <DesktopNavigation config={config} locale={locale} />

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <Link href="/login" className="px-3 py-2 text-sm font-semibold hover:text-primary">{t.login}</Link>
          <span className="ms-2"><StartLink config={config} label={t.start} /></span>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center lg:hidden"
          aria-label={open ? t.close : t.menu}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((current) => !current)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      {open ? <MobileMenu config={config} locale={locale} onNavigate={() => setOpen(false)} /> : null}
    </header>
  );
}
