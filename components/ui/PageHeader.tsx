"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import SectionBadge from "./SectionBadge";
import type { IconName } from "./Icon";

/**
 * Sub-page hero from the reference: badge + large radial-fill headline with an
 * italic accent, entering with the home hero's scale/fade treatment.
 */
export default function PageHeader({
  badgeIcon,
  badge,
  title,
  accent,
  lede,
  children,
}: {
  badgeIcon: IconName;
  badge: ReactNode;
  title: ReactNode;
  accent?: ReactNode;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.2, ease: [0.67, 0.33, 0.23, 1.02] }}
      className="flex flex-col items-center gap-6 text-center"
    >
      <SectionBadge icon={badgeIcon}>{badge}</SectionBadge>
      <h1 className="font-display max-w-4xl text-[34px] leading-[1.1] font-bold tracking-[-0.03em] text-heading sm:text-4xl md:text-6xl">
        <span className="text-fill-radial">
          {title}
          {accent ? (
            <>
              {" "}
              <span className="font-normal italic">{accent}</span>
            </>
          ) : null}
        </span>
      </h1>
      {lede ? (
        <p className="max-w-2xl text-base leading-[1.6em] tracking-[-0.02em] text-cream-dim">
          {lede}
        </p>
      ) : null}
      {children}
    </motion.div>
  );
}
