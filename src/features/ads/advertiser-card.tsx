"use client";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import type { Brand } from "@/types";

export function AdvertiserCard({ brand }: { brand: Brand }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <aside className="lg:sticky lg:top-32">
    <div className="rounded-[24px] bg-surface p-6 shadow-[0_8px_22px_rgba(15,23,42,.08)]">
      <div className="mb-5 flex items-center justify-end gap-2"><span className="rounded-full bg-muted/20 px-3 py-1.5 text-sm font-medium">{getLocalizedValue(brand.name, locale)}</span><Image src={brand.logo} alt="" width={36} height={36} className="size-9 rounded-full object-cover"/></div>
      <p className="text-end text-[15px] leading-7 text-muted">{getLocalizedValue(brand.description, locale)} {getLocalizedValue(brand.description, locale)}</p>
    </div>
    <div className="mt-4 flex items-center justify-between gap-3"><p className="max-w-[185px] text-end text-xs leading-5 text-foreground/75">{t.advertiserHint}</p><a href={brand.website} target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">{t.visit}<ChevronLeft size={17} className="ltr:rotate-180"/></a></div>
  </aside>;
}
