"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

/**
 * Scroll-triggered entrance from the reference: elements start 60px lower,
 * fully transparent, then spring up into place once.
 */
export default function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ type: "spring", stiffness: 125, damping: 30, mass: 1, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
