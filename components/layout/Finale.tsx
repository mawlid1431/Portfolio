"use client";

import { motion } from "framer-motion";
import GlassButton from "@/components/ui/GlassButton";
import Portrait from "@/components/ui/Portrait";
import type { ReactNode } from "react";
import { IMAGES } from "@/lib/data";

type Action = { label: string; href: string };

const DEFAULT_HEADING = (
  <>
    Let&apos;s create
    <br />
    <span className="font-normal italic">something amazing</span>
  </>
);

/**
 * Closing call-to-action in the reference CtaBanner layout: copy left,
 * stacked buttons right. Defaults are the home page's copy.
 */
export default function Finale({
  mediaSrc = IMAGES.working,
  eyebrow = "We are inspired",
  heading = DEFAULT_HEADING,
  body = "Reach out and let’s start building your vision — together.",
  primary = { label: "Get in touch", href: "/contact" },
  secondary = { label: "View work", href: "/projects" },
}: {
  mediaSrc?: string;
  eyebrow?: string | null;
  heading?: ReactNode;
  body?: string | null;
  primary?: Action;
  secondary?: Action | null;
}) {
  return (
    <section aria-labelledby="cta-heading" className="bg-ink px-4 pt-3 pb-20 sm:px-5 md:px-10 md:pb-24">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative mx-auto flex min-h-[26rem] max-w-[1200px] flex-col justify-center overflow-clip rounded-[20px] border border-line bg-ink p-7 shadow-card sm:p-10 md:p-16"
      >
        <div aria-hidden className="absolute inset-0 z-0 overflow-hidden rounded-[inherit]">
          <Portrait
            src={mediaSrc}
            alt=""
            className="h-full w-full scale-[1.02] opacity-[0.42] grayscale"
          />
        </div>
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[1]"
          style={{
            backgroundImage:
              "linear-gradient(90deg, color-mix(in srgb, var(--ink) 94%, transparent) 0%, color-mix(in srgb, var(--ink) 78%, transparent) 42%, color-mix(in srgb, var(--ink) 28%, transparent) 100%), linear-gradient(180deg, color-mix(in srgb, var(--ink) 15%, transparent) 0%, color-mix(in srgb, var(--ink) 45%, transparent) 100%)",
          }}
        />

        <div className="relative z-[2] flex w-full flex-col items-start gap-10 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
          <div className="min-w-0 flex-1">
            {eyebrow && (
              <p className="mb-8 font-display text-xs font-medium tracking-[0.12em] text-cream/60 uppercase sm:text-sm md:mb-12">
                {eyebrow}
              </p>
            )}
            <h2
              id="cta-heading"
              className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-bold tracking-[-0.03em] text-heading"
            >
              <span className="text-fill-linear">{heading}</span>
            </h2>
            {body && (
              <p className="mt-5 max-w-[33rem] text-base leading-relaxed text-cream/70 md:mt-6">
                {body}
              </p>
            )}
          </div>

          <div className="flex w-full max-w-[12.5rem] flex-col gap-3">
            <GlassButton href={primary.href} icon="chat" variant="accent" className="w-full">
              {primary.label}
            </GlassButton>
            {secondary && (
              <GlassButton href={secondary.href} icon="target" className="w-full">
                {secondary.label}
              </GlassButton>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
