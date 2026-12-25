import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import { expertiseHighlights } from "@/lib/seo/keywords";

/** Crawlable expertise tags tied to real projects & experience */
export default function SeoExpertise() {
  return (
    <SectionShell ariaLabel="Expertise and services" className="py-20 md:py-28">
      <Container className="flex flex-col items-center gap-6 text-center">
        <Reveal>
          <SectionBadge icon="code">Expertise</SectionBadge>
        </Reveal>
        <Reveal>
          <SectionHeading accent="projects & experience">
            Trending skills from my
          </SectionHeading>
        </Reveal>
        <Reveal>
          <p className="mx-auto max-w-3xl text-base leading-[1.6em] tracking-[-0.02em] text-cream-dim">
            AI agents, intelligent CRM, nonprofit &amp; charity websites, fintech
            billing, Umrah travel platforms, community apps, education sites, and
            startup MVPs — built with Next.js, React, TypeScript, React Native,
            Convex, OpenAI, Claude, and Stripe.
          </p>
        </Reveal>
        <Reveal className="w-full">
          <ul className="mt-2 flex flex-wrap justify-center gap-2.5">
            {expertiseHighlights.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.href}
                  className="inline-flex items-center rounded-full border border-line bg-ink px-4 py-2 font-display text-xs tracking-[0.02em] text-cream/70 shadow-pill transition-colors duration-300 hover:border-line-strong hover:text-heading"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
