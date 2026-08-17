"use client";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Eye, Flame, Play } from "lucide-react";
import { useRef } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import type { Ad } from "@/types";

export function SimilarAdsCarousel({ ads }: { ads: Ad[] }) {
  const { locale } = usePreferences(); const t = ui[locale]; const scroller = useRef<HTMLDivElement>(null);
  const move = (direction: number) => scroller.current?.scrollBy({ left: direction * (locale === "ar" ? -320 : 320), behavior: "smooth" });
  return <section className="pb-16" aria-labelledby="similar-title"><div className="mb-5 flex items-center justify-between"><h2 id="similar-title" className="text-2xl font-black">{t.similar} <span className="text-primary">⚡</span></h2><div className="flex gap-2"><button aria-label={t.previous} onClick={() => move(-1)} className="grid size-10 place-items-center rounded-full border border-line bg-surface hover:bg-ink hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><ChevronRight className="rtl:hidden"/><ChevronLeft className="ltr:hidden"/></button><button aria-label={t.next} onClick={() => move(1)} className="grid size-10 place-items-center rounded-full bg-ink text-white hover:bg-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><ChevronLeft className="rtl:hidden"/><ChevronRight className="ltr:hidden"/></button></div></div>
    <div ref={scroller} tabIndex={0} className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scrollbar-hide focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{ads.map((ad) => <article key={ad.id} className="w-[78vw] max-w-[280px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-line bg-surface shadow-card sm:w-[240px]"><div className="relative aspect-[4/2.6] overflow-hidden"><Image src={ad.thumbnail} alt={getLocalizedValue(ad.title, locale)} fill sizes="280px" className="object-cover transition duration-500 hover:scale-105"/><span className="absolute start-3 top-3 rounded-full bg-white/90 px-2 py-1 text-[10px] font-bold text-primary"><Flame size={11} className="me-1 inline fill-primary"/>{getLocalizedValue(ad.badge, locale)}</span><span className="absolute left-1/2 top-1/2 grid size-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-lg"><Play size={18} className="fill-white"/></span></div><div className="p-4"><h3 className="line-clamp-1 font-extrabold">{getLocalizedValue(ad.title, locale)}</h3><p className="mt-1 text-xs text-muted">{getLocalizedValue(ad.brand.name, locale)}</p><div className="mt-3 flex items-center gap-1 text-xs text-muted"><Eye size={13}/>{formatNumber(ad.views, locale)} {t.views}</div></div></article>)}</div>
  </section>;
}
