"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import GlassButton from "@/components/ui/GlassButton";
import Dino404Game from "./Dino404Game";
import SectionBadge from "@/components/ui/SectionBadge";
import { SectionGlow } from "@/components/ui/SectionShell";

function subscribeTheme(onStoreChange: () => void) {
  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function isLightTheme() {
  return document.documentElement.classList.contains("light");
}

export default function Dino404() {
  const light = useSyncExternalStore(subscribeTheme, isLightTheme, () => false);

  // Reference palette: ink panel, cool body text, ice-blue accent.
  const gameColors = light
    ? {
        bgColor: "#ffffff",
        dinoColor: "#1d6fa5",
        obstacleColor: "#10131c",
        groundColor: "rgba(16,19,28,0.25)",
        scoreColor: "#10131c",
        hintColor: "rgba(16,19,28,0.45)",
        borderColor: "rgba(16,19,28,0.09)",
      }
    : {
        bgColor: "#10131c",
        dinoColor: "#a6daff",
        obstacleColor: "#d5dbe6",
        groundColor: "rgba(213,219,230,0.25)",
        scoreColor: "#e4e9f2",
        hintColor: "rgba(213,219,230,0.45)",
        borderColor: "rgba(216,231,242,0.07)",
      };

  return (
    <section className="relative flex min-h-[calc(100dvh-4rem)] flex-col items-center overflow-hidden bg-ink px-5 pb-20 pt-32 md:pt-40">
      <SectionGlow />
      <SectionBadge icon="help">Page not found</SectionBadge>

      <h1
        className="font-display relative mt-6 select-none text-center leading-[0.85] font-bold tracking-[-0.04em] text-heading"
        style={{ fontSize: "clamp(5.5rem, 24vw, 12rem)" }}
      >
        <span className="text-fill-radial">404</span>
      </h1>

      <p className="relative mt-6 max-w-lg text-center text-base leading-[1.6em] tracking-[-0.02em] text-cream-dim">
        This URL doesn&apos;t exist — but you can jump your way home with the
        dino below, or head straight back to the site.
      </p>

      <div className="relative mt-10 w-full max-w-3xl">
        <div className="overflow-hidden rounded-2xl border border-line bg-ink-soft p-3 shadow-card md:p-4">
          <div className="w-full" style={{ aspectRatio: "800/260" }}>
            <Dino404Game {...gameColors} borderRadius={12} />
          </div>
        </div>
      </div>

      <div className="relative mt-10 flex flex-col items-center gap-3 sm:flex-row">
        <GlassButton href="/" icon="arrowLeft" variant="accent">
          Go back home
        </GlassButton>
        <GlassButton href="/projects" icon="target">
          View projects
        </GlassButton>
      </div>

      <p className="relative mt-8 text-center text-sm text-cream-dim">
        Or try{" "}
        <Link href="/contact" className="text-heading underline decoration-line-strong underline-offset-4 hover:decoration-accent">
          Get in touch
        </Link>{" "}
        if you think this is a mistake.
      </p>
    </section>
  );
}
