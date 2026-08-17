import { Suspense } from "react";
import { MothmerPage } from "@/features/ads/mothmer-page";
import { LoadingSkeleton } from "@/components/ui/states";

export default function Page() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-6xl space-y-6 px-5 py-10">
          <LoadingSkeleton className="h-16" />
          <LoadingSkeleton className="h-[60vh]" />
        </main>
      }
    >
      <MothmerPage />
    </Suspense>
  );
}
