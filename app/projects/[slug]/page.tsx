import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Footer from "@/components/layout/Footer";
import GlassButton from "@/components/ui/GlassButton";
import Portrait from "@/components/ui/Portrait";
import Reveal from "@/components/ui/Reveal";
import RelatedProjects from "@/components/projects/RelatedProjects";
import SectionBadge from "@/components/ui/SectionBadge";
import SectionHeading from "@/components/ui/SectionHeading";
import Icon from "@/components/ui/Icon";
import SectionShell from "@/components/ui/SectionShell";
import { fetchPublicProjects, fetchProjectBySlug } from "@/lib/server/projects";
import { projectImageUrl } from "@/lib/projects";

export const revalidate = 60;

export async function generateStaticParams() {
  const projects = await fetchPublicProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await fetchProjectBySlug(slug);
  if (!data) return { title: "Project not found" };

  return {
    title: data.project.title,
    description: data.project.pitch,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const [data, all] = await Promise.all([fetchProjectBySlug(slug), fetchPublicProjects()]);

  if (!data) notFound();

  const { project, nextSlug, prevSlug } = data;
  const gallery = [
    ...new Set((project.images?.length ? project.images : [project.imagePath]).filter(Boolean)),
  ];
  const extraImages = gallery.slice(1);

  // Related: same category first, then the most recent others; max 3.
  const others = all.filter((p) => p.slug !== project.slug);
  const related = [
    ...others.filter((p) => project.tag && p.tag === project.tag),
    ...others.filter((p) => !project.tag || p.tag !== project.tag),
  ].slice(0, 3);

  const details: { label: string; value: string }[] = [
    { label: "Project", value: project.title },
    { label: "Category", value: project.tag || "Web project" },
    { label: "Year", value: String(project.year) },
    { label: "Status", value: project.liveUrl ? "Live" : "In progress" },
  ];

  return (
    <main>
      <SectionShell className="pt-32 pb-20 md:pt-36 md:pb-28">
        <article className="mx-auto w-full max-w-[960px] px-5 sm:px-6 md:px-10">
          <Reveal>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-heading"
            >
              <Icon name="arrowLeft" size={16} />
              All projects
            </Link>
          </Reveal>

          <Reveal delay={0.05}>
            <div className="relative mt-8 overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-card">
              <Portrait
                src={projectImageUrl(project.imagePath, 1200)}
                alt={project.title}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              {project.tag && (
                <span className="rounded-full border border-line bg-ink px-3 py-1 font-display text-[11px] tracking-[0.09em] text-cream/75 uppercase shadow-pill">
                  {project.tag}
                </span>
              )}
              {project.featured && (
                <span className="rounded-full border border-accent/40 bg-ink px-3 py-1 font-display text-[11px] tracking-[0.06em] text-accent uppercase">
                  Featured
                </span>
              )}
              <span className="rounded-full border border-line bg-ink px-3 py-1 font-display text-[11px] tracking-[0.06em] text-cream/75 shadow-pill">
                {project.year}
              </span>
            </div>

            <h1 className="font-display mt-6 text-[34px] leading-[1.1] font-bold tracking-[-0.03em] text-heading sm:text-4xl md:text-6xl">
              <span className="text-fill-radial">{project.title}</span>
            </h1>

            <div className="mt-8 grid gap-8 md:grid-cols-[1fr_280px] md:gap-10">
              <div>
                <h2 className="font-display text-xs tracking-[0.12em] text-cream/50 uppercase">
                  About the project
                </h2>
                <p className="mt-3 text-base leading-[1.7em] tracking-[-0.01em] text-cream-dim md:text-lg">
                  {project.pitch}
                </p>
              </div>
              <dl className="relative h-fit divide-y divide-line overflow-hidden rounded-2xl border border-line bg-ink-soft px-5 shadow-card">
                {details.map((d) => (
                  <div key={d.label} className="flex items-baseline justify-between gap-4 py-3.5">
                    <dt className="font-display text-[11px] tracking-[0.09em] text-cream/50 uppercase">
                      {d.label}
                    </dt>
                    <dd className="text-right text-sm font-medium text-heading">{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              {project.liveUrl ? (
                <GlassButton href={project.liveUrl} external variant="accent" icon="external">
                  View live site
                </GlassButton>
              ) : (
                <span className="glass-btn glass-btn-ghost glass-btn-md pointer-events-none opacity-70">
                  <span className="glass-btn-label">Live link coming soon</span>
                </span>
              )}
              <GlassButton href="/contact" icon="chat">
                Start a similar project
              </GlassButton>
            </div>

            {extraImages.length > 0 && (
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {extraImages.map((img) => (
                  <div
                    key={img}
                    className="overflow-hidden rounded-2xl border border-line bg-ink-soft shadow-card"
                  >
                    <Portrait
                      src={projectImageUrl(img, 900)}
                      alt={project.title}
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </div>
                ))}
              </div>
            )}
          </Reveal>

          <Reveal delay={0.15}>
            <nav
              aria-label="Project navigation"
              className="mt-16 flex flex-col gap-4 border-t border-line pt-10 sm:flex-row sm:items-center sm:justify-between"
            >
              {prevSlug ? (
                <Link
                  href={`/projects/${prevSlug}`}
                  className="inline-flex items-center gap-2 text-sm text-cream/60 transition-colors hover:text-heading"
                >
                  <Icon name="arrowLeft" size={16} />
                  Previous project
                </Link>
              ) : (
                <span />
              )}

              {nextSlug ? (
                <GlassButton href={`/projects/${nextSlug}`} icon="arrowRight" className="sm:ml-auto">
                  Next project
                </GlassButton>
              ) : (
                <GlassButton href="/projects" icon="target" className="sm:ml-auto">
                  Back to all projects
                </GlassButton>
              )}
            </nav>
          </Reveal>
        </article>
      </SectionShell>

      {related.length > 0 && (
        <SectionShell className="py-20 md:py-28" ariaLabel="Related projects">
          <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-6 md:px-10">
            <Reveal>
              <div className="flex flex-col items-center gap-5 text-center">
                <SectionBadge icon="layers">Keep exploring</SectionBadge>
                <SectionHeading accent="projects">Related</SectionHeading>
              </div>
            </Reveal>
            <div className="mt-12">
              <RelatedProjects projects={related} />
            </div>
          </div>
        </SectionShell>
      )}

      <Footer />
    </main>
  );
}
