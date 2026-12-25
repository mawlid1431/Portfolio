import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import SectionShell, { Container } from "@/components/ui/SectionShell";

export const metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <main>
      <SectionShell className="pt-36 pb-20 md:pt-40 md:pb-28">
        <Container className="max-w-[860px]">
          <PageHeader badgeIcon="file" badge="Legal" title="Terms of" accent="Service" />
          <div className="relative mt-12 flex flex-col gap-6 overflow-hidden rounded-2xl border border-line bg-ink p-6 text-base leading-[1.7em] tracking-[-0.01em] text-cream-dim shadow-card sm:p-8">
          <p>
            All client work is delivered under a standard freelance agreement:
            you own the final deliverables once the project is paid in full.
          </p>
          <p>
            Each service package includes the revision rounds listed on the
            services section. Additional revisions or scope changes are quoted
            separately before any work begins.
          </p>
          <p>
            Portfolio pieces shown on this site remain the property of their
            respective owners and are displayed with permission.
          </p>
        </div>
        </Container>
      </SectionShell>
      <Footer />
    </main>
  );
}
