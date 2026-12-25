"use client";

import { motion } from "framer-motion";
import GlassButton from "@/components/ui/GlassButton";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/ui/CardGlow";
import Icon from "@/components/ui/Icon";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import { SERVICES } from "@/lib/data";
import { cn } from "@/lib/cn";

/** Service packages as reference PricingCards (featured plan gets the accent border + glow). */
export default function Services() {
  return (
    <SectionShell id="services" className="py-24 md:py-32">
      <Container className="flex flex-col gap-11">
        <div className="flex flex-col items-center gap-6">
          <Reveal>
            <SectionBadge icon="star">Services I provide</SectionBadge>
          </Reveal>
          <Reveal>
            <SectionHeading>Work with me</SectionHeading>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <Reveal key={s.tier} delay={i * 0.1} className="h-full">
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 300, damping: 25 }}
                className={cn(
                  "relative flex h-full w-full flex-col gap-6 overflow-hidden rounded-2xl border bg-ink p-7 shadow-card",
                  s.highlight ? "border-accent/40" : "border-line",
                )}
              >
                <div className="flex flex-col gap-2">
                  <div className="flex min-h-7 items-center justify-between gap-3">
                    <p className="font-display text-xs tracking-[0.12em] text-cream/55 uppercase">
                      {s.tier}
                    </p>
                    {s.highlight && (
                      <span className="rounded-full border border-accent/40 bg-ink px-3 py-1 font-display text-[11px] font-medium tracking-[0.06em] text-accent uppercase">
                        Most popular
                      </span>
                    )}
                  </div>
                  <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-heading">
                    {s.title}
                  </h3>
                </div>

                <p className="font-display text-3xl font-bold tracking-[-0.03em] text-heading md:text-4xl">
                  {s.price}
                </p>

                <ul className="flex flex-1 flex-col gap-3">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-cream/70">
                      <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-accent/15 text-accent">
                        <Icon name="check" size={12} strokeWidth={2.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <GlassButton
                  href="/contact"
                  variant={s.highlight ? "accent" : "primary"}
                  icon={s.highlight ? "zap" : "arrowRight"}
                  className="w-full"
                >
                  Book now
                </GlassButton>

                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 opacity-10"
                  style={{
                    background: s.highlight
                      ? "radial-gradient(60% 50% at 50% 0%, var(--accent) 0%, transparent 100%)"
                      : undefined,
                  }}
                />
                {!s.highlight && <CardGlow />}
              </motion.div>
            </Reveal>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
