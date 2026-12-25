import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import SectionShell, { Container } from "@/components/ui/SectionShell";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main>
      <SectionShell className="pt-36 pb-20 md:pt-40 md:pb-28">
        <Container className="max-w-[860px]">
          <PageHeader badgeIcon="shield" badge="Legal" title="Privacy" accent="Policy" />
          <div className="relative mt-12 flex flex-col gap-6 overflow-hidden rounded-2xl border border-line bg-ink p-6 text-base leading-[1.7em] tracking-[-0.01em] text-cream-dim shadow-card sm:p-8">
          <p>
            This website does not collect personal data beyond what you choose
            to share when contacting me by email or through the contact form.
          </p>
          <p>
            Information you send (name, email, project details) is used only to
            respond to your inquiry and is never sold or shared with third
            parties.
          </p>
          <p>
            To see how the site is used and fix problems, it records page
            views, the site you came from, technical error reports, and actions
            such as opening the CV or sending the contact form. These use a
            random ID that lasts only for your visit, contain no names or email
            addresses, and are processed by LogBrew, a monitoring service.
          </p>
          <p>
            Questions? Reach out at{" "}
            <a
              href="mailto:malitmohamud@gmail.com"
              className="text-heading underline decoration-line-strong underline-offset-4 hover:decoration-accent"
            >
              malitmohamud@gmail.com
            </a>
            .
          </p>
        </div>
        </Container>
      </SectionShell>
      <Footer />
    </main>
  );
}
