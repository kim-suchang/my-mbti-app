import { Suspense } from "react";
import ResultClient from "@/components/ResultClient";

export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500/30 border-t-indigo-400" />
        </main>
      }
    >
      <ResultClient />
    </Suspense>
  );
}
