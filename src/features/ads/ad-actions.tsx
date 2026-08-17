"use client";
import { useState } from "react";
import { Bookmark, Eye, Heart, Share2 } from "lucide-react";
import { toggleFavorite, toggleLike } from "@/lib/api/endpoints";
import { usePreferences } from "@/components/providers/preferences-provider";
import { ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import type { Ad } from "@/types";

export function AdActions({ ad }: { ad: Ad }) {
  const { locale } = usePreferences(); const t = ui[locale]; const [liked, setLiked] = useState(Boolean(ad.isLiked)); const [favorite, setFavorite] = useState(Boolean(ad.isFavorite)); const [likes, setLikes] = useState(ad.likes); const [busy, setBusy] = useState<"like"|"favorite"|null>(null); const [feedback, setFeedback] = useState("");
  const run = async (type: "like" | "favorite") => { setBusy(type); setFeedback(""); const previous = type === "like" ? liked : favorite; if (type === "like") { setLiked(!liked); setLikes((n) => n + (liked ? -1 : 1)); } else setFavorite(!favorite); try { const result = type === "like" ? await toggleLike(ad.id) : await toggleFavorite(ad.id); if (type === "like" && typeof (result.liked ?? result.isLiked) === "boolean") setLiked(Boolean(result.liked ?? result.isLiked)); if (type === "favorite" && typeof (result.favorited ?? result.isFavorite) === "boolean") setFavorite(Boolean(result.favorited ?? result.isFavorite)); if (typeof result.likes === "number") setLikes(result.likes); } catch { if (type === "like") { setLiked(previous); setLikes((n) => n + (previous ? 1 : -1)); } else setFavorite(previous); setFeedback(t.actionFailed); } finally { setBusy(null); } };
  const button = "inline-flex min-h-9 items-center gap-2 rounded-full px-2 text-sm font-bold transition hover:text-primary disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
  return <div><div className="flex flex-wrap items-center gap-4"><button className={button} onClick={() => void navigator.clipboard?.writeText(location.href)}><Share2 size={17} className="rounded-full bg-muted/20 p-0.5"/>{t.share}</button><span className="inline-flex items-center gap-2 text-base font-black">{formatNumber(ad.views, locale)}<Eye size={19} className="rounded-full bg-muted/20 p-0.5"/></span><button className={button} disabled={busy === "like"} aria-pressed={liked} onClick={() => void run("like")}>{formatNumber(likes, locale)}<Heart size={20} className={liked ? "fill-primary text-primary" : "rounded-full bg-primary p-1 text-white"}/></button><button className={button} disabled={busy === "favorite"} aria-pressed={favorite} onClick={() => void run("favorite")}><Bookmark size={18} className={favorite ? "fill-primary text-primary" : ""}/><span className="sr-only">{t.favorite}</span></button></div>{feedback ? <p role="alert" className="mt-2 text-sm text-red-600">{feedback}</p> : null}</div>;
}
