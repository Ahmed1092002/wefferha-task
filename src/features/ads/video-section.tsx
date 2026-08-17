"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Maximize,
  Pause,
  Play,
  Settings,
  SkipBack,
  SkipForward,
  Volume2,
} from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue } from "@/lib/i18n";
import { registerView } from "@/lib/api/endpoints";
import type { Ad } from "@/types";

export function VideoSection({ ad, actions }: { ad: Ad; actions: ReactNode }) {
  const { locale } = usePreferences();
  const sent = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const onPlay = () => {
    if (!sent.current) {
      sent.current = true;
      void registerView(ad.id).catch(() => undefined);
    }
  };
  const togglePlayback = async () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) await video.play();
    else video.pause();
  };
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sent.current) {
        sent.current = true;
        void registerView(ad.id).catch(() => undefined);
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [ad.id]);
  return (
    <section>
      <div className="rounded-[24px] bg-surface p-4 shadow-[0_8px_24px_rgba(15,23,42,.08)]">
        <div className="group relative overflow-hidden rounded-[16px] bg-black">
          <video
            ref={videoRef}
            className="aspect-[1.98/1] w-full object-cover"
            preload="metadata"
            poster={ad.poster}
            onPlay={() => {
              onPlay();
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
          >
            <source src={ad.videoUrl} type="video/mp4" />
            Your browser does not support video.
          </video>
          <button
            onClick={() => void togglePlayback()}
            aria-label={playing ? "Pause video" : "Play video"}
            className="absolute left-1/2 top-1/2 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-[0_12px_35px_rgba(249,115,22,.4)] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            {playing ? (
              <Pause size={28} className="fill-white" />
            ) : (
              <Play size={31} className="ms-1 fill-white" />
            )}
          </button>
          <span className="absolute bottom-4 left-4 rounded-full border border-primary bg-white px-3 py-1 text-xs font-bold text-primary">
            🔥 {getLocalizedValue(ad.badge, locale)}
          </span>
        </div>
        <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-line">
          <div className="h-full w-[37%] bg-primary" />
        </div>
        <div className="flex h-11 items-center justify-between text-xs">
          <div className="flex items-center gap-5">
            <button aria-label="Fullscreen" className="hover:text-primary">
              <Maximize size={21} />
            </button>
            <button aria-label="Settings" className="hover:text-primary">
              <Settings size={21} />
            </button>
          </div>
          <div className="flex items-center gap-4">
            <span>
              10:53 /{" "}
              <span className="text-primary">
                {Math.floor(ad.durationSeconds / 60)}:
                {String(ad.durationSeconds % 60).padStart(2, "0")}
              </span>
            </span>
            <Volume2 size={19} />
            <SkipBack size={20} className="fill-current" />
            <button
              onClick={() => void togglePlayback()}
              aria-label={playing ? "Pause video" : "Play video"}
            >
              {playing ? (
                <Pause size={20} className="fill-current" />
              ) : (
                <Play size={20} className="fill-current" />
              )}
            </button>
            <SkipForward size={20} className="fill-current" />
          </div>
        </div>
      </div>
      <div className="mt-7">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(460px,.9fr)] xl:items-center">
          <h1 className="text-start text-2xl font-black leading-tight sm:text-[30px]">
            {getLocalizedValue(ad.title, locale)} 😍
          </h1>
          {actions}
        </div>
        <p className="mt-4 text-start text-[15px] leading-7 text-muted">
          {getLocalizedValue(ad.description, locale)}
        </p>
      </div>
    </section>
  );
}
