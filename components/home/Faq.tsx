"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import GlassButton from "@/components/ui/GlassButton";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/ui/CardGlow";
import Icon from "@/components/ui/Icon";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import type { PublicFaq } from "@/lib/server/cms";

function FaqItem({
  faq,
  open,
  onToggle,
  id,
}: {
  faq: PublicFaq;
  open: boolean;
  onToggle: () => void;
  id: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-[10px] border border-line bg-ink shadow-card">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={id}
        className="relative z-10 flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left"
      >
        <span className="text-base tracking-[-0.02em] text-cream">{faq.q}</span>
        <motion.span
          animate={{ rotate: open ? -180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-cream/70"
        >
          <Icon name="chevronDown" size={18} />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            initial={{ height: 0, opacity: 0, filter: "blur(5px)" }}
            animate={{ height: "auto", opacity: 1, filter: "blur(0px)" }}
            exit={{ height: 0, opacity: 0, filter: "blur(5px)" }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-base leading-[1.6em] tracking-[-0.02em] text-cream/60">
              {faq.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
      <CardGlow at="7.2% 6.1%" />
    </div>
  );
}

/** FAQ in the reference layout: contact card on the left, accordion on the right. */
export default function Faq({ items }: { items: PublicFaq[] }) {
  const [openIdx, setOpenIdx] = useState<number>(0);

  if (items.length === 0) return null;

  return (
    <SectionShell id="faq" className="py-24 md:py-32">
      <Container className="flex flex-col gap-12">
        <div className="flex flex-col items-center gap-6">
          <Reveal>
            <SectionBadge icon="help">Got questions?</SectionBadge>
          </Reveal>
          <Reveal>
            <SectionHeading>FAQ</SectionHeading>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[380px_1fr]">
          <Reveal>
            <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-[20px] border border-line bg-ink p-8 text-center shadow-card">
              <div className="flex size-12 items-center justify-center rounded-lg bg-ink shadow-pill">
                <Icon name="help" size={24} className="text-cream" />
              </div>
              <p className="font-display text-xl leading-[1.2] font-bold tracking-[-0.02em] text-heading">
                Got questions?
              </p>
              <GlassButton href="/contact" icon="chat">
                Get in touch
              </GlassButton>
              <CardGlow />
            </div>
          </Reveal>

          <Reveal className="flex flex-col gap-3">
            {items.map((f, i) => (
              <FaqItem
                key={f.q}
                id={`faq-panel-${i}`}
                faq={f}
                open={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? -1 : i)}
              />
            ))}
          </Reveal>
        </div>
      </Container>
    </SectionShell>
  );
}
