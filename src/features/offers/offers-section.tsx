"use client";
import Image from "next/image";
import { Search, Sparkles, Star, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";
import { getOffers } from "@/lib/api/endpoints";
import { ui } from "@/lib/i18n";
import { formatNumber, testingQuery } from "@/lib/utils";
import { usePreferences } from "@/components/providers/preferences-provider";
import { EmptyState, ErrorState, LoadingSkeleton } from "@/components/ui/states";
import type { Offer } from "@/types";

export function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <label className="relative block w-full sm:max-w-xs"><span className="sr-only">{t.search}</span><Search size={16} className="absolute start-4 top-1/2 -translate-y-1/2 text-muted"/><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={t.search} className="h-11 w-full rounded-full border border-line bg-background ps-11 pe-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" /></label>;
}

export function OfferCard({ offer }: { offer: Offer }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <article className="flex min-h-[74px] items-center justify-between gap-4 border-t border-line px-4 first:border-t-0 sm:px-6"><div className="flex min-w-0 items-center gap-3"><Image src={offer.influencer.avatar} alt={offer.influencer.name} width={44} height={44} className="size-11 rounded-full object-cover"/><div className="min-w-0 text-end"><h3 className="truncate text-[15px] font-bold">{offer.influencer.name}</h3><div className="flex items-center gap-1 text-xs text-muted"><span>{formatNumber(offer.influencer.followers, locale)}</span><Star size={12} className="fill-amber-400 text-amber-400"/></div></div></div><button className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#e8e8e8] px-5 py-2.5 text-xs font-bold text-black transition hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><ThumbsUp size={16}/>{t.support}</button></article>;
}

export function OffersSection({ adId }: { adId: string }) {
  const { locale } = usePreferences(); const t = ui[locale]; const [query, setQuery] = useState(""); const [debounced, setDebounced] = useState(""); const [offers, setOffers] = useState<Offer[] | null>(null); const [loading, setLoading] = useState(true); const [error, setError] = useState(false); const [nonce, setNonce] = useState(0);
  useEffect(() => { const timer = setTimeout(() => setDebounced(query.trim()), 350); return () => clearTimeout(timer); }, [query]);
  useEffect(() => { let active = true; setLoading(true); setError(false); const params = new URLSearchParams((testingQuery("offers") || "?").slice(1)); if (debounced) params.set("q", debounced); else params.set("limit", "5"); getOffers(adId, `?${params.toString()}`).then((response) => { if (active) setOffers(response.data); }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [adId, debounced, nonce]);
  return <section className="py-10 lg:me-auto lg:w-[calc(100%-464px)]" aria-labelledby="offers-title">
    {loading ? <div className="space-y-2 rounded-[24px] bg-surface p-4"><LoadingSkeleton className="h-16"/><LoadingSkeleton className="h-16"/><LoadingSkeleton className="h-16"/></div> : error ? <ErrorState retry={() => setNonce((n) => n + 1)}/> : !offers?.length ? <EmptyState/> : <div className="overflow-hidden rounded-[24px] bg-surface px-5 py-5 shadow-[0_8px_24px_rgba(15,23,42,.07)]"><div className="mb-5 flex flex-col-reverse justify-between gap-4 sm:flex-row sm:items-center"><SearchInput value={query} onChange={setQuery}/><h2 id="offers-title" className="inline-flex items-center justify-end gap-2 text-xl font-black">{t.offers}<Sparkles size={20} className="text-primary"/></h2></div><div>{offers.map((offer) => <OfferCard key={offer.id} offer={offer}/>)}</div></div>}
  </section>;
}
