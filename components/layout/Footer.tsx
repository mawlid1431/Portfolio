import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { fetchPublicSocials } from "@/lib/server/cms";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Get in touch", href: "/contact" },
];

const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

const headingClass = "font-display text-[10px] sm:text-xs font-medium tracking-[0.12em] text-cream/40 uppercase";
const linkClass = "break-words text-[13px] sm:text-sm text-cream/60 transition-colors duration-300 hover:text-heading";

/** Reference footer: brand + tagline, quick links, socials; legal row below. */
export default async function Footer() {
  const socials = await fetchPublicSocials();

  return (
    <footer className="border-t border-line bg-ink">
      <div className="mx-auto w-full max-w-[1200px] px-5 py-12 sm:px-6 md:px-10">
        <div className="grid grid-cols-3 gap-x-4 gap-y-10 sm:gap-x-8 md:grid-cols-[1.4fr_1fr_1fr] md:gap-x-12">
          <div className="flex min-w-0 flex-col gap-3">
            <Link href="/" aria-label="Malitos — home" className="block w-fit py-1">
              {/* phones: brand mark (wordmark would fall under its 120px minimum in a 1/3 column) */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/brand/malitos-mark-light.svg"
                alt="Malitos"
                width={76}
                height={40}
                className="h-7 w-auto sm:hidden"
              />
              <Logo className="hidden h-7 sm:block md:h-8" />
            </Link>
            <p className="max-w-xs text-xs leading-relaxed text-cream/50 sm:text-sm">
              Mowlid Haibe · Malitos · Devmalitos — full-stack developer, Malaysia
            </p>
          </div>

          <div className="flex min-w-0 flex-col gap-3">
            <p className={headingClass}>Quick Links</p>
            <nav aria-label="Footer" className="flex flex-col gap-2.5">
              {QUICK_LINKS.map((l) => (
                <Link key={l.href} href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              ))}
            </nav>
          </div>

          {socials.length > 0 && (
            <div className="flex min-w-0 flex-col gap-3">
              <p className={headingClass}>Follow</p>
              <nav aria-label="Social" className="grid grid-cols-1 gap-y-2.5 lg:grid-cols-2 lg:gap-x-10">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className={linkClass}
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-cream/40">
            © {new Date().getFullYear()} Mowlid Haibe. All rights reserved.
          </p>
          <nav aria-label="Legal" className="flex items-center gap-5">
            {LEGAL_LINKS.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="text-xs text-cream/50 transition-colors duration-300 hover:text-heading"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
