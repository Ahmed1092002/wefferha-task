"use client";
import { useState } from "react";
import { Bookmark, Heart, Share2 } from "lucide-react";
import { toggleFavorite, toggleLike } from "@/lib/api/endpoints";
import { usePreferences } from "@/components/providers/preferences-provider";
import { ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import type { Ad } from "@/types";

export function AdActions({ ad }: { ad: Ad }) {
  const { locale } = usePreferences(); const t = ui[locale]; const [liked, setLiked] = useState(Boolean(ad.isLiked)); const [favorite, setFavorite] = useState(Boolean(ad.isFavorite)); const [likes, setLikes] = useState(ad.likes); const [busy, setBusy] = useState<"like"|"favorite"|null>(null); const [feedback, setFeedback] = useState("");
  const run = async (type: "like" | "favorite") => { setBusy(type); setFeedback(""); const previous = type === "like" ? liked : favorite; if (type === "like") { setLiked(!liked); setLikes((n) => n + (liked ? -1 : 1)); } else setFavorite(!favorite); try { const result = type === "like" ? await toggleLike(ad.id) : await toggleFavorite(ad.id); if (type === "like" && typeof (result.liked ?? result.isLiked) === "boolean") setLiked(Boolean(result.liked ?? result.isLiked)); if (type === "favorite" && typeof (result.favorited ?? result.isFavorite) === "boolean") setFavorite(Boolean(result.favorited ?? result.isFavorite)); if (typeof result.likes === "number") setLikes(result.likes); } catch { if (type === "like") { setLiked(previous); setLikes((n) => n + (previous ? 1 : -1)); } else setFavorite(previous); setFeedback(t.actionFailed); } finally { setBusy(null); } };
  const button = "inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-surface px-4 text-sm font-bold transition hover:border-primary hover:text-primary disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
  return <div className="mt-5"><div className="flex flex-wrap gap-2"><button className={button} disabled={busy === "like"} aria-pressed={liked} onClick={() => void run("like")}><Heart size={17} className={liked ? "fill-red-500 text-red-500" : ""}/>{formatNumber(likes, locale)} {t.liked}</button><button className={button} disabled={busy === "favorite"} aria-pressed={favorite} onClick={() => void run("favorite")}><Bookmark size={17} className={favorite ? "fill-primary text-primary" : ""}/>{t.favorite}</button><button className={button} onClick={() => void navigator.clipboard?.writeText(location.href)}><Share2 size={17}/>{t.share}</button></div>{feedback && <p role="alert" className="mt-2 text-sm text-red-600">{feedback}</p>}</div>;
}
