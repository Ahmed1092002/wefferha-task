"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpLeft, Bell, Facebook, Instagram, Music2, Play, Youtube, Zap } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue } from "@/lib/i18n";
import type { SiteConfig } from "@/types";

export function CTASection({ cta }: { cta: SiteConfig["cta"] }) {
  const { locale } = usePreferences();
  return (
    <section className="relative overflow-hidden bg-[#080f19] py-28 text-white lg:min-h-[650px] lg:py-36">
      <div className="wave-field absolute inset-x-0 bottom-0 h-[42%] opacity-30" />
      <div className="relative mx-auto grid max-w-[1470px] items-center gap-16 px-5 lg:grid-cols-2 lg:px-0">
        <div>
          <span className="rounded-full bg-white/15 px-6 py-3 text-sm font-bold text-primary">{getLocalizedValue(cta.badge, locale)}</span>
          <h2 className="mt-8 max-w-2xl text-3xl font-black leading-tight sm:text-5xl">{getLocalizedValue(cta.title, locale)}</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {cta.features.map((feature, index) => (
              <span key={feature.key} className={`rounded-full px-5 py-3 text-center text-sm text-white ${index === 0 ? "bg-[#4d4736]" : index === 1 ? "bg-[#304d50]" : "bg-[#4b4f31]"}`}>
                {feature.icon} {getLocalizedValue(feature.label, locale)}
              </span>
            ))}
          </div>
          <Link href={cta.button.href} className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-[linear-gradient(100deg,#ff6549,#ff8a35)] px-12 py-5 font-black shadow-[0_12px_35px_rgba(249,115,22,.28)] transition hover:-translate-y-0.5">
            <span>{getLocalizedValue(cta.button.label, locale)} ✨</span><ArrowUpLeft size={19} className="ltr:rotate-90" />
          </Link>
        </div>
        <DeviceIllustration />
      </div>
    </section>
  );
}

function DeviceIllustration() {
  return (
    <div aria-hidden="true" className="relative mx-auto h-[360px] w-full max-w-[560px]">
      <Zap className="absolute left-[11%] top-[20%] z-20 rotate-[-18deg] fill-yellow-400 text-yellow-400" size={62} />
      <Bell className="absolute left-[51%] top-[3%] z-20 rotate-[-12deg] fill-amber-400 text-amber-400" size={74} />
      <div className="absolute left-[30%] top-[11%] h-[285px] w-[220px] rotate-[4deg] rounded-[34px] border-[7px] border-[#222a34] bg-[#444] shadow-2xl">
        <div className="grid h-[205px] place-items-center rounded-[25px] bg-[#4b4b4b]"><span className="grid size-14 place-items-center rounded-full bg-rose-500"><Play className="ms-1 fill-white" /></span></div>
        <div className="p-4 text-[10px]"><p>اعلانك ديما مؤثر 🔥</p><div className="mt-4 flex justify-between"><span>942,516 ♡</span><span>280,541,731 ◉</span></div></div>
      </div>
      <div className="absolute bottom-0 left-[5%] z-10 h-[250px] w-[185px] rotate-[-3deg] rounded-[30px] border-[7px] border-[#222a34] bg-[#3e3e3e] shadow-2xl">
        <div className="grid h-[170px] place-items-center rounded-[21px] bg-[#4b4b4b]"><span className="grid size-11 place-items-center rounded-full bg-rose-500"><Play size={18} className="ms-1 fill-white" /></span></div>
        <div className="p-3 text-[9px]"><p>اعلانك ديما مؤثر 🔥</p><div className="mt-3 flex justify-between"><span>942,516</span><span>280,541,731</span></div></div>
      </div>
    </div>
  );
}

const socialIcons = { facebook: Facebook, instagram: Instagram, youtube: Youtube, tiktok: Music2, x: () => <span className="font-black">X</span> };

export function Footer({ config }: { config: SiteConfig }) {
  const { locale } = usePreferences();
  return (
    <footer className="relative overflow-hidden bg-[#080f19] pb-14 pt-20 text-white">
      <div className="wave-field absolute inset-0 opacity-20" />
      <div className="relative mx-auto max-w-[1470px] px-5 lg:px-0">
        <div className="grid gap-12 border-t border-white/10 pt-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <div className="flex items-center gap-2 text-2xl font-black">{config.brand.latinName}<span className="relative size-9"><span className="absolute inset-0 rounded-full border-4 border-primary border-s-transparent" /><span className="absolute inset-2 rounded-full border-[3px] border-primary border-e-transparent" /></span></div>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/75">{getLocalizedValue(config.footer.description, locale)}</p>
            <div className="mt-5 flex gap-2">{config.footer.socials.map((social) => { const Icon = socialIcons[social.key as keyof typeof socialIcons] ?? Music2; return <a aria-label={social.key} key={social.key} href={social.url} className="grid size-9 place-items-center text-white transition hover:text-primary"><Icon size={18} /></a>; })}</div>
          </div>
          {config.footer.columns.map((column) => (
            <div key={column.key}>
              <h3 className="mb-6 text-lg font-extrabold">{getLocalizedValue(column.title, locale)}</h3>
              <ul className="space-y-5 text-sm text-white/60">{column.links.slice(0, 3).map((link) => <li key={link.href}><Link className="transition hover:text-primary" href={link.href}>{getLocalizedValue(link.label, locale)}</Link></li>)}</ul>
            </div>
          ))}
        </div>
        <div className="mt-16 grid items-end gap-10 sm:grid-cols-2">
          <div>
            <h3 className="text-lg font-bold">{getLocalizedValue(config.footer.app.title, locale)}</h3>
            <p className="mt-3 text-sm text-white/55">{getLocalizedValue(config.footer.app.subtitle, locale)}</p>
            <div className="mt-6 flex flex-wrap gap-3"><a href={config.footer.app.googlePlay} className="rounded-md bg-white px-4 py-2 text-xs font-black text-black">▶ GET IT ON<br /><span className="text-base">Google Play</span></a><a href={config.footer.app.appStore} className="rounded-md bg-white px-4 py-2 text-xs font-black text-black">● Download on the<br /><span className="text-base">App Store</span></a></div>
          </div>
          <div className="flex items-center justify-between gap-4 sm:justify-end"><button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Back to top" className="grid size-11 place-items-center rounded-full bg-white text-black"><ArrowUp size={18} /></button><span className="rounded-xl bg-white/10 px-5 py-3 text-sm">🇪🇬 {locale === "ar" ? "جمهورية مصر العربية" : "Egypt"}</span></div>
        </div>
        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between"><p>{getLocalizedValue(config.footer.copyright, locale)}</p><p>{getLocalizedValue(config.brand.tagline, locale)}</p></div>
      </div>
    </footer>
  );
}
