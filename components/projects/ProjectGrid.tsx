"use client";

import { useRef } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import ProjectCard from "./ProjectCard";
import type { PublicProject } from "@/lib/projects";

/** Reference ParallaxWorkGrid: 1 / 2 / 3 columns, staggered reveal, reduced-motion aware. */
export default function ProjectGrid({ projects }: { projects: PublicProject[] }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(gridRef, { once: true, margin: "-80px" });
  const reduced = useReducedMotion();
  const animate = !reduced;

  if (projects.length === 0) return null;

  return (
    <div
      ref={gridRef}
      className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
    >
      {projects.map((project, index) => (
        <ProjectCard
          key={project.slug}
          project={project}
          index={index}
          isInView={isInView}
          animate={animate}
        />
      ))}
    </div>
  );
}
