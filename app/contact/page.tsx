import type { Metadata } from "next";
import Footer from "@/components/layout/Footer";
import GlassButton from "@/components/ui/GlassButton";
import Reveal from "@/components/ui/Reveal";
import CardGlow from "@/components/ui/CardGlow";
import Icon from "@/components/ui/Icon";
import PageHeader from "@/components/ui/PageHeader";
import SectionShell, { Container } from "@/components/ui/SectionShell";
import ContactForm from "@/components/contact/ContactForm";
import { SITE } from "@/lib/data";
import { fetchPublicSocials } from "@/lib/server/cms";
import { fetchSiteImageMap, resolveSiteImage } from "@/lib/server/images";

export const metadata: Metadata = {
  title: "Hire Mowlid Haibe — Get in touch",
  description:
    "Contact Mowlid Haibe (Malitos · Devmalitos) for web development, full-stack apps, and AI solutions. Based in Malaysia, working with clients worldwide.",
  alternates: { canonical: "/contact" },
};

export const revalidate = 60;

export default async function ContactPage() {
  const [images, socials] = await Promise.all([
    fetchSiteImageMap(),
    fetchPublicSocials(),
  ]);
  const workingSrc = resolveSiteImage(images, "working", 900);

  return (
    <main>
      <SectionShell className="pt-36 pb-20 md:pt-40 md:pb-28">
        <Container className="flex flex-col gap-14 md:gap-16">
          <PageHeader
            badgeIcon="chat"
            badge="Get in touch"
            title="Let’s start"
            accent="building"
          />

          <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8">
            {/* info card */}
            <Reveal delay={0.1} className="h-full">
              <div className="relative flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-ink shadow-card">
                <div className="relative h-56 sm:h-64">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={workingSrc}
                    alt="Mowlid working"
                    className="h-full w-full object-cover"
                  />
                  <div
                    aria-hidden
                    className="absolute inset-0"
                    style={{ background: "linear-gradient(to top, var(--ink), transparent 70%)" }}
                  />
                </div>
                <div className="flex flex-1 flex-col gap-6 p-6 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="relative flex size-3 items-center justify-center">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                      <span className="relative inline-flex size-2 rounded-full bg-accent" />
                    </span>
                    <span className="font-display text-xs tracking-[0.12em] text-cream/60 uppercase">
                      Available for hire
                    </span>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 font-display text-xs tracking-[0.12em] text-cream/45 uppercase">
                      <Icon name="mail" size={14} /> Email
                    </p>
                    <a
                      href={`mailto:${SITE.email}`}
                      className="mt-1.5 block break-all text-lg text-heading transition-colors hover:text-accent"
                    >
                      {SITE.email}
                    </a>
                  </div>

                  <div>
                    <p className="flex items-center gap-2 font-display text-xs tracking-[0.12em] text-cream/45 uppercase">
                      <Icon name="mapPin" size={14} /> Based in
                    </p>
                    <p className="mt-1.5 text-lg text-heading">
                      {SITE.location} — working worldwide
                    </p>
                  </div>

                  {socials.length > 0 && (
                    <div className="mt-auto">
                      <p className="font-display text-xs tracking-[0.12em] text-cream/45 uppercase">
                        Find me on
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2.5">
                        {socials.map((s) => (
                          <GlassButton key={s.label} href={s.href} external size="sm">
                            {s.label}
                          </GlassButton>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
                <CardGlow />
              </div>
            </Reveal>

            {/* form */}
            <Reveal delay={0.2}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </SectionShell>

      <Footer />
    </main>
  );
}
