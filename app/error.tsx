"use client";

import { useEffect } from "react";
import GlassButton from "@/components/ui/GlassButton";
import { reportError } from "@/lib/analytics";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void reportError(error);
  }, [error]);

  return (
    <main className="flex min-h-[calc(100dvh-4rem)] flex-col items-center justify-center gap-6 bg-ink px-6 text-center">
      <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-heading md:text-5xl">
        Something went wrong
      </h1>
      <p className="max-w-md text-base text-cream-dim">
        This page hit an unexpected error. Please try again.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <GlassButton type="button" onClick={reset}>
          Try again
        </GlassButton>
        <GlassButton href="/" variant="ghost">
          Back to home
        </GlassButton>
      </div>
    </main>
  );
}
