"use client";
import { AlertCircle, Inbox } from "lucide-react";
import { usePreferences } from "@/components/providers/preferences-provider";
import { ui } from "@/lib/i18n";

export function LoadingSkeleton({ className = "h-32" }: { className?: string }) {
  return <div role="status" aria-label="Loading" className={`animate-pulse rounded-3xl bg-muted/70 ${className}`} />;
}
export function ErrorState({ retry }: { retry: () => void }) {
  const { locale } = usePreferences(); const t = ui[locale];
  return <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-3xl border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/20"><AlertCircle className="text-red-500" /><p>{t.error}</p><button onClick={retry} className="rounded-full bg-ink px-5 py-2 text-sm text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">{t.retry}</button></div>;
}
export function EmptyState() {
  const { locale } = usePreferences(); const t = ui[locale];
  return <div className="flex min-h-40 flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-line p-6 text-muted"><Inbox /><p>{t.empty}</p></div>;
}
