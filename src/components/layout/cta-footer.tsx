"use client";

import Link from "next/link";
import { ArrowUp, ChevronDown, Facebook, Instagram, Music2, Play, Youtube } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue } from "@/lib/i18n";
import type { SiteConfig } from "@/types";

export function CTASection({ cta }: { cta: SiteConfig["cta"] }) {
  const { locale } = usePreferences();

  return (
    <section className="footer-night relative overflow-hidden text-white">
      <div className="footer-stars absolute inset-0" aria-hidden="true" />
      <div className="footer-wave footer-wave-top absolute inset-x-0 bottom-0" aria-hidden="true" />
      <div className="relative mx-auto grid min-h-[740px] max-w-[1580px] items-center gap-16 px-5 py-24 lg:grid-cols-[1.08fr_.92fr] lg:px-10 lg:py-28 xl:gap-28">
        <div className="max-w-[790px] justify-self-start lg:ps-6">
          <span className="inline-flex rounded-full bg-[#30363e] px-7 py-3 text-base font-bold text-[#ff754b]">
            {getLocalizedValue(cta.badge, locale)}
          </span>
          <h2 className="mt-10 text-4xl font-black leading-[1.35] sm:text-5xl xl:text-[42px]">
            {getLocalizedValue(cta.title, locale)}
          </h2>
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {cta.features.map((feature, index) => (
              <span key={feature.key} className={`flex min-h-16 items-center justify-center gap-4 rounded-full px-6 text-center text-base font-bold ${index === 0 ? "bg-[#4a4934]" : index === 1 ? "bg-[#3b5152]" : "bg-[#4b4638]"}`}>
                <b className="text-2xl" aria-hidden="true">{feature.icon}</b>
                {getLocalizedValue(feature.label, locale)}
              </span>
            ))}
          </div>
          <Link href={cta.button.href} className="mt-14 inline-flex min-w-64 items-center justify-center rounded-full bg-[linear-gradient(100deg,#ff6549,#ff8a35)] px-12 py-5 text-lg font-black shadow-[0_18px_45px_rgba(255,101,73,.2)] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff754b]">
            ✨ {getLocalizedValue(cta.button.label, locale)}
          </Link>
        </div>
        <DeviceIllustration />
      </div>
      <div className="relative mx-auto h-px max-w-[1470px] bg-white/15" />
    </section>
  );
}

function DeviceIllustration() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[430px] w-full max-w-[650px] lg:justify-self-end">
      <span className="absolute left-[15%] top-[20%] z-30 -rotate-12 text-[74px] drop-shadow-[0_10px_14px_rgba(255,184,0,.2)]">⚡</span>
      <span className="absolute left-[56%] top-[1%] z-30 -rotate-12 text-[98px] drop-shadow-[0_12px_18px_rgba(255,176,0,.24)]">🔔</span>
      <div className="device-card absolute left-[31%] top-[12%] h-[340px] w-[270px] rotate-[4deg] rounded-[42px] border-[8px] border-[#252a31] bg-[#272727] shadow-2xl">
        <div className="grid h-[245px] place-items-center rounded-[31px] bg-[#484848]">
          <span className="grid size-[70px] place-items-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_30%_25%,#ff9999,#ed4249_65%)] shadow-[0_8px_22px_rgba(237,66,73,.35)]"><Play className="ms-1 fill-white text-white" size={29} /></span>
        </div>
        <MiniAdDetails />
      </div>
      <div className="device-card absolute bottom-0 left-[5%] z-10 h-[294px] w-[222px] -rotate-3 rounded-[38px] border-[8px] border-[#252a31] bg-[#272727] shadow-2xl">
        <div className="grid h-[205px] place-items-center rounded-[27px] bg-[#484848]">
          <span className="grid size-14 place-items-center rounded-full border border-white/20 bg-[radial-gradient(circle_at_30%_25%,#ff9999,#ed4249_65%)] shadow-[0_8px_20px_rgba(237,66,73,.32)]"><Play className="ms-1 fill-white text-white" size={23} /></span>
        </div>
        <MiniAdDetails compact />
      </div>
    </div>
  );
}

function MiniAdDetails({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`${compact ? "px-3 py-3 text-[9px]" : "px-5 py-4 text-[11px]"} text-white`}>
      <p className="text-end font-bold">اعلانك ديما مؤثر 🔥</p>
      <div className="mt-4 flex justify-between text-white/90"><span>280,541,731 ◉</span><span>942,516 ♡</span></div>
    </div>
  );
}

