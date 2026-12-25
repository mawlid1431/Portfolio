"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import Portrait from "@/components/ui/Portrait";
import CardGlow from "@/components/ui/CardGlow";
import Icon from "@/components/ui/Icon";
import { projectImageUrl, type PublicProject } from "@/lib/projects";

/** Compact reference-style cards shown under a project detail page. */
export default function RelatedProjects({ projects }: { projects: PublicProject[] }) {
  const reduce = useReducedMotion();
  if (projects.length === 0) return null;

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p, i) => (
        <motion.li
          key={p.slug}
          initial={reduce ? false : { opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ type: "spring", stiffness: 125, damping: 30, delay: i * 0.09 }}
        >
          <Link
            href={`/projects/${p.slug}`}
            className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-card transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-line-strong focus-visible:outline-2 focus-visible:outline-accent"
          >
            <CardGlow />
            <div className="relative overflow-hidden">
              <Portrait
                src={projectImageUrl(p.imagePath, 640)}
                alt={p.title}
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-soft to-transparent" />
            </div>
            <div className="relative flex flex-1 flex-col gap-2.5 p-5">
              <div className="flex flex-wrap items-center gap-2">
                {p.tag && (
                  <span className="rounded-full border border-line bg-ink px-2.5 py-0.5 font-display text-[10px] tracking-[0.09em] text-cream/75 uppercase">
                    {p.tag}
                  </span>
                )}
                <span className="rounded-full border border-line bg-ink px-2.5 py-0.5 font-display text-[10px] tracking-[0.06em] text-cream/75">
                  {p.year}
                </span>
              </div>
              <h3 className="font-display text-lg leading-snug font-bold tracking-[-0.02em] text-heading">
                {p.title}
              </h3>
              <p className="line-clamp-2 text-sm leading-relaxed text-cream-dim">{p.pitch}</p>
              <span className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent">
                View project
                <Icon
                  name="arrowRight"
                  size={14}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
