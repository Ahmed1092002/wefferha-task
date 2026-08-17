"use client";

import { useState } from "react";
import { Bookmark, Check, Eye, Share2, ThumbsUp } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { toggleFavorite, toggleLike } from "@/lib/api/endpoints";
import { ui } from "@/lib/i18n";
import { formatNumber } from "@/lib/utils";
import type { Ad, Locale } from "@/types";

type ActionType = "like" | "favorite";
type FeedbackKey =
  | "actionFailed"
  | "shared"
  | "favoriteAdded"
  | "favoriteRemoved"
  | "liked"
  | "unliked";

interface Feedback {
  key: FeedbackKey;
  tone: "success" | "error";
}

const ACTION_BUTTON_CLASS =
  "inline-flex min-h-10 items-center gap-2 rounded-full px-1 text-sm font-bold transition hover:text-primary disabled:cursor-wait disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary";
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
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [shared, setShared] = useState(false);

  const runAction = async (type: ActionType) => {
    const previousState = type === "like" ? liked : favorite;
    let nextState = !previousState;

    setBusy(type);
    setFeedback(null);
    if (type === "like") {
      setLiked(nextState);
      setLikes((current) => current + (previousState ? -1 : 1));
    } else {
      setFavorite(nextState);
    }

    try {
      const result = type === "like" ? await toggleLike(ad.id) : await toggleFavorite(ad.id);
      const serverState =
        type === "like"
          ? (result.liked ?? result.isLiked)
          : (result.favorited ?? result.isFavorite);

      if (typeof serverState === "boolean") nextState = serverState;
      if (type === "like") {
        setLiked(nextState);
        if (typeof result.likes === "number") setLikes(result.likes);
        setFeedback({ key: nextState ? "liked" : "unliked", tone: "success" });
      } else {
        setFavorite(nextState);
        setFeedback({ key: nextState ? "favoriteAdded" : "favoriteRemoved", tone: "success" });
      }
    } catch {
      if (type === "like") {
        setLiked(previousState);
        setLikes((current) => current + (previousState ? 1 : -1));
      } else {
        setFavorite(previousState);
      }
      setFeedback({ key: "actionFailed", tone: "error" });
    } finally {
      setBusy(null);
    }
  };

  const shareCurrentPage = async () => {
    setFeedback(null);
    try {
      if (!navigator.clipboard) throw new Error("Clipboard unavailable");
      await navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setFeedback({ key: "shared", tone: "success" });
    } catch {
      setShared(false);
      setFeedback({ key: "actionFailed", tone: "error" });
    }
  };

  return (
    <div className="w-full">
      <div dir="ltr" className="grid grid-cols-2 items-center gap-x-6 gap-y-3 sm:flex sm:justify-between">
        <button type="button" className={ACTION_BUTTON_CLASS} onClick={() => void shareCurrentPage()}>
          <span dir={locale}>{t.share}</span>
          <span className={shared ? "grid size-7 place-items-center rounded-full bg-emerald-500 text-white" : NEUTRAL_ICON_CLASS}>
            {shared ? <Check size={16} aria-hidden="true" /> : <Share2 size={16} aria-hidden="true" />}
          </span>
        </button>

        <ViewMetric views={ad.views} locale={locale} />

        <button type="button" className={ACTION_BUTTON_CLASS} disabled={busy === "like"} aria-pressed={liked} onClick={() => void runAction("like")}>
          {formatNumber(likes, locale)}
          <span className={`grid size-7 place-items-center rounded-full bg-primary text-white ${liked ? "ring-2 ring-primary/25 ring-offset-2" : ""}`}>
            <ThumbsUp size={15} aria-hidden="true" className={liked ? "fill-white" : ""} />
          </span>
        </button>

        <button type="button" className={ACTION_BUTTON_CLASS} disabled={busy === "favorite"} aria-pressed={favorite} aria-label={t.favorite} onClick={() => void runAction("favorite")}>
          <span className={`grid size-7 place-items-center rounded-full ${favorite ? "bg-primary text-white ring-2 ring-primary/25 ring-offset-2" : "bg-[#e2e2e2] text-foreground"}`}>
            <Bookmark size={15} aria-hidden="true" className={favorite ? "fill-white" : ""} />
          </span>
        </button>
      </div>

      {feedback ? (
        <p role={feedback.tone === "error" ? "alert" : "status"} aria-live="polite" className={`mt-3 w-fit rounded-full px-3 py-1.5 text-xs font-bold ${feedback.tone === "error" ? "bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-200" : "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-200"}`}>
          {t[feedback.key]}
        </p>
      ) : null}
    </div>
  );
}
