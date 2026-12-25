import Link from "next/link";
import Reveal from "@/components/ui/Reveal";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import { seoLongDescription } from "@/lib/seo/keywords";

const linkClass =
  "text-heading underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent";

/** Visible crawlable copy — Google ranks page text, not meta keywords alone. */
export default function SeoIntro() {
  return (
    <SectionShell id="intro" ariaLabel="About Mowlid Haibe" className="py-20 md:py-28">
      <Container className="flex max-w-[960px] flex-col items-center gap-6 text-center">
        <Reveal>
          <SectionBadge icon="users">Malitos · Devmalitos</SectionBadge>
        </Reveal>
        <Reveal>
          <SectionHeading accent="& AI innovator">
            Mowlid Haibe — Full-stack developer
          </SectionHeading>
        </Reveal>
        <Reveal className="flex flex-col gap-4">
          <p className="text-base leading-[1.6em] tracking-[-0.02em] text-cream-dim">
            {seoLongDescription}
          </p>
          <p className="text-base leading-[1.6em] tracking-[-0.02em] text-cream-dim">
            Explore my{" "}
            <Link href="/projects" className={linkClass}>
              portfolio
            </Link>
            , read{" "}
            <Link href="/about" className={linkClass}>
              about Mowlid
            </Link>
            , or{" "}
            <Link href="/contact" className={linkClass}>
              hire me for your next project
            </Link>
            .
          </p>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
