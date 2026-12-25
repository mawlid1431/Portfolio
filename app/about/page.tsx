import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import GlassButton from "@/components/ui/GlassButton";
import Reveal from "@/components/ui/Reveal";
import ScrollZoomReveal from "@/components/ui/ScrollZoomReveal";
import CardGlow from "@/components/ui/CardGlow";
import PageHeader from "@/components/ui/PageHeader";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import { HIGHLIGHTS } from "@/lib/data";
import {
  fetchPublicEducation,
  fetchPublicExperiences,
  fetchPublicSkills,
} from "@/lib/server/cms";
import {
  fetchSiteImageMap,
  resolveSiteImage,
  resolveSiteVideo,
  resolveSiteVideoPoster,
} from "@/lib/server/images";
import { seoAboutDescription } from "@/lib/seo/keywords";

export const metadata: Metadata = {
  title: "About Mowlid Haibe",
  description: seoAboutDescription,
  alternates: { canonical: "/about" },
};

export const revalidate = 60;

const card = "relative h-full overflow-hidden rounded-2xl border border-line bg-ink shadow-card";

export default async function AboutPage() {
  const [images, experience, education, techStack] = await Promise.all([
    fetchSiteImageMap(),
    fetchPublicExperiences(),
    fetchPublicEducation(),
    fetchPublicSkills(),
  ]);
  const flagSrc = resolveSiteImage(images, "flag", 1000);
  const graduationSrc = resolveSiteImage(images, "graduation", 1000);
  const showreelSrc = resolveSiteVideo(images, "about-showreel");
  const showreelPoster = resolveSiteVideoPoster(images, "about-showreel");

  return (
    <main>
      {/* intro */}
      <SectionShell className="pt-36 pb-12 md:pt-40 md:pb-16">
        <Container className="max-w-[960px]">
          <PageHeader
            badgeIcon="users"
            badge={<>👋 Hi, I&apos;m Mowlid Haibe</>}
            title="Mowlid Haibe — software that serves"
            accent="people"
          />
        </Container>
      </SectionShell>

      <ScrollZoomReveal
        videoSrc={showreelSrc}
        posterSrc={showreelPoster}
        leftText="Malitos"
        rightText="My story"
        buttonText="Play showreel"
      />

      {/* story */}
      <SectionShell className="py-16 md:py-24">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-12">
            <Reveal>
              <div className={card}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={flagSrc}
                  alt="Mowlid holding the Somaliland flag"
                  className="h-full w-full object-cover"
                />
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex h-full flex-col justify-center gap-6 text-base leading-[1.7em] tracking-[-0.01em] text-cream-dim">
                <p>
                  I&apos;m a Software Engineer and AI Innovator bridging the gap
                  between modern design, system architecture, and artificial
                  intelligence. I specialize in end-to-end development across
                  web, mobile, and intelligent systems — building scalable
                  applications for startups, nonprofits, and community-driven
                  organizations.
                </p>
                <p>
                  Originally from Somaliland, proudly graduated from the rigorous
                  ALX Software Engineering Program, and currently advancing my
                  Bachelor of Computer Science in Malaysia. With over 30 live
                  projects in production, I bring a product-first mindset to
                  engineering.
                </p>
                <p>
                  Beyond development, I actively contribute to youth empowerment,
                  entrepreneurship training, and mental health initiatives —
                  using technology as a tool for positive change. I believe great
                  software should not only work well, but also serve people and
                  communities.
                </p>
                <p className="font-display text-xl font-bold tracking-[-0.02em] text-heading">
                  <span className="text-fill-linear">&ldquo;Build a story for everyday&rdquo;</span>
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </SectionShell>

      {/* what I bring to the table */}
      <SectionShell className="py-24 md:py-32">
        <Container className="flex flex-col gap-11">
          <div className="flex flex-col items-center gap-6">
            <Reveal>
              <SectionBadge icon="star">Software Engineer | AI Innovator | 30+ live projects</SectionBadge>
            </Reveal>
            <Reveal>
              <SectionHeading>What I bring to the table</SectionHeading>
            </Reveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {HIGHLIGHTS.map((h, i) => (
              <Reveal key={h.title} delay={(i % 3) * 0.1} className="h-full">
                <div className={`${card} flex flex-col gap-5 p-6`}>
                  <span
                    aria-hidden
                    className="flex size-12 items-center justify-center rounded-lg bg-ink text-2xl shadow-pill"
                  >
                    {h.icon}
                  </span>
                  <div className="flex flex-col gap-2.5">
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-heading">
                      {h.title}
                    </h3>
                    <p className="text-base leading-[1.6em] tracking-[-0.02em] text-cream/60">
                      {h.text}
                    </p>
                  </div>
                  <CardGlow />
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </SectionShell>

      {/* experience */}
      {experience.length > 0 && (
        <SectionShell className="py-24 md:py-32">
          <Container className="flex max-w-[1040px] flex-col gap-11">
            <div className="flex flex-col items-center gap-6">
              <Reveal>
                <SectionBadge icon="briefcase">Career</SectionBadge>
              </Reveal>
              <Reveal>
                <SectionHeading>Work experience</SectionHeading>
              </Reveal>
            </div>

            <div className="flex flex-col gap-4">
              {experience.map((e, i) => (
                <Reveal key={e.role + e.org} delay={Math.min(i, 4) * 0.06}>
                  <div className={`${card} grid gap-4 p-6 md:grid-cols-[1fr_2fr] md:gap-8 md:p-8`}>
                    <div>
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-heading md:text-xl">
                        {e.role}
                      </h3>
                      <p className="mt-2 text-sm text-accent">{e.org}</p>
                      <p className="mt-1 font-display text-xs tracking-[0.08em] text-cream/50 uppercase">
                        {e.period}
                      </p>
                    </div>
                    <p className="text-base leading-[1.6em] tracking-[-0.02em] text-cream/60">
                      {e.text}
                    </p>
                    <CardGlow at="7.2% 6.1%" />
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </SectionShell>
      )}

      {/* education */}
      {education.length > 0 && (
        <SectionShell className="py-24 md:py-32">
          <Container className="flex flex-col gap-11">
            <div className="flex flex-col items-center gap-6">
              <Reveal>
                <SectionBadge icon="graduation">Learning never stops</SectionBadge>
              </Reveal>
              <Reveal>
                <SectionHeading>Education</SectionHeading>
              </Reveal>
            </div>

            <div className="grid gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="flex flex-col gap-4">
                {education.map((ed, i) => (
                  <Reveal key={ed.title} delay={Math.min(i, 4) * 0.06}>
                    <div className={`${card} p-6`}>
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-heading">
                          {ed.title}
                        </h3>
                        <span className="shrink-0 rounded-full border border-accent/40 px-3 py-1 font-display text-[11px] tracking-[0.06em] text-accent">
                          {ed.period}
                        </span>
                      </div>
                      <p className="mt-1 text-sm text-accent">{ed.org}</p>
                      <p className="mt-2 text-base leading-[1.6em] tracking-[-0.02em] text-cream/60">
                        {ed.text}
                      </p>
                      <CardGlow />
                    </div>
                  </Reveal>
                ))}
              </div>
              <Reveal className="hidden lg:block">
                <div className={`${card} min-h-[420px]`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={graduationSrc}
                    alt=""
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                </div>
              </Reveal>
            </div>
          </Container>
        </SectionShell>
      )}

      {/* tech stack */}
      {techStack.length > 0 && (
        <SectionShell className="py-24 md:py-32">
          <Container className="flex flex-col gap-11">
            <div className="flex flex-col items-center gap-6">
              <Reveal>
                <SectionBadge icon="layers">Technical arsenal</SectionBadge>
              </Reveal>
              <Reveal>
                <SectionHeading>My tech stack</SectionHeading>
              </Reveal>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {techStack.map((g, i) => (
                <Reveal key={g.group} delay={(i % 3) * 0.1} className="h-full">
                  <div className={`${card} p-6`}>
                    <h3 className="font-display text-xs tracking-[0.12em] text-cream/55 uppercase">
                      {g.group}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {g.items.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line bg-ink px-3 py-1.5 text-sm text-cream/75 shadow-pill"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <CardGlow />
                  </div>
                </Reveal>
              ))}
            </div>
          </Container>
        </SectionShell>
      )}

      {/* experience keywords for search */}
      <SectionShell ariaLabel="Experience and certifications" glow={false} className="py-16 md:py-20">
        <Container className="flex max-w-[860px] flex-col items-center gap-6 text-center">
          <Reveal>
            <SectionBadge icon="sparkles">Experience</SectionBadge>
          </Reveal>
          <Reveal>
            <p className="text-base leading-[1.7em] tracking-[-0.01em] text-cream-dim">
              Software engineer at <strong className="text-heading">BuildSom</strong>,
              digital media lead for <strong className="text-heading">Africa Science Week</strong>
              across 11 countries, community manager at{" "}
              <strong className="text-heading">BarkulanHub</strong>, and trainer at Mansa Musa
              Start School. ALX Africa, IBM Full Stack, Google Project Management, and
              FikrCamp graduate — building AI apps, fintech systems, nonprofit websites,
              and community platforms as <strong className="text-heading">Malitos</strong> /{" "}
              <strong className="text-heading">Devmalitos</strong>.
            </p>
          </Reveal>
        </Container>
      </SectionShell>

      {/* cta */}
      <SectionShell className="py-24 md:py-32">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Reveal>
            <SectionHeading accent="the world">Projects around</SectionHeading>
          </Reveal>
          <Reveal>
            <p className="mx-auto max-w-md text-base leading-[1.6em] text-cream-dim">
              Worked across Europe, the Middle East, Africa, and Asia.
            </p>
          </Reveal>
          <Reveal>
            <GlassButton href="/contact" icon="chat" variant="accent" className="mt-4">
              Get in touch
            </GlassButton>
          </Reveal>
        </Container>
      </SectionShell>

      <Footer />
    </main>
  );
}
