"use client";

import { motion } from "framer-motion";
import Portrait from "@/components/ui/Portrait";
import Icon from "@/components/ui/Icon";
import { SectionDivider } from "@/components/ui/SectionShell";
import { IMAGES, SITE } from "@/lib/data";

function StatusPill() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative flex size-3 items-center justify-center">
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-accent opacity-50"
          animate={{ scale: [1, 2.1], opacity: [0.5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
        />
        <span className="size-2 rounded-full bg-accent shadow-[0_0_20px_0_color-mix(in_srgb,var(--accent)_50%,transparent)]" />
      </div>
      <p className="font-display text-xs font-medium tracking-[0.04em] text-cream/80 uppercase sm:text-sm">
        {SITE.role}
      </p>
    </div>
  );
}

/**
 * Home hero in the reference layout: grayscale media fading up behind a
 * vignette, a centred radial-fill headline that scales in, and a scroll cue.
 */
export default function Hero({ heroSrc = IMAGES.hero }: { heroSrc?: string }) {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink pt-20 pb-16 md:pb-20">
      {/* grayscale background portrait, fades up like the reference video */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 60, mass: 1, delay: 0.8 }}
        className="hero-photo absolute inset-x-0 top-0 -bottom-35 z-0 grayscale"
      >
        <Portrait
          src={heroSrc}
          alt=""
          className="h-full w-full object-[center_20%]"
        />
      </motion.div>

      {/* vignette */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10"
        style={{
          background:
            "radial-gradient(75% 64% at 50% 50%, transparent 17.5%, var(--ink) 100%), linear-gradient(to bottom, transparent 70%, var(--ink) 100%)",
        }}
      />

      {/* bottom glow shape */}
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-62 left-1/2 z-20 h-[499px] w-[793px] max-w-[160vw] -translate-x-1/2 -rotate-[13deg] rounded-[10px] opacity-15"
        style={{
          background:
            "radial-gradient(50% 50% at 50% 50%, var(--fill-from) 0%, transparent 100%)",
        }}
      />
      <div className="relative z-20">
        <div className="mx-auto flex min-h-[calc(100svh-160px)] w-full max-w-[1200px] flex-col items-center justify-center gap-4.5 px-5 pt-11 sm:px-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, ease: [0.67, 0.33, 0.23, 1.02] }}
            className="flex flex-col items-center gap-6 py-10 md:py-14"
          >
            <StatusPill />
            <h1 className="font-display text-center text-[44px] leading-[1.05] font-bold tracking-[-0.04em] text-heading sm:text-6xl md:text-[72px] lg:text-[88px]">
              <span className="text-fill-radial">{SITE.name}</span>
            </h1>
            <p className="max-w-xl text-center text-base leading-[1.6em] tracking-[-0.02em] text-cream/85 md:text-lg">
              {SITE.alias} · Devmalitos portfolio
            </p>
          </motion.div>

          <motion.a
            href="#intro"
            aria-label="Scroll to next section"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, rotate: 360 }}
            transition={{ delay: 1.2, duration: 1 }}
            whileHover={{ y: 6 }}
            className="mt-4 flex size-12 items-center justify-center rounded-full border border-line text-cream/70 transition-colors hover:text-cream"
          >
            <Icon name="arrowDown" size={20} />
          </motion.a>
        </div>
      </div>
      <SectionDivider className="z-20" />
    </section>
  );
}
