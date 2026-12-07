import Portrait from "./Portrait";
import Reveal from "./Reveal";
import GlassButton from "./GlassButton";
import ProjectGrid from "./ProjectGrid";
import SectionShell, { Container } from "./ui/SectionShell";
import SectionBadge from "./ui/SectionBadge";
import SectionHeading from "./ui/SectionHeading";
import { IMAGES } from "@/lib/data";
import type { PublicProject } from "@/lib/projects";

/** Home preview of featured projects (reference WorkPreview). */
export default function Work({
  featured = [],
  portraitSrc = IMAGES.portrait,
}: {
  featured?: PublicProject[];
  portraitSrc?: string;
}) {
  return (
    <SectionShell id="work" className="py-20 md:py-28">
      {/* faint grayscale portrait backdrop, vignetted into the ink */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] grayscale">
        <Portrait src={portraitSrc} alt="" className="h-full w-full" />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(75% 64% at 50% 50%, transparent 0%, var(--ink) 100%)",
        }}
      />

      <Container className="relative flex flex-col items-center gap-10 md:gap-12">
        <div className="flex flex-col items-center gap-6">
          <Reveal>
            <SectionBadge icon="target">Selected work</SectionBadge>
          </Reveal>
          <Reveal>
            <SectionHeading>Projects</SectionHeading>
          </Reveal>
        </div>

        <ProjectGrid projects={featured} />

        <Reveal>
          <GlassButton href="/projects" icon="target">
            View all
          </GlassButton>
        </Reveal>
      </Container>
    </SectionShell>
  );
}
