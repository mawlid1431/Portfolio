"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/ui/CardGlow";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import { STATS } from "@/lib/data";

function Counter({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!start) return;
    const duration = 1600;
    const t0 = performance.now();
    let rafId: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [start, target]);

  return (
    <span className="text-fill-linear tabular-nums">
      {value}
      {suffix}
    </span>
  );
}

/** Stat cards in the reference About-page style, with the count-up kept. */
export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <SectionShell ariaLabel="Key numbers" className="py-16 md:py-24">
      <Container className="flex max-w-[1040px] flex-col items-center gap-10">
        <div ref={ref} className="grid w-full grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.1} className="h-full">
              <div className="relative flex h-full flex-col items-center gap-1.5 overflow-hidden rounded-2xl border border-line bg-ink px-3 py-8 text-center shadow-card">
                <p className="font-display text-4xl font-bold tracking-[-0.03em] text-heading md:text-5xl">
                  <Counter target={s.value} suffix={s.suffix} start={inView} />
                </p>
                <p className="text-sm tracking-[-0.01em] text-cream/60">{s.label}</p>
                <CardGlow />
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <p className="font-display text-center text-xs tracking-[0.16em] text-cream/45 uppercase">
            Build a story for everyday
          </p>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
