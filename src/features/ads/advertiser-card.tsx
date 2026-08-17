"use client";
import Image from "next/image";
import { BadgeCheck, ExternalLink } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import type { Brand } from "@/types";

export function AdvertiserCard({ brand }: { brand: Brand }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <aside className="rounded-[26px] border border-line bg-surface p-6 shadow-card lg:sticky lg:top-28">
    <p className="mb-4 text-xs font-bold uppercase tracking-wider text-muted">{t.advertiser}</p><div className="flex items-center gap-3"><Image src={brand.logo} alt={getLocalizedValue(brand.name, locale)} width={58} height={58} className="rounded-2xl"/><div><h2 className="flex items-center gap-1 text-lg font-black">{getLocalizedValue(brand.name, locale)}{brand.verified && <BadgeCheck size={18} className="fill-blue-500 text-white" />}</h2><span className="text-xs text-muted">@{brand.id.replace("brand_", "")}</span></div></div>
    <p className="mt-5 text-sm leading-7 text-muted">{getLocalizedValue(brand.description, locale)}</p><a href={brand.website} target="_blank" rel="noreferrer" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t.visit}<ExternalLink size={15}/></a>
  </aside>;
}
