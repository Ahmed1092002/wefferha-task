"use client";
import { useEffect, useState } from "react";
import { getAd, getBrand, getCategories, getConfig, getSimilarAds } from "@/lib/api/endpoints";
import { testingQuery } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { CTASection, Footer } from "@/components/layout/cta-footer";
import { LoadingSkeleton, ErrorState, EmptyState } from "@/components/ui/states";
import { VideoSection } from "./video-section";
import { AdvertiserCard } from "./advertiser-card";
import { AdActions } from "./ad-actions";
import { OffersSection } from "@/features/offers/offers-section";
import { SimilarAdsCarousel } from "./similar-ads-carousel";
import { CategoriesStrip } from "@/features/categories/categories-strip";
import type { Ad, Brand, Category, SiteConfig } from "@/types";

type Resource<T> = { data: T | null; loading: boolean; error: boolean };
const initial = <T,>(): Resource<T> => ({ data: null, loading: true, error: false });

export function MothmerPage() {
  const [config, setConfig] = useState<Resource<SiteConfig>>(initial());
  const [ad, setAd] = useState<Resource<Ad>>(initial());
  const [brand, setBrand] = useState<Resource<Brand>>(initial());
  const [similar, setSimilar] = useState<Resource<Ad[]>>(initial());
  const [categories, setCategories] = useState<Resource<Category[]>>(initial());
  const [reload, setReload] = useState(0);

  useEffect(() => { let active = true; const set = <T,>(setter: React.Dispatch<React.SetStateAction<Resource<T>>>, promise: Promise<T>) => promise.then((data) => { if (active) setter({ data, loading: false, error: false }); }).catch(() => { if (active) setter({ data: null, loading: false, error: true }); });
    setConfig(initial()); setAd(initial()); setSimilar(initial()); setCategories(initial());
    void set(setConfig, getConfig(testingQuery("config")));
    void set(setCategories, getCategories(testingQuery("categories")));
    void set(setSimilar, getSimilarAds("ad_001", testingQuery("similar")));
    getAd("ad_001", testingQuery("ad")).then((adData) => { if (!active) return; setAd({ data: adData, loading: false, error: false }); setBrand(initial()); void set(setBrand, getBrand(adData.brandId, testingQuery("brand"))); }).catch(() => { if (active) { setAd({ data: null, loading: false, error: true }); setBrand({ data: null, loading: false, error: true }); } });
    return () => { active = false; };
  }, [reload]);

  return <div className="min-h-screen bg-background text-foreground">
    {config.data ? <Header config={config.data}/> : <div className="h-[76px] border-b border-line"><LoadingSkeleton className="mx-auto mt-4 h-11 max-w-6xl"/></div>}
    <main className="mx-auto max-w-6xl px-5 pt-10 lg:px-8 lg:pt-14">
      {ad.loading ? <div className="grid gap-7 lg:grid-cols-[1fr_290px]"><LoadingSkeleton className="h-[560px]"/><LoadingSkeleton className="h-72"/></div> : ad.error || !ad.data ? <ErrorState retry={() => setReload((n) => n + 1)}/> : <><div className="grid items-start gap-7 lg:grid-cols-[1fr_290px]"><div><VideoSection ad={ad.data}/><AdActions ad={ad.data}/></div>{brand.loading ? <LoadingSkeleton className="h-72"/> : brand.error || !brand.data ? <ErrorState retry={() => setReload((n) => n + 1)}/> : <AdvertiserCard brand={brand.data}/>}</div><OffersSection adId={ad.data.id}/></>}
      {similar.loading ? <LoadingSkeleton className="mb-16 h-72"/> : similar.error ? <div className="mb-16"><ErrorState retry={() => setReload((n) => n + 1)}/></div> : !similar.data?.length ? <div className="mb-16"><EmptyState/></div> : <SimilarAdsCarousel ads={similar.data}/>} 
      {categories.loading ? <LoadingSkeleton className="mb-12 h-14"/> : categories.error ? <div className="mb-12"><ErrorState retry={() => setReload((n) => n + 1)}/></div> : !categories.data?.length ? <div className="mb-12"><EmptyState/></div> : <CategoriesStrip categories={categories.data}/>} 
    </main>
    {config.data ? <><CTASection cta={config.data.cta}/><Footer config={config.data}/></> : config.error ? <div className="mx-auto max-w-6xl px-5 pb-10"><ErrorState retry={() => setReload((n) => n + 1)}/></div> : <LoadingSkeleton className="h-96 rounded-none"/>}
  </div>;
}
