"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/ui/CardGlow";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/data";
import { cn } from "@/lib/cn";

const ROTATE_MS = 8000;

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

/** Client stories as the reference's rotating testimonial card with avatar switcher. */
export default function Testimonial() {
  const items = TESTIMONIALS;
  const [active, setActive] = useState(0);
  const item = items[active] ?? items[0];

  useEffect(() => {
    if (items.length < 2) return;
    const id = setInterval(() => setActive((i) => (i + 1) % items.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [items.length, active]);

  if (!item) return null;

  return (
    <SectionShell id="testimonials" className="py-24 md:py-32">
      <Container className="flex max-w-[1120px] flex-col items-center gap-10 md:gap-12">
        <div className="flex flex-col items-center gap-6">
          <Reveal>
            <SectionBadge icon="users">Client stories</SectionBadge>
          </Reveal>
          <Reveal>
            <SectionHeading accent="say">What people</SectionHeading>
          </Reveal>
        </div>

        <Reveal className="w-full">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-ink p-6 shadow-card sm:p-10 md:p-12">
            <div className="flex flex-col items-center gap-10 md:flex-row md:gap-12">
              <div className="flex w-full min-w-0 flex-1 flex-col items-center gap-8 md:items-start">
                <div className="min-h-[168px] w-full sm:min-h-[140px]">
                  <AnimatePresence mode="wait">
                    <motion.blockquote
                      key={active}
                      initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
                      transition={{ duration: 0.4, ease: [0.12, 0.23, 0.5, 1] }}
                      className="text-center text-xl leading-[1.45em] tracking-[-0.03em] text-cream/75 md:text-left md:text-2xl lg:text-[28px]"
                    >
                      <span className="font-display text-cream/45">&ldquo;</span>
                      {item.quote}
                      <span className="font-display text-cream/45">&rdquo;</span>
                    </motion.blockquote>
                  </AnimatePresence>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${active}-author`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex flex-col items-center gap-1 md:items-start"
                  >
                    <p className="font-display text-sm font-bold tracking-[-0.01em] text-heading">
                      {item.author}
                    </p>
                    <p className="text-sm tracking-[-0.01em] text-cream/50">{item.role}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 md:max-w-[140px]">
                {items.map((entry, index) => {
                  const on = index === active;
                  return (
                    <button
                      key={`${entry.author}-${index}`}
                      type="button"
                      onClick={() => setActive(index)}
                      aria-label={`Show testimonial from ${entry.author}`}
                      aria-pressed={on}
                      className="relative shrink-0 cursor-pointer rounded-full"
                    >
                      <motion.span
                        layout
                        animate={{ scale: on ? 1 : 0.82, opacity: on ? 1 : 0.45 }}
                        transition={{ duration: 0.3, ease: [0.12, 0.23, 0.5, 1] }}
                        className={cn(
                          "flex items-center justify-center rounded-full border bg-ink-soft font-display font-bold text-cream",
                          on
                            ? "size-14 border-accent/40 text-sm shadow-[0_0_20px_0_color-mix(in_srgb,var(--accent)_25%,transparent)]"
                            : "size-10 border-line text-xs",
                        )}
                      >
                        {initials(entry.author)}
                      </motion.span>
                    </button>
                  );
                })}
              </div>
            </div>
            <CardGlow at="12% 18%" accent />
          </div>
        </Reveal>

        <div className="flex items-center gap-1">
          {items.map((entry, index) => (
            <button
              key={`${entry.author}-dot-${index}`}
              type="button"
              aria-label={`Show testimonial ${index + 1}`}
              onClick={() => setActive(index)}
              className="flex size-6 cursor-pointer items-center justify-center"
            >
              <span
                className={cn(
                  "size-2 rounded-full bg-heading transition-opacity duration-300",
                  index === active ? "opacity-100" : "opacity-10 hover:opacity-40",
                )}
              />
            </button>
          ))}
        </div>
      </Container>
    </SectionShell>
  );
}
