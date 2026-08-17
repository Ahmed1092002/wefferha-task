"use client";
import { useEffect, useRef } from "react";
import { CalendarDays, Eye, WalletCards } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import { formatDate, formatNumber } from "@/lib/utils";
import { registerView } from "@/lib/api/endpoints";
import type { Ad } from "@/types";

export function VideoSection({ ad }: { ad: Ad }) {
  const { locale } = usePreferences(); const t = ui[locale]; const sent = useRef(false);
  const onPlay = () => { if (!sent.current) { sent.current = true; void registerView(ad.id).catch(() => undefined); } };
  useEffect(() => { const timer = setTimeout(() => { if (!sent.current) { sent.current = true; void registerView(ad.id).catch(() => undefined); } }, 3000); return () => clearTimeout(timer); }, [ad.id]);
  return <section>
    <div className="overflow-hidden rounded-[26px] border border-line bg-black shadow-card"><video className="aspect-video w-full object-cover" controls preload="metadata" poster={ad.poster} onPlay={onPlay}><source src={ad.videoUrl} type="video/mp4" />Your browser does not support video.</video></div>
    <div className="mt-6"><div className="mb-3 flex flex-wrap items-center gap-2"><span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">{getLocalizedValue(ad.badge, locale)}</span><span className="rounded-full bg-muted px-3 py-1 text-xs">{ad.category.icon} {getLocalizedValue(ad.category.name, locale)}</span></div>
      <h1 className="text-2xl font-black leading-tight sm:text-3xl">{getLocalizedValue(ad.title, locale)} 🔥</h1>
      <p className="mt-3 max-w-4xl text-sm leading-7 text-muted sm:text-base">{getLocalizedValue(ad.description, locale)}</p>
      <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-y border-line py-4 text-sm"><div className="flex items-center gap-2"><Eye size={17} className="text-primary"/><dt>{t.views}</dt><dd className="font-extrabold">{formatNumber(ad.views, locale)}</dd></div><div className="flex items-center gap-2"><CalendarDays size={17} className="text-primary"/><dt>{t.published}</dt><dd className="font-extrabold">{formatDate(ad.publishedAt, locale)}</dd></div><div className="flex items-center gap-2"><WalletCards size={17} className="text-primary"/><dt>{t.budget}</dt><dd className="font-extrabold">{formatNumber(ad.budget.amount, locale)} {ad.budget.currency}</dd></div></dl>
    </div>
  </section>;
}
