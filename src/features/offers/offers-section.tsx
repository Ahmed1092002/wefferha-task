"use client";
import Image from "next/image";
import { BadgeCheck, Search, Star, ThumbsUp } from "lucide-react";
import { useEffect, useState } from "react";
import { getOffers } from "@/lib/api/endpoints";
import { getLocalizedValue, ui } from "@/lib/i18n";
import { formatNumber, testingQuery } from "@/lib/utils";
import { usePreferences } from "@/components/providers/preferences-provider";
import { EmptyState, ErrorState, LoadingSkeleton } from "@/components/ui/states";
import type { Offer, PaginationMeta } from "@/types";

export function SearchInput({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <label className="relative block w-full sm:max-w-xs"><span className="sr-only">{t.search}</span><Search size={16} className="absolute start-4 top-1/2 -translate-y-1/2 text-muted"/><input value={value} onChange={(event) => onChange(event.target.value)} placeholder={t.search} className="h-11 w-full rounded-full border border-line bg-background ps-11 pe-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20" /></label>;
}

export function OfferCard({ offer }: { offer: Offer }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <article className="grid items-center gap-4 border-t border-line px-4 py-4 first:border-t-0 sm:grid-cols-[1fr_auto] sm:px-6"><div className="flex min-w-0 items-center gap-3"><Image src={offer.influencer.avatar} alt={offer.influencer.name} width={48} height={48} className="size-12 rounded-full object-cover"/><div className="min-w-0"><h3 className="flex items-center gap-1 truncate font-extrabold">{offer.influencer.name}{offer.influencer.verified && <BadgeCheck size={16} className="fill-blue-500 text-white"/>}</h3><div className="flex flex-wrap gap-x-3 text-xs text-muted"><span>{offer.influencer.handle}</span><span><Star size={12} className="me-1 inline fill-amber-400 text-amber-400"/>{offer.influencer.rating}</span><span>{formatNumber(offer.influencer.followers, locale)} {t.followers}</span></div><p className="mt-1 line-clamp-1 text-xs text-muted">{getLocalizedValue(offer.note, locale)}</p></div></div><div className="flex items-center justify-between gap-4 sm:justify-end"><div className="text-end"><p className="text-xs text-muted">{t.price}</p><p className="font-black">{formatNumber(offer.price.amount, locale)} {offer.price.currency}</p></div><span className="hidden rounded-full bg-muted px-3 py-1 text-xs md:block">{offer.deliveryDays} {t.days}</span><button className="inline-flex items-center gap-1 rounded-full bg-muted px-4 py-2 text-xs font-bold transition hover:bg-primary hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"><ThumbsUp size={14}/>{t.support}</button></div></article>;
}

export function OffersSection({ adId }: { adId: string }) {
  const { locale } = usePreferences(); const t = ui[locale]; const [query, setQuery] = useState(""); const [debounced, setDebounced] = useState(""); const [offers, setOffers] = useState<Offer[] | null>(null); const [meta, setMeta] = useState<PaginationMeta | undefined>(); const [loading, setLoading] = useState(true); const [error, setError] = useState(false); const [nonce, setNonce] = useState(0);
  useEffect(() => { const timer = setTimeout(() => setDebounced(query.trim()), 350); return () => clearTimeout(timer); }, [query]);
  useEffect(() => { let active = true; setLoading(true); setError(false); const params = new URLSearchParams((testingQuery("offers") || "?").slice(1)); if (debounced) params.set("q", debounced); else params.set("limit", "5"); getOffers(adId, `?${params.toString()}`).then((response) => { if (active) { setOffers(response.data); setMeta(response.meta); } }).catch(() => { if (active) setError(true); }).finally(() => { if (active) setLoading(false); }); return () => { active = false; }; }, [adId, debounced, nonce]);
  return <section className="py-14" aria-labelledby="offers-title"><div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><div><h2 id="offers-title" className="text-2xl font-black">{t.offers} <span className="text-primary">✓</span></h2>{meta && <p className="mt-1 text-xs text-muted">{formatNumber(meta.total, locale)} {t.offers}</p>}</div><SearchInput value={query} onChange={setQuery}/></div>
    {loading ? <div className="space-y-2 rounded-[26px] border border-line bg-surface p-4"><LoadingSkeleton className="h-20"/><LoadingSkeleton className="h-20"/><LoadingSkeleton className="h-20"/></div> : error ? <ErrorState retry={() => setNonce((n) => n + 1)}/> : !offers?.length ? <EmptyState/> : <div className="overflow-hidden rounded-[26px] border border-line bg-surface shadow-card">{offers.map((offer) => <OfferCard key={offer.id} offer={offer}/>)}</div>}
  </section>;
}
