"use client";

import { useEffect } from "react";
import { reportError } from "@/lib/analytics";
import "./globals.css";

/** Last resort when the root layout itself fails, so it brings its own <html>. */
export default function GlobalError({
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
    <html lang="en">
      <body className="bg-ink text-cream antialiased">
        <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 text-center">
          <h1 className="text-3xl font-bold text-heading">Something went wrong</h1>
          <button type="button" onClick={reset} className="text-accent underline">
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
