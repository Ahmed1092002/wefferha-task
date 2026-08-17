"use client";

import { AlertCircle, Inbox } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { ui } from "@/lib/i18n";

export function LoadingSkeleton({
  className = "h-32",
  showLabel = false,
}: {
  className?: string;
  showLabel?: boolean;
}) {
  const { locale } = usePreferences();
  const t = ui[locale];

  return (
    <div role="status" aria-live="polite" className={`relative isolate overflow-hidden rounded-3xl bg-muted/20 ${className}`}>
      <span className="absolute inset-0 -z-10 animate-pulse bg-gradient-to-r from-transparent via-foreground/[.08] to-transparent" aria-hidden="true" />
      {showLabel ? (
        <span className="absolute inset-0 grid place-items-center text-sm font-semibold text-muted">{t.loading}</span>
      ) : (
        <span className="sr-only">{t.loading}</span>
      )}
    </div>
  );
}

export function ErrorState({ retry }: { retry: () => void }) {
  const { locale } = usePreferences();
  const t = ui[locale];

  return (
    <div role="alert" className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-3xl border border-red-200 bg-red-50 p-6 text-center text-red-950 dark:border-red-900 dark:bg-red-950/20 dark:text-red-100">
      <AlertCircle className="text-red-500" aria-hidden="true" />
      <p className="font-semibold">{t.error}</p>
      <button type="button" onClick={retry} className="rounded-full bg-ink px-5 py-2 text-sm font-bold text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        {t.retry}
      </button>
    </div>
  );
}

export function EmptyState() {
  const { locale } = usePreferences();
  const t = ui[locale];

  return (
    <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line p-6 text-center text-muted">
      <Inbox aria-hidden="true" />
      <p className="font-semibold">{t.empty}</p>
    </div>
  );
}
