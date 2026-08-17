"use client";

import Image from "next/image";
import { Search, Sparkles, Star, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";
import { usePreferences } from "@/components/providers/preferences-provider";
import {
  EmptyState,
  ErrorState,
  LoadingSkeleton,
} from "@/components/ui/states";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { getOffers } from "@/lib/api/endpoints";
import { ui } from "@/lib/i18n";
import { formatNumber, testingQuery } from "@/lib/utils";
import type { Offer } from "@/types";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchInput({ value, onChange }: SearchInputProps) {
  const { locale } = usePreferences();
  const t = ui[locale];

  return (
    <label className="relative block w-full sm:max-w-xs">
      <span className="sr-only">{t.search}</span>
      <Search
        size={16}
        aria-hidden="true"
        className="absolute start-4 top-1/2 -translate-y-1/2 text-muted"
      />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={t.search}
        className="h-11 w-full rounded-full border border-line bg-background ps-11 pe-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </label>
  );
}

export function OfferCard({ offer }: { offer: Offer }) {
  const { locale } = usePreferences();
  const t = ui[locale];
  const [supported, setSupported] = useState(false);

  return (
    <article className="flex min-h-[74px] items-center justify-between gap-4 border-t border-line px-4 first:border-t-0 sm:px-6">
      <div className="flex min-w-0 items-center gap-3">
        <Image
          src={offer.influencer.avatar}
          alt={offer.influencer.name}
          width={44}
          height={44}
          className="size-11 rounded-full object-cover"
        />
        <div className="min-w-0 text-start">
          <h3 className="truncate text-[15px] font-bold">
            {offer.influencer.name}
          </h3>
          <div className="flex items-center gap-1 text-xs text-muted">
            <Star
              size={12}
              aria-hidden="true"
              className="fill-amber-400 text-amber-400"
            />
            <bdi dir={locale === "ar" ? "ltr" : "auto"}>
              {formatNumber(offer.influencer.followers, locale)}
            </bdi>
          </div>
        </div>
      </div>
      <button
        type="button"
        aria-pressed={supported}
        onClick={() => setSupported((current) => !current)}
        className={`inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary ${supported ? "bg-primary text-white" : "bg-[#e8e8e8] text-black hover:bg-primary hover:text-white"}`}
      >
        <ThumbsUp size={16} aria-hidden="true" className={supported ? "fill-white" : ""} />
        {supported ? t.supported : t.support}
      </button>
    </article>
  );
}

function OffersSkeleton() {
  return (
    <div className="space-y-2 py-2">
      {Array.from({ length: 3 }, (_, index) => (
        <LoadingSkeleton key={index} className="h-16" showLabel={index === 0} />
      ))}
    </div>
  );
}

export function OffersSection({ adId }: { adId: string }) {
  const { locale } = usePreferences();
  const t = ui[locale];
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebouncedValue(query.trim(), 350);
  const [offers, setOffers] = useState<Offer[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(
      (testingQuery("offers") || "?").slice(1),
    );
    if (debouncedQuery) params.set("q", debouncedQuery);
    else params.set("limit", "5");

    setLoading(true);
    setError(false);
    getOffers(adId, `?${params.toString()}`)
      .then((response) => {
        if (active) setOffers(response.data);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [adId, debouncedQuery, retryCount]);

  let listContent;
  if (loading) listContent = <OffersSkeleton />;
  else if (error) listContent = <ErrorState retry={() => setRetryCount((count) => count + 1)} />;
  else if (!offers?.length) listContent = <EmptyState />;
  else listContent = <div>{offers.map((offer) => <OfferCard key={offer.id} offer={offer} />)}</div>;

  return (
    <section
      className="py-10 lg:me-auto lg:w-[calc(100%-464px)]"
      aria-labelledby="offers-title"
    >
      <div className="overflow-hidden rounded-[24px] bg-surface px-5 py-5 shadow-[0_8px_24px_rgba(15,23,42,.07)]">
        <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <h2 id="offers-title" className="inline-flex items-center justify-start gap-2 text-xl font-black">
            {t.offers}
            <Sparkles size={20} aria-hidden="true" className="text-primary" />
          </h2>
          <SearchInput value={query} onChange={setQuery} />
        </div>
        {listContent}
      </div>
    </section>
  );
}
