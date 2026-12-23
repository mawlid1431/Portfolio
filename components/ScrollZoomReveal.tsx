"use client";

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";

type Screen = "mobile" | "tablet" | "desktop";

const SPRING = { stiffness: 90, damping: 25, mass: 0.6 };

const LAYOUT = {
  desktop: {
    leftFont: "55px",
    textWidth: "250px",
    gap: "20px",
  },
  tablet: {
    leftFont: "40px",
    textWidth: "160px",
    gap: "16px",
  },
  mobile: {
    leftFont: "22px",
    textWidth: "100px",
    gap: "10px",
  },
} as const;

/** Tall (9:16) until the video reports its real shape. */
const DEFAULT_RATIO = 9 / 16;

type Props = {
  videoSrc: string;
  posterSrc?: string;
  leftText?: string;
  rightText?: string;
  buttonText?: string;
};

export default function ScrollZoomReveal({
  videoSrc,
  posterSrc,
  leftText = "Malitos",
  rightText = "Showreel",
  buttonText = "Play showreel",
}: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [screen, setScreen] = useState<Screen>("desktop");
  const [playing, setPlaying] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [viewport, setViewport] = useState({ w: 1280, h: 800 });
  const [ratio, setRatio] = useState(DEFAULT_RATIO);

  const layout = LAYOUT[screen];

  // Largest frame that shows the whole video (never cropped). Tall videos leave
  // room for the navbar; wide ones can still reach both screen edges.
  const maxHeight = viewport.h * 0.8;
  const endWidth = Math.min(viewport.w, maxHeight * ratio);
  const endHeight = endWidth / ratio;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const rawWidth = useTransform(
    scrollYProgress,
    [0, 1],
    [viewport.w * 0.15, endWidth],
  );
  const rawHeight = useTransform(
    scrollYProgress,
    [0, 1],
    [viewport.h * 0.05, endHeight],
  );
  const rawRadius = useTransform(scrollYProgress, [0, 1], [50, 20]);

  const width = useSpring(rawWidth, SPRING);
  const height = useSpring(rawHeight, SPRING);
  const borderRadius = useSpring(rawRadius, SPRING);

  // Function form on purpose: with ranges, framer-motion hands opacity to a
  // native scroll timeline that tracks the whole page, not this section.
  const centerTextOpacity = useTransform(scrollYProgress, (p) =>
    Math.min(1, Math.max(0, (p - 0.45) / 0.15)),
  );
  // Phones have no room beside the full-size video, so the titles fade out.
  const sideTextOpacity = useTransform(scrollYProgress, (p) =>
    screen === "mobile" ? Math.min(1, Math.max(0, 1 - (p - 0.3) / 0.3)) : 1,
  );
  const centerTextY = useTransform(scrollYProgress, [0.45, 0.6], [60, 0]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReducedMotion(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const onResize = () => {
      // Not innerWidth/innerHeight: phones inflate those when content overflows.
      const { clientWidth: w, clientHeight: h } = document.documentElement;
      setViewport({ w, h });
      if (w <= 810) setScreen("mobile");
      else if (w <= 1799) setScreen("tablet");
      else setScreen("desktop");
    };
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // The video auto-plays muted in the background (browsers block autoplay with
  // sound). The button drives the *sound* state: one click unmutes and plays,
  // the next pauses. Keying off `playing` rather than `video.paused` avoids the
  // "first click just pauses the muted video" bug.
  const togglePlay = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    if (playing) {
      video.pause();
      setPlaying(false);
    } else {
      video.muted = false;
      video.volume = 1;
      void video.play();
      setPlaying(true);
    }
  }, [playing]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const readRatio = () => {
      if (video.videoWidth && video.videoHeight) {
        setRatio(video.videoWidth / video.videoHeight);
      }
    };
    readRatio();
    video.addEventListener("loadedmetadata", readRatio);
    video.muted = true;
    void video.play().catch(() => {
      /* autoplay blocked until user taps play */
    });
    return () => video.removeEventListener("loadedmetadata", readRatio);
  }, [videoSrc, reducedMotion]);

  if (reducedMotion) {
    return (
      <section className="relative py-16" aria-label="About showreel">
        <div
          className="mx-auto flex max-w-6xl items-center justify-center px-5"
          style={{ gap: layout.gap }}
        >
          <p
            className="font-display shrink-0 whitespace-nowrap font-bold tracking-[-0.03em] text-heading"
            style={{
              width: layout.textWidth,
              textAlign: "right",
              fontSize: layout.leftFont,
            }}
          >
            {leftText}
          </p>
          <div className="relative shrink-0 overflow-hidden rounded-[20px]"
            style={{ width: endWidth * 0.7, height: endHeight * 0.7 }}
          >
            <video
              ref={videoRef}
              src={videoSrc}
              poster={posterSrc}
              className="absolute inset-0 h-full w-full object-cover"
              controls
              muted
              loop
              playsInline
              preload="metadata"
            />
          </div>
          <p
            className="font-display shrink-0 whitespace-nowrap font-bold tracking-[-0.03em] text-heading"
            style={{
              width: layout.textWidth,
              textAlign: "left",
              fontSize: layout.leftFont,
            }}
          >
            {rightText}
          </p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      className="relative"
      style={{ height: "400vh" }}
      aria-label="About showreel"
    >
      <div
        className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-5"
        style={{ gap: layout.gap }}
      >
        <motion.p
          className="font-display shrink-0 whitespace-nowrap font-bold tracking-[-0.03em] text-heading"
          style={{
            width: layout.textWidth,
            textAlign: "right",
            fontSize: layout.leftFont,
            opacity: sideTextOpacity,
          }}
        >
          {leftText}
        </motion.p>

        <motion.div
          className="relative shrink-0 overflow-hidden"
          style={{ width, height, borderRadius }}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            className="pointer-events-none absolute left-1/2 top-1/2 max-w-none -translate-x-1/2 -translate-y-1/2 object-cover"
            style={{ width: endWidth, height: endHeight }}
            muted
            loop
            playsInline
            preload="metadata"
          />

          <motion.button
            type="button"
            onClick={togglePlay}
            className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center justify-center gap-2.5 rounded-full border border-white/20 bg-black/60 py-2 pl-5 pr-2 font-display text-sm font-bold text-white backdrop-blur md:text-base"
            style={{ opacity: centerTextOpacity, y: centerTextY }}
            aria-label={playing ? "Pause showreel" : buttonText}
          >
            <span className="whitespace-nowrap">
              {playing ? "Pause" : buttonText}
            </span>
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-[#e4e9f2] text-[#04070d]">
              {playing ? (
                <span className="flex gap-1">
                  <span className="block h-3.5 w-1 rounded-sm bg-[#04070d]" />
                  <span className="block h-3.5 w-1 rounded-sm bg-[#04070d]" />
                </span>
              ) : (
                <span
                  className="relative left-0.5 border-y-[6px] border-l-[10px] border-y-transparent border-l-[#04070d]"
                  aria-hidden
                />
              )}
            </span>
          </motion.button>
        </motion.div>

        <motion.p
          className="font-display shrink-0 whitespace-nowrap font-bold tracking-[-0.03em] text-heading"
          style={{
            width: layout.textWidth,
            textAlign: "left",
            fontSize: layout.leftFont,
            opacity: sideTextOpacity,
          }}
        >
          {rightText}
        </motion.p>
      </div>
    </section>
  );
}