const socialIcons = { facebook: Facebook, instagram: Instagram, youtube: Youtube, tiktok: Music2, x: () => <span className="text-xl font-light">𝕏</span> };

export function Footer({ config }: { config: SiteConfig }) {
  const { locale } = usePreferences();
  return (
    <footer className="footer-night relative overflow-hidden pb-16 text-white">
      <div className="footer-stars absolute inset-0" aria-hidden="true" />
      <div className="footer-wave footer-wave-bottom absolute inset-x-0 top-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-[1470px] px-5 pt-24 lg:px-0 lg:pt-32">
        <div className="grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:items-start">
          <BrandBlock config={config} locale={locale} />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center lg:justify-end">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label={locale === "ar" ? "العودة للأعلى" : "Back to top"} className="grid size-14 shrink-0 place-items-center rounded-full bg-white text-[#0a111b] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><ArrowUp size={22} /></button>
            <button className="flex min-h-14 min-w-72 items-center justify-between gap-5 rounded-2xl bg-[#242424] px-7 text-base text-white"><ChevronDown size={22} /><span>{locale === "ar" ? "جمهورية مصر العربية" : "Arab Republic of Egypt"}</span><span aria-hidden="true">🇪🇬</span></button>
          </div>
        </div>
        <div className="mt-24 grid gap-16 sm:grid-cols-2 lg:grid-cols-[1.45fr_.7fr_.7fr_.7fr] lg:gap-20">
          <AppDownload config={config} locale={locale} />
          {config.footer.columns.map((column) => (
            <nav key={column.key} aria-label={getLocalizedValue(column.title, locale)}>
              <h3 className="mb-8 text-xl font-extrabold">{getLocalizedValue(column.title, locale)}</h3>
              <ul className="space-y-6 text-base text-white/60">{column.links.slice(0, 3).map((link) => <li key={link.href}><Link className="transition hover:text-[#ff754b]" href={link.href}>{getLocalizedValue(link.label, locale)}</Link></li>)}</ul>
            </nav>
          ))}
        </div>
        <div className="mt-20 flex flex-col gap-3 border-t border-white/10 pt-7 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-between"><p>{getLocalizedValue(config.footer.copyright, locale)}</p><p>{getLocalizedValue(config.brand.tagline, locale)}</p></div>
      </div>
    </footer>
  );
}

function BrandBlock({ config, locale }: { config: SiteConfig; locale: "ar" | "en" }) {
  return (
    <div className="max-w-xl lg:justify-self-start">
      <div className="flex items-center gap-3 text-3xl font-black">{config.brand.latinName}<span className="mothmer-mark" aria-hidden="true"><i /></span></div>
      <p className="mt-7 max-w-lg text-lg leading-9 text-white/85">{getLocalizedValue(config.footer.description, locale)}</p>
      <div className="mt-8 flex items-center gap-4">{config.footer.socials.map((social) => { const Icon = socialIcons[social.key as keyof typeof socialIcons] ?? Music2; return <a aria-label={social.key} key={social.key} href={social.url} className="grid size-9 place-items-center text-white transition hover:-translate-y-0.5 hover:text-[#ff754b]"><Icon size={21} /></a>; })}</div>
    </div>
  );
}

function AppDownload({ config, locale }: { config: SiteConfig; locale: "ar" | "en" }) {
  return (
    <div className="lg:order-last lg:pe-12">
      <h3 className="text-2xl font-bold">{getLocalizedValue(config.footer.app.title, locale)}</h3>
      <p className="mt-5 text-base leading-8 text-white/55">{getLocalizedValue(config.footer.app.subtitle, locale)}</p>
      <div className="mt-8 flex flex-wrap gap-4" dir="ltr">
        <a href={config.footer.app.googlePlay} className="store-badge" aria-label="Get it on Google Play"><span className="text-3xl text-emerald-500">▶</span><span><small>GET IT ON</small><b>Google Play</b></span></a>
        <a href={config.footer.app.appStore} className="store-badge" aria-label="Download on the App Store"><span className="text-4xl">●</span><span><small>Download on the</small><b>App Store</b></span></a>
      </div>
    </div>
  );
}
