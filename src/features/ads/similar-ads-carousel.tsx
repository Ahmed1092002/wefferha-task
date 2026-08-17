"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Flame, Play } from "lucide-react";
import { useRef } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import type { Ad, Locale } from "@/types";

const SCROLL_DISTANCE = 320;
const CONTROL_CLASS =
  "grid size-12 place-items-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";

interface CarouselControlProps {
  direction: "previous" | "next";
  locale: Locale;
  label: string;
  onClick: () => void;
}

function CarouselControl({
  direction,
  locale,
  label,
  onClick,
}: CarouselControlProps) {
  const pointsLeft =
    (direction === "next" && locale === "ar") ||
    (direction === "previous" && locale === "en");
  const Icon = pointsLeft ? ChevronLeft : ChevronRight;
  const colorClass =
    direction === "next"
      ? "bg-black text-white hover:bg-primary"
      : "border border-line bg-[#e5e5e5] text-black hover:bg-black hover:text-white";

  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`${CONTROL_CLASS} ${colorClass}`}
    >
      <Icon aria-hidden="true" />
    </button>
  );
}

function CardMetric({
  value,
  icon,
}: {
  value: string;
  icon: "likes" | "views";
}) {
  return (
    <span dir="ltr" className="inline-flex items-center gap-2">
      <bdi>{value}</bdi>
      <span className="grid size-7 place-items-center rounded-full bg-foreground/10">
        <Image
          src={
            icon === "likes" ? "/card-likes-icon.png" : "/card-views-icon.png"
          }
          alt=""
          width={25}
          height={25}
          aria-hidden="true"
          className="size-[17px] object-contain dark:invert"
        />
      </span>
    </span>
  );
}

function SimilarAdCard({ ad, locale }: { ad: Ad; locale: Locale }) {
  return (
    <article className="min-h-[450px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-[27px] border border-line/40 bg-surface p-2.5 shadow-[0_12px_30px_rgba(15,23,42,.11)] sm:w-[315px] xl:w-[calc((100%_-_8rem)/5)]">
      <div className="relative aspect-[1.28/1] overflow-hidden rounded-[21px]">
        <Image
          src={ad.thumbnail}
          alt={getLocalizedValue(ad.title, locale)}
          fill
          sizes="(max-width: 640px) 82vw, 300px"
          className="object-cover transition duration-500 hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full border-2 border-primary bg-white px-3 py-1 text-[11px] font-bold text-primary">
          <Flame
            size={13}
            aria-hidden="true"
            className="me-1 inline fill-primary"
          />
          {getLocalizedValue(ad.badge, locale)}
        </span>
        <span className="absolute left-1/2 top-1/2 grid size-[56px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-lg">
          <Play size={23} aria-hidden="true" className="ms-1 fill-white" />
        </span>
      </div>

      <div className="px-3 pb-4 pt-5">
        <h3 className="flex items-center justify-start gap-2 text-start text-base font-extrabold leading-6">
          <span className="line-clamp-1">
            {getLocalizedValue(ad.title, locale)}
          </span>
          <span className="shrink-0" aria-hidden="true">
            😍
          </span>
        </h3>
        <div className="mt-4 flex items-center justify-between text-sm font-bold">
          <CardMetric value={formatNumber(ad.likes, locale)} icon="likes" />
          <CardMetric value={formatNumber(ad.views, locale)} icon="views" />
        </div>
        <div className="mt-4 flex justify-start">
          <p className="inline-flex items-center gap-2 rounded-full bg-foreground/[.06] px-3 py-1.5 text-xs text-foreground/75 dark:bg-white/10 dark:text-white/75">
            <Image
              src={ad.brand.logo}
              alt=""
              width={20}
              height={20}
              className="size-5 rounded-full object-cover"
            />
            {getLocalizedValue(ad.brand.name, locale)}
          </p>
        </div>
        <p className="mt-5 line-clamp-2 text-start text-[13px] leading-6 text-muted">
          {getLocalizedValue(ad.excerpt, locale)}
        </p>
      </div>
    </article>
  );
}

export function SimilarAdsCarousel({ ads }: { ads: Ad[] }) {
  const { locale } = usePreferences();
  const t = ui[locale];
  const scroller = useRef<HTMLDivElement>(null);

  const move = (direction: "previous" | "next") => {
    const multiplier = direction === "next" ? 1 : -1;
    const localeDirection = locale === "ar" ? -1 : 1;
    scroller.current?.scrollBy({
      left: multiplier * localeDirection * SCROLL_DISTANCE,
      behavior: "smooth",
    });
  };

  return (
    <section className="pb-32 pt-2" aria-labelledby="similar-title">
      <div className="mb-12 flex items-center justify-between">
        <h2 id="similar-title" className="text-3xl font-black sm:text-[40px]">
          {t.similar}{" "}
          <span className="text-primary" aria-hidden="true">
            ⚡
          </span>
        </h2>
        <div className="flex gap-3">
          <CarouselControl
            direction="previous"
            locale={locale}
            label={t.previous}
            onClick={() => move("previous")}
          />
          <CarouselControl
            direction="next"
            locale={locale}
            label={t.next}
            onClick={() => move("next")}
          />
        </div>
      </div>
      <div
        ref={scroller}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-8 scrollbar-hide focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        {ads.map((ad) => (
          <SimilarAdCard key={ad.id} ad={ad} locale={locale} />
        ))}
      </div>
    </section>
  );
}
