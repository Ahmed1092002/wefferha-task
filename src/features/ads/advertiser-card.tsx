"use client";
import Image from "next/image";
import { ChevronLeft } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import type { Brand } from "@/types";

export function AdvertiserCard({ brand }: { brand: Brand }) {
  const { locale } = usePreferences();
  const t = ui[locale];
  return (
    <aside className="lg:sticky lg:top-32">
      <div className="rounded-[24px] bg-surface px-7 pb-7 pt-6 shadow-[0_9px_25px_rgba(15,23,42,.10)]">
        <div className="mb-5 flex justify-start">
          <span className="inline-flex items-center gap-2 rounded-full bg-muted/10 py-1 pe-1 ps-3 text-sm font-medium">
            <Image
              src={brand.logo}
              alt=""
              width={32}
              height={32}
              className="size-8 rounded-full object-cover"
              />
              <span>{getLocalizedValue(brand.name, locale)}</span>
          </span>
        </div>
        <p className="text-end text-[15px] leading-7 text-muted">
          {getLocalizedValue(brand.description, locale)}{" "}
          {getLocalizedValue(brand.description, locale)}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <a
          href={brand.website}
          
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white transition hover:brightness-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          {t.visit}
          <ChevronLeft size={17} className="ltr:rotate-180" />
        </a>
        <p className="max-w-[185px] text-end text-xs leading-5 text-foreground/75">
          {t.advertiserHint}
        </p>
      </div>
    </aside>
  );
}
