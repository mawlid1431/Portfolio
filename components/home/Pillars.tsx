"use client";

import { motion } from "framer-motion";
import Portrait from "@/components/ui/Portrait";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/ui/CardGlow";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import SectionBadge from "@/components/ui/SectionBadge";
import { PILLARS, IMAGES } from "@/lib/data";

/** "What I do" — the four pillars as reference ServiceCards beside the working photo. */
export default function Pillars({ workingSrc = IMAGES.working }: { workingSrc?: string }) {
  return (
    <SectionShell id="what-i-do" className="py-24 md:py-32">
      <Container className="flex flex-col gap-11">
        <div className="flex flex-col items-center gap-6">
          <Reveal>
            <SectionBadge icon="zap">What I do</SectionBadge>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Reveal className="h-full">
            <div className="relative h-72 overflow-hidden rounded-2xl border border-line bg-ink shadow-card sm:h-96 lg:h-full lg:min-h-[520px]">
              <Portrait src={workingSrc} alt="Mowlid at work" className="h-full w-full" />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(to top, var(--ink) 0%, color-mix(in srgb, var(--ink) 30%, transparent) 45%, transparent 75%)",
                }}
              />
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {PILLARS.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.1} className="h-full">
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  className="relative flex h-full flex-col gap-6 overflow-hidden rounded-2xl border border-line bg-ink p-6 shadow-card"
                >
                  <span className="flex size-12 items-center justify-center rounded-lg bg-ink font-display text-base font-bold text-heading shadow-pill">
                    {p.n}
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-display text-lg leading-[1.25] font-bold tracking-[-0.02em] text-heading md:text-xl">
                      {p.title}
                    </h3>
                    <p className="text-base leading-[1.6em] tracking-[-0.02em] text-cream/60">
                      {p.text}
                    </p>
                  </div>
                  <CardGlow />
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </SectionShell>
  );
}
