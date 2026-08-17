"use client";

import { useState } from "react";
import { Bookmark, Eye, Share2, ThumbsUp } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { toggleFavorite, toggleLike } from "@/lib/api/endpoints";
import { ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import type { Ad, Locale } from "@/types";

type ActionType = "like" | "favorite";

const ACTION_BUTTON_CLASS =
  "inline-flex min-h-10 items-center gap-2 rounded-full px-1 text-sm font-bold transition hover:text-primary disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
const NEUTRAL_ICON_CLASS =
  "grid size-7 place-items-center rounded-full bg-[#e2e2e2] text-foreground";

function ViewMetric({ views, locale }: { views: number; locale: Locale }) {
  return (
    <span className="inline-flex items-center gap-2 text-base font-black">
      {formatNumber(views, locale)}
      <span className={NEUTRAL_ICON_CLASS}>
        <Eye size={16} aria-hidden="true" />
      </span>
    </span>
  );
}

export function AdActions({ ad }: { ad: Ad }) {
  const { locale } = usePreferences();
  const t = ui[locale];
  const [liked, setLiked] = useState(Boolean(ad.isLiked));
  const [favorite, setFavorite] = useState(Boolean(ad.isFavorite));
  const [likes, setLikes] = useState(ad.likes);
  const [busy, setBusy] = useState<ActionType | null>(null);
  const [feedback, setFeedback] = useState("");

  const runAction = async (type: ActionType) => {
    const previousState = type === "like" ? liked : favorite;

    setBusy(type);
    setFeedback("");
    if (type === "like") {
      setLiked(!previousState);
      setLikes((current) => current + (previousState ? -1 : 1));
    } else {
      setFavorite(!previousState);
    }

    try {
      const result =
        type === "like"
          ? await toggleLike(ad.id)
          : await toggleFavorite(ad.id);
      const serverLiked = result.liked ?? result.isLiked;
      const serverFavorite = result.favorited ?? result.isFavorite;

      if (type === "like" && typeof serverLiked === "boolean") {
        setLiked(serverLiked);
      }
      if (type === "favorite" && typeof serverFavorite === "boolean") {
        setFavorite(serverFavorite);
      }
      if (typeof result.likes === "number") setLikes(result.likes);
    } catch {
      if (type === "like") {
        setLiked(previousState);
        setLikes((current) => current + (previousState ? 1 : -1));
      } else {
        setFavorite(previousState);
      }
      setFeedback(t.actionFailed);
    } finally {
      setBusy(null);
    }
  };

  const shareCurrentPage = () => {
    void navigator.clipboard?.writeText(window.location.href);
  };

  return (
    <div className="w-full">
      <div dir="ltr" className="grid grid-cols-2 items-center gap-x-6 gap-y-3 sm:flex sm:justify-between">
        <button className={ACTION_BUTTON_CLASS} onClick={shareCurrentPage}>
          <span dir={locale}>{t.share}</span>
          <span className={NEUTRAL_ICON_CLASS}>
            <Share2 size={16} aria-hidden="true" />
          </span>
        </button>

        <ViewMetric views={ad.views} locale={locale} />

        <button className={ACTION_BUTTON_CLASS} disabled={busy === "like"} aria-pressed={liked} onClick={() => void runAction("like")}>
          {formatNumber(likes, locale)}
          <span className={`grid size-7 place-items-center rounded-full bg-primary text-white ${liked ? "ring-2 ring-primary/25 ring-offset-2" : ""}`}>
            <ThumbsUp size={15} aria-hidden="true" className={liked ? "fill-white" : ""} />
          </span>
        </button>

        <button className={ACTION_BUTTON_CLASS} disabled={busy === "favorite"} aria-pressed={favorite} aria-label={t.favorite} onClick={() => void runAction("favorite")}>
          <span className={`grid size-7 place-items-center rounded-full ${favorite ? "bg-primary text-white" : "bg-[#e2e2e2] text-foreground"}`}>
            <Bookmark size={15} aria-hidden="true" className={favorite ? "fill-white" : ""} />
          </span>
        </button>
      </div>

      {feedback ? <p role="alert" className="mt-2 text-sm text-red-600">{feedback}</p> : null}
    </div>
  );
}
