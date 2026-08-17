"use client";
import { useEffect, useState } from "react";
import { getAd, getBrand, getConfig, getSimilarAds } from "@/lib/api/endpoints";
import { testingQuery } from "@/lib/utils";
import { Header } from "@/components/layout/header";
import { CTASection, Footer } from "@/components/layout/cta-footer";
import {
  LoadingSkeleton,
  ErrorState,
  EmptyState,
} from "@/components/ui/states";
import { VideoSection } from "./video-section";
import { AdvertiserCard } from "./advertiser-card";
import { AdActions } from "./ad-actions";
import { OffersSection } from "@/features/offers/offers-section";
import { SimilarAdsCarousel } from "./similar-ads-carousel";
import type { Ad, Brand, SiteConfig } from "@/types";

type Resource<T> = { data: T | null; loading: boolean; error: boolean };
const initial = <T,>(): Resource<T> => ({
  data: null,
  loading: true,
  error: false,
});

export function MothmerPage() {
  const [config, setConfig] = useState<Resource<SiteConfig>>(initial());
  const [ad, setAd] = useState<Resource<Ad>>(initial());
  const [brand, setBrand] = useState<Resource<Brand>>(initial());
  const [similar, setSimilar] = useState<Resource<Ad[]>>(initial());
  const [reload, setReload] = useState(0);

  useEffect(() => {
    let active = true;
    const set = <T,>(
      setter: React.Dispatch<React.SetStateAction<Resource<T>>>,
      promise: Promise<T>,
    ) =>
      promise
        .then((data) => {
          if (active) setter({ data, loading: false, error: false });
        })
        .catch(() => {
          if (active) setter({ data: null, loading: false, error: true });
        });
    setConfig(initial());
    setAd(initial());
    setSimilar(initial());
    void set(setConfig, getConfig(testingQuery("config")));
    void set(setSimilar, getSimilarAds("ad_001", testingQuery("similar")));

    getAd("ad_001", testingQuery("ad"))
      .then((adData) => {
        if (!active) return;
        setAd({ data: adData, loading: false, error: false });
        setBrand(initial());
        void set(setBrand, getBrand(adData.brandId, testingQuery("brand")));
      })
      .catch(() => {
        if (active) {
          setAd({ data: null, loading: false, error: true });
          setBrand({ data: null, loading: false, error: true });
        }
      });
    return () => {
      active = false;
    };
  }, [reload]);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {config.data ? (
        <Header config={config.data} />
      ) : config.error ? (
        <div className="mx-auto max-w-6xl px-5 py-4">
          <ErrorState retry={() => setReload((n) => n + 1)} />
        </div>
      ) : !config.loading ? (
        <div className="mx-auto max-w-6xl px-5 py-4"><EmptyState /></div>
      ) : (
        <div className="h-[76px] border-b border-line">
          <LoadingSkeleton className="mx-auto mt-4 h-11 max-w-6xl" showLabel />
        </div>
      )}
      <main className="mx-auto max-w-[1470px] px-5 pt-9 lg:px-0 lg:pt-9">
        {ad.loading ? (
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_432px]">
            <LoadingSkeleton className="h-[640px]" showLabel />
            <LoadingSkeleton className="h-72" showLabel />
          </div>
        ) : ad.error ? (
          <ErrorState retry={() => setReload((n) => n + 1)} />
        ) : !ad.data ? (
          <EmptyState />
        ) : (
          <>
            <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_432px]">
              <div>
                <VideoSection
                  ad={ad.data}
                  actions={<AdActions ad={ad.data} />}
                />
              </div>
              {brand.loading ? (
                <LoadingSkeleton className="h-72" showLabel />
              ) : brand.error ? (
                <ErrorState retry={() => setReload((n) => n + 1)} />
              ) : !brand.data ? (
                <EmptyState />
              ) : (
                <AdvertiserCard brand={brand.data} />
              )}
            </div>
            <OffersSection adId={ad.data.id} />
          </>
        )}
        {similar.loading ? (
          <LoadingSkeleton className="mb-16 h-72" showLabel />
        ) : similar.error ? (
          <div className="mb-16">
            <ErrorState retry={() => setReload((n) => n + 1)} />
          </div>
        ) : !similar.data?.length ? (
          <div className="mb-16">
            <EmptyState />
          </div>
        ) : (
          <SimilarAdsCarousel ads={similar.data} />
        )}
      </main>
      {config.data ? (
        <div className="footer-night relative isolate overflow-hidden">
          <video
            className="footer-background-video absolute inset-0 -z-20 size-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
          >
            <source src="/footer-technology-blue.mp4" type="video/mp4" />
          </video>
          <div
            className="absolute inset-0 -z-10 bg-[#080f19]/55"
            aria-hidden="true"
          />
          <CTASection cta={config.data.cta} />
          <Footer config={config.data} />
        </div>
      ) : config.error ? (
        <div className="mx-auto max-w-6xl px-5 pb-10">
          <ErrorState retry={() => setReload((n) => n + 1)} />
        </div>
      ) : !config.loading ? (
        <div className="mx-auto max-w-6xl px-5 pb-10"><EmptyState /></div>
      ) : (
        <LoadingSkeleton className="h-96 rounded-none" showLabel />
      )}
    </div>
  );
}
