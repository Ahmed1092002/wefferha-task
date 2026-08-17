"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Maximize, Pause, Play, RefreshCw, Settings, SkipBack, SkipForward, Volume2, VolumeX } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { getLocalizedValue, ui } from "@/lib/i18n";
import { registerView } from "@/lib/api/endpoints";
import type { Ad } from "@/types";

function formatMediaTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const minutes = Math.floor(seconds / 60);
  return `${minutes}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;
}

export function VideoSection({ ad, actions }: { ad: Ad; actions: ReactNode }) {
  const { locale } = usePreferences();
  const t = ui[locale];
  const sent = useRef(false);
  const playPending = useRef(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(ad.durationSeconds);

  const registerFirstView = () => {
    if (sent.current) return;
    sent.current = true;
    void registerView(ad.id).catch(() => undefined);
  };

  const togglePlayback = () => {
    const video = videoRef.current;
    if (!video || videoError || playPending.current) return;

    if (video.paused) {
      playPending.current = true;
      void video
        .play()
        .catch((error: unknown) => {
          if (!(error instanceof DOMException && error.name === "AbortError")) {
            setVideoError(true);
            setPlaying(false);
          }
        })
        .finally(() => {
          playPending.current = false;
        });
    } else {
      video.pause();
    }
  };

  const seekBy = (seconds: number) => {
    const video = videoRef.current;
    if (!video || videoError) return;
    video.currentTime = Math.min(Math.max(video.currentTime + seconds, 0), duration);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const enterFullscreen = () => {
    const video = videoRef.current;
    if (!video?.requestFullscreen) return;
    void video.requestFullscreen().catch(() => undefined);
  };

  const retryVideo = () => {
    const video = videoRef.current;
    if (!video || playPending.current) return;

    setVideoError(false);
    setCurrentTime(0);
    video.load();
    playPending.current = true;
    void video
      .play()
      .catch((error: unknown) => {
        if (!(error instanceof DOMException && error.name === "AbortError")) {
          setVideoError(true);
          setPlaying(false);
        }
      })
      .finally(() => {
        playPending.current = false;
      });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (sent.current) return;
      sent.current = true;
      void registerView(ad.id).catch(() => undefined);
    }, 3000);
    return () => clearTimeout(timer);
  }, [ad.id]);

  const progress = duration > 0 ? Math.min((currentTime / duration) * 100, 100) : 0;

  return (
    <section>
      <div className="rounded-[24px] bg-surface p-4 shadow-[0_8px_24px_rgba(15,23,42,.08)]">
        <div className="group relative aspect-[1.98/1] overflow-hidden rounded-[16px] bg-black">
          <video
            ref={videoRef}
            className="size-full object-cover"
            preload="metadata"
            poster={ad.poster}
            onLoadedMetadata={(event) => setDuration(event.currentTarget.duration || ad.durationSeconds)}
            onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            onPlay={() => {
              registerFirstView();
              setPlaying(true);
            }}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onError={() => {
              setVideoError(true);
              setPlaying(false);
            }}
          >
            <source src={ad.videoUrl} type="video/mp4" />
            <p>{t.videoUnavailable}</p>
          </video>

          {videoError ? (
            <div className="absolute inset-0">
              <Image src={ad.poster} alt={getLocalizedValue(ad.title, locale)} fill sizes="(max-width: 1024px) 100vw, 980px" className="object-cover" />
              <p role="alert" className="sr-only">{t.videoUnavailable}</p>
              <button
                type="button"
                onClick={retryVideo}
                className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-extrabold text-white shadow-[0_10px_28px_rgba(0,0,0,.35)] transition hover:brightness-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <RefreshCw size={17} aria-hidden="true" />
                {t.retryVideo}
              </button>
            </div>
          ) : (
            <button type="button" onClick={togglePlayback} aria-label={playing ? t.pauseVideo : t.playVideo} className="absolute left-1/2 top-1/2 grid size-[72px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-primary text-white shadow-[0_12px_35px_rgba(249,115,22,.4)] transition hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white">
              {playing ? <Pause size={28} className="fill-white" aria-hidden="true" /> : <Play size={31} className="ms-1 fill-white" aria-hidden="true" />}
            </button>
          )}

          <span className="absolute bottom-4 left-4 rounded-full border border-primary bg-white px-3 py-1 text-xs font-bold text-primary">
            🔥 {getLocalizedValue(ad.badge, locale)}
          </span>
        </div>

        {!videoError && (
          <>
            <div className="mt-4 h-[3px] overflow-hidden rounded-full bg-line" aria-hidden="true">
              <div className="h-full bg-primary transition-[width]" style={{ width: `${progress}%` }} />
            </div>

            <div className="flex min-h-11 flex-wrap items-center justify-between gap-3 py-2 text-xs" dir="ltr">
              <div className="flex items-center gap-5">
                <button type="button" onClick={enterFullscreen} aria-label={t.fullscreen} className="hover:text-primary">
                  <Maximize size={21} aria-hidden="true" />
                </button>
                <span aria-hidden="true" className="opacity-60"><Settings size={21} /></span>
              </div>
              <div className="flex items-center gap-3 sm:gap-4">
                <span className="tabular-nums"><span className="text-primary">{formatMediaTime(currentTime)}</span> / {formatMediaTime(duration)}</span>
                <button type="button" onClick={toggleMute} aria-label={muted ? t.unmute : t.mute} className="hover:text-primary">
                  {muted ? <VolumeX size={19} aria-hidden="true" /> : <Volume2 size={19} aria-hidden="true" />}
                </button>
                <button type="button" onClick={() => seekBy(-10)} aria-label={t.rewind} className="hover:text-primary"><SkipBack size={20} className="fill-current" aria-hidden="true" /></button>
                <button type="button" onClick={togglePlayback} aria-label={playing ? t.pauseVideo : t.playVideo} className="hover:text-primary">
                  {playing ? <Pause size={20} className="fill-current" aria-hidden="true" /> : <Play size={20} className="fill-current" aria-hidden="true" />}
                </button>
                <button type="button" onClick={() => seekBy(10)} aria-label={t.forward} className="hover:text-primary"><SkipForward size={20} className="fill-current" aria-hidden="true" /></button>
              </div>
            </div>
          </>
        )}
      </div>

      <div className="mt-7">
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(460px,.9fr)] xl:items-center">
          <h1 className="text-start text-[22px] font-black leading-tight sm:text-2xl xl:text-[30px]">{getLocalizedValue(ad.title, locale)} 😍</h1>
          {actions}
        </div>
        <p className="mt-4 text-start text-[15px] leading-7 text-muted">{getLocalizedValue(ad.description, locale)}</p>
      </div>
    </section>
  );
}
