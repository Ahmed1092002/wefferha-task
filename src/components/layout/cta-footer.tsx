"use client";

import Link from "next/link";
import Image from "next/image";
import {
  ArrowUp,
  ChevronDown,
  Facebook,
  Instagram,
  Music2,
  Youtube,
} from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { BrandLogo } from "@/components/brand-logo";
import { getLocalizedValue } from "@/lib/i18n";
import type { SiteConfig } from "@/types";

export function CTASection({ cta }: { cta: SiteConfig["cta"] }) {
  const { locale } = usePreferences();

  return (
    <section className="relative overflow-hidden text-white">
      <div className="relative mx-auto grid min-h-[650px] max-w-[1500px] items-center gap-12 px-5 py-20 lg:grid-cols-[1.08fr_.92fr] lg:px-10 lg:py-24 xl:gap-24">
        <div className="max-w-[720px] justify-self-start lg:ps-6">
          <span className="inline-flex rounded-full bg-[#30363e] px-6 py-2.5 text-sm font-bold text-[#ff754b]">
            {getLocalizedValue(cta.badge, locale)}
          </span>
          <h2 className="mt-8 text-3xl font-black leading-[1.35] sm:text-4xl xl:text-[38px]">
            {getLocalizedValue(cta.title, locale)}
          </h2>
          <div className="mt-9 grid gap-3 sm:grid-cols-3">
            {cta.features.map((feature, index) => (
              <span
                key={feature.key}
                className={`flex min-h-14 items-center justify-center gap-3 rounded-full px-5 text-center text-sm font-bold ${index === 0 ? "bg-[#4a4934]" : index === 1 ? "bg-[#3b5152]" : "bg-[#4b4638]"}`}
              >
                <b className="text-xl" aria-hidden="true">
                  {feature.icon}
                </b>
                {getLocalizedValue(feature.label, locale)}
              </span>
            ))}
          </div>
          <Link
            href={cta.button.href}
            className="mt-10 inline-flex min-w-56 items-center justify-center rounded-full bg-[linear-gradient(100deg,#ff6549,#ff8a35)] px-10 py-4 text-base font-black shadow-[0_18px_45px_rgba(255,101,73,.2)] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ff754b]"
          >
            ✨ {getLocalizedValue(cta.button.label, locale)}
          </Link>
        </div>
        <DeviceIllustration />
      </div>
      <div className="relative mx-auto h-px max-w-[1280px] bg-white/15" />
    </section>
  );
}

function DeviceIllustration() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto w-full max-w-[520px] lg:justify-self-end"
    >
      <Image
        src="/mothmer-devices.png"
        alt=""
        width={1534}
        height={1212}
        sizes="(min-width: 1024px) 46vw, 92vw"
        className="h-auto w-full select-none mix-blend-screen"
      />
    </div>
  );
}

const socialIcons = {
  facebook: Facebook,
  instagram: Instagram,
  youtube: Youtube,
  tiktok: Music2,
  x: () => <span className="text-xl font-light">𝕏</span>,
};

export function Footer({ config }: { config: SiteConfig }) {
  const { locale } = usePreferences();
  return (
    <footer className="relative overflow-hidden pb-20 text-white">
      <div className="relative mx-auto max-w-[1280px] px-5 pt-20 lg:px-0 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-2 lg:items-start">
          <BrandBlock config={config} locale={locale} />
          <div
            dir="ltr"
            className="flex flex-col gap-5 sm:flex-row sm:items-center lg:justify-start"
          >
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label={locale === "ar" ? "العودة للأعلى" : "Back to top"}
              className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-[#0a111b] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <ArrowUp size={20} />
            </button>
            <button className="flex min-h-14 min-w-64 items-center justify-between gap-4 rounded-xl bg-[#242424] px-6 text-sm text-white">
              <ChevronDown size={20} />
              <span dir={locale}>
                {locale === "ar"
                  ? "جمهورية مصر العربية"
                  : "Arab Republic of Egypt"}
              </span>
              <span aria-hidden="true">🇪🇬</span>
            </button>
          </div>
        </div>
        <div className="mt-20 grid gap-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_.7fr_.7fr_.7fr] lg:gap-16">
          <AppDownload config={config} locale={locale} />
          {config.footer.columns.map((column) => (
            <nav
              key={column.key}
              aria-label={getLocalizedValue(column.title, locale)}
            >
              <h3 className="mb-6 text-xl font-extrabold">
                {getLocalizedValue(column.title, locale)}
              </h3>
              <ul className="space-y-5 text-[15px] text-white/60">
                {column.links.slice(0, 3).map((link) => (
                  <li key={link.href}>
                    <Link
                      className="transition hover:text-[#ff754b]"
                      href={link.href}
                    >
                      {getLocalizedValue(link.label, locale)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>
    </footer>
  );
}

function BrandBlock({
  config,
  locale,
}: {
  config: SiteConfig;
  locale: "ar" | "en";
}) {
  return (
    <div className="max-w-lg lg:justify-self-start">
      <BrandLogo className="w-[150px]" inverse />
      <p className="mt-5 max-w-md text-base leading-7 text-white/85">
        {getLocalizedValue(config.footer.description, locale)}
      </p>
      <div className="mt-6 flex items-center gap-3">
        {config.footer.socials.map((social) => {
          const Icon =
            socialIcons[social.key as keyof typeof socialIcons] ?? Music2;
          return (
            <a
              aria-label={social.key}
              key={social.key}
              href={social.url}
              className="grid size-8 place-items-center text-white transition hover:-translate-y-0.5 hover:text-[#ff754b]"
            >
              <Icon size={19} />
            </a>
          );
        })}
      </div>
    </div>
  );
}

function AppDownload({
  config,
  locale,
}: {
  config: SiteConfig;
  locale: "ar" | "en";
}) {
  return (
    <div className="flex flex-col items-start text-start sm:col-span-2 lg:order-last lg:col-span-1 lg:pe-12">
      <h3 className="text-lg font-bold">
        {getLocalizedValue(config.footer.app.title, locale)}
      </h3>
      <p className="mt-2 text-sm leading-6 text-white/60">
        {getLocalizedValue(config.footer.app.subtitle, locale)}
      </p>
      <div
        className="mt-8 flex w-full flex-row flex-nowrap items-center justify-center gap-4"
        dir="ltr"
      >
        <a
          href={config.footer.app.googlePlay}
          className="store-badge"
          aria-label="Get it on Google Play"
        >
          <Image
            src="/google-play-icon.png"
            alt=""
            width={42}
            height={28}
            className="h-6 w-8 shrink-0 object-contain"
          />
          <span>
            <small>GET IT ON</small>
            <b>Google Play</b>
          </span>
        </a>
        <a
          href={config.footer.app.appStore}
          className="store-badge"
          aria-label="Download on the App Store"
        >
          <Image
            src="/apple-icon.png"
            alt=""
            width={39}
            height={47}
            className="h-7 w-6 shrink-0 object-contain"
          />
          <span>
            <small>Download on the</small>
            <b>App Store</b>
          </span>
        </a>
      </div>
    </div>
  );
}
