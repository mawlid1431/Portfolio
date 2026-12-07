import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Section chrome from the reference: every section sits on the ink
 * background and ends with a soft radial divider line plus a rotated
 * glow shape peeking from the bottom edge.
 */
export default function SectionShell({
  id,
  className,
  children,
  glow = true,
  ariaLabel,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  glow?: boolean;
  ariaLabel?: string;
}) {
  return (
    <section
      id={id}
      aria-label={ariaLabel}
      className={cn("relative overflow-hidden bg-ink", className)}
    >
      {children}
      {glow && <SectionGlow />}
      <SectionDivider />
    </section>
  );
}

export function SectionGlow() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute -bottom-62 left-1/2 h-[499px] w-[793px] max-w-[160vw] -translate-x-1/2 -rotate-[13deg] rounded-[10px] opacity-15"
      style={{
        background:
          "radial-gradient(50% 50% at 50% 50%, var(--fill-from) 0%, transparent 100%)",
      }}
    />
  );
}

export function SectionDivider({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("absolute inset-x-0 bottom-0 h-px", className)}
      style={{
        background:
          "radial-gradient(50% 50% at 50% 50%, var(--line-strong) 0%, transparent 100%)",
      }}
    />
  );
}

/** Max-width content column used by every section (reference: 1200px, px-6/10). */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cn("mx-auto w-full max-w-[1200px] px-5 sm:px-6 md:px-10", className)}>
      {children}
    </div>
  );
}
