import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import Finale from "@/components/layout/Finale";
import ProjectGrid from "@/components/projects/ProjectGrid";
import PageHeader from "@/components/ui/PageHeader";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import { fetchPublicProjects } from "@/lib/server/projects";
import { fetchSiteImageMap, resolveSiteImage } from "@/lib/server/images";
import { seoProjectsDescription } from "@/lib/seo/keywords";

export const metadata: Metadata = {
  title: "Projects by Mowlid Haibe",
  description: seoProjectsDescription,
  alternates: { canonical: "/projects" },
};

export const revalidate = 60;

export default async function ProjectsPage() {
  const [projects, images] = await Promise.all([fetchPublicProjects(), fetchSiteImageMap()]);

  return (
    <main>
      <SectionShell className="pt-36 pb-20 md:pt-40 md:pb-28">
        <Container className="flex flex-col items-center gap-14 md:gap-16">
          <PageHeader
            badgeIcon="target"
            badge="Successful projects"
            title="Devmalitos"
            accent="projects"
            lede={
              <>
                Portfolio by Mowlid Haibe (Malitos): AI apps like CallBack AI &amp; Pure
                CRM, nonprofit sites like Mubarak Charity, fintech with BarkulanFintech,
                travel platforms like SkyDanubia, community apps, education platforms, and
                30+ live products built with Next.js, React, and TypeScript.
              </>
            }
          />
          <ProjectGrid projects={projects} />
        </Container>
      </SectionShell>

      <Finale
        mediaSrc={resolveSiteImage(images, "working", 1400)}
        eyebrow={null}
        heading="Have a project in mind?"
        body={null}
        primary={{ label: "Let’s talk", href: "/contact" }}
        secondary={null}
      />

      <Footer />
    </main>
  );
}
