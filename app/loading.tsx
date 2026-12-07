import Logo from "@/components/ui/Logo";

/** Route loading screen in the reference splash style, with the Malitos wordmark. */
export default function Loading() {
  return (
    <main className="fixed inset-0 z-[90] grid place-items-center overflow-hidden bg-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(42% 38% at 50% 44%, color-mix(in srgb, var(--accent) 14%, transparent) 0%, transparent 100%)",
        }}
      />
      <div className="relative z-10 grid justify-items-center gap-5 p-6 text-center">
        <Logo className="h-9 md:h-12" />
        <p className="font-display text-[0.7rem] font-medium tracking-[0.16em] text-cream/55 uppercase">
          Build a story for everyday
        </p>
      </div>
      <div className="absolute inset-x-0 bottom-0 h-px overflow-hidden bg-line">
        <div className="loading-bar h-full w-1/2 bg-gradient-to-r from-accent/35 to-heading" />
      </div>
    </main>
  );
}
