"use client";

import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import Portrait from "@/components/ui/Portrait";
import Icon from "@/components/ui/Icon";
import { projectImageUrl, type PublicProject } from "@/lib/projects";

const TILT = 8;
const STAGGER = 0.09;

/**
 * Full-bleed parallax project card (reference ParallaxWorkGrid card):
 * 4:5 cover, legibility gradient, 3-D tilt + glare on hover, description and
 * CTA fading in, staggered reveal when the grid enters the viewport.
 */
export default function ProjectCard({
  project,
  index = 0,
  isInView = true,
  animate = true,
}: {
  project: PublicProject;
  index?: number;
  isInView?: boolean;
  animate?: boolean;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spring = { stiffness: 220, damping: 22, mass: 0.4 };
  const x = useSpring(rawX, spring);
  const y = useSpring(rawY, spring);
  const rotateX = useTransform(y, (v) => (animate ? v * TILT : 0));
  const rotateY = useTransform(x, (v) => (animate ? -v * TILT : 0));

  const glareX = useTransform(x, (v) => (v + 1) * 50);
  const glareY = useTransform(y, (v) => (v + 1) * 50);
  const glareBg = useTransform(
    [glareX, glareY],
    ([gx, gy]) =>
      `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.18) 0%, transparent 60%)`,
  );

  const onMouseMove = (e: MouseEvent) => {
    if (!animate || !cardRef.current) return;
    const r = cardRef.current.getBoundingClientRect();
    rawX.set((e.clientX - r.left - r.width / 2) / (r.width / 2));
    rawY.set((e.clientY - r.top - r.height / 2) / (r.height / 2));
  };

  const onMouseLeave = () => {
    setHovered(false);
    rawX.set(0);
    rawY.set(0);
  };

  const variants = {
    hidden: { opacity: 0, y: 36, scale: 0.93 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.65, delay: index * STAGGER, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMouseMove}
      onMouseEnter={() => animate && setHovered(true)}
      onMouseLeave={onMouseLeave}
      variants={animate ? variants : undefined}
      initial={animate ? "hidden" : false}
      animate={animate && isInView ? "visible" : undefined}
      style={{ perspective: 1000, transformStyle: "preserve-3d" }}
      className="group relative rounded-2xl"
    >
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`View project: ${project.title}`}
        className="block rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent/60"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-line bg-ink-soft"
        >
          <div className="absolute inset-0 overflow-hidden">
            <Portrait
              src={projectImageUrl(project.imagePath, 800)}
              alt={project.title}
              className="h-full w-full transition-transform duration-700 group-hover:scale-110"
            />
          </div>

          {/* resting legibility gradient */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(to top, rgba(4,7,13,0.92) 0%, rgba(4,7,13,0.4) 40%, transparent 72%)",
              opacity: hovered ? 0 : 1,
            }}
          />
          {/* hover overlay */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 transition-opacity duration-500"
            style={{
              background:
                "linear-gradient(to top, rgba(4,7,13,0.96) 0%, rgba(4,7,13,0.72) 55%, rgba(4,7,13,0.22) 100%)",
              opacity: hovered ? 1 : 0,
            }}
          />
          <motion.div
            aria-hidden
            style={{ background: glareBg, opacity: hovered && animate ? 1 : 0 }}
            className="pointer-events-none absolute inset-0 mix-blend-soft-light transition-opacity duration-300"
          />

          <div className="absolute inset-x-4 top-4 z-10 flex items-start justify-between gap-2">
            {project.tag ? (
              <span className="rounded-full border border-white/20 bg-[rgba(4,7,13,0.7)] px-3 py-1 font-display text-[10px] tracking-[0.09em] text-white/75 uppercase backdrop-blur-md">
                {project.tag}
              </span>
            ) : (
              <span />
            )}
            <div className="flex shrink-0 items-center gap-1.5">
              {project.featured && (
                <span className="rounded-full border border-[rgba(166,218,255,0.4)] bg-[rgba(4,7,13,0.7)] px-3 py-1 font-display text-[10px] tracking-[0.09em] text-[#a6daff] uppercase backdrop-blur-md">
                  Featured
                </span>
              )}
              <span className="rounded-full border border-white/20 bg-[rgba(4,7,13,0.7)] px-3 py-1 font-display text-[10px] tracking-[0.09em] text-white/75 backdrop-blur-md">
                {project.year}
              </span>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col gap-3 p-5 sm:p-6">
            <p
              className="line-clamp-2 text-[13px] leading-relaxed text-white/80 transition-all duration-500 [@media(hover:none)]:opacity-100! [@media(hover:none)]:translate-y-0!"
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(6px)",
              }}
            >
              {project.pitch}
            </p>
            <h3 className="font-display text-base leading-snug font-bold tracking-[-0.02em] text-white sm:text-lg">
              {project.title}
            </h3>
            <div
              className="flex items-center gap-1.5 text-[13px] font-medium text-white/90 transition-all duration-500 [@media(hover:none)]:opacity-100! [@media(hover:none)]:translate-y-0!"
              style={{
                opacity: hovered ? 1 : 0,
                transform: hovered ? "translateY(0)" : "translateY(6px)",
              }}
            >
              View details
              <Icon
                name="arrowRight"
                size={13}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
