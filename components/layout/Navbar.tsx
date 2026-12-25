"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useQuery } from "convex/react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { api } from "@/convex/_generated/api";
import { trackAction } from "@/lib/analytics";
import CvPreviewModal from "./CvPreviewModal";
import GlassButton from "@/components/ui/GlassButton";
import ThemeToggle from "./ThemeToggle";
import Logo from "@/components/ui/Logo";
import { isAdminPath } from "@/lib/admin/path";
import { cn } from "@/lib/cn";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
];

const CONTACT = { label: "Get in touch", href: "/contact" };

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      aria-hidden
    >
      {open ? (
        <path d="M18 6L6 18M6 6L18 18" />
      ) : (
        <>
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </>
      )}
    </svg>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const [cvOpen, setCvOpen] = useState(false);
  const cv = useQuery(api.cv.getPublic);

  if (isAdminPath(pathname)) return null;

  const close = () => setOpenForPath(null);
  const openCv = () => {
    close();
    setCvOpen(true);
    void trackAction("cv_opened");
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: "spring", stiffness: 125, damping: 50, mass: 1, delay: 0.5 }}
        className="fixed inset-x-0 top-0 z-50 border-b-2 border-line bg-[var(--nav-bg)] pt-safe backdrop-blur-[12px]"
      >
        <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between gap-3 px-4 pt-4 pb-3.5 sm:px-6 md:px-10 md:pt-5 md:pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpenForPath(open ? null : pathname)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              className="flex size-10 cursor-pointer items-center justify-center rounded-lg border border-line text-cream/70 transition-colors hover:text-heading md:hidden"
            >
              <MenuIcon open={open} />
            </button>

            {/* brand clear-space: padding ≥ bracket height on every side */}
            <Link href="/" onClick={close} aria-label="Malitos — home" className="block py-1">
              <Logo className="h-6 sm:h-7 md:h-8" />
            </Link>
          </div>

          <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
            {LINKS.map((l) => {
              const active = isActive(pathname, l.href);
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "group relative text-sm font-medium tracking-[-0.01em] transition-colors duration-300",
                    active ? "text-heading" : "text-cream/60 hover:text-heading",
                  )}
                >
                  {l.label}
                  <span
                    className={cn(
                      "absolute -bottom-1.5 left-0 h-px bg-heading transition-all duration-300",
                      active
                        ? "w-full opacity-80"
                        : "w-0 opacity-0 group-hover:w-full group-hover:opacity-60",
                    )}
                  />
                </Link>
              );
            })}
            <button
              type="button"
              onClick={openCv}
              className="group relative cursor-pointer text-sm font-medium tracking-[-0.01em] text-cream/60 transition-colors duration-300 hover:text-heading"
            >
              CV
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-heading opacity-0 transition-all duration-300 group-hover:w-full group-hover:opacity-60" />
            </button>
          </nav>

          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <GlassButton href={CONTACT.href} icon="chat" className="hidden md:inline-flex">
              {CONTACT.label}
            </GlassButton>
          </div>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              id="mobile-nav"
              aria-label="Mobile"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line md:hidden"
            >
              <div className="flex flex-col gap-1 px-4 py-3">
                {[...LINKS, CONTACT].map((l) => {
                  const active = isActive(pathname, l.href);
                  return (
                    <Link
                      key={l.href}
                      href={l.href}
                      onClick={close}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-3 text-sm font-medium transition-colors duration-200",
                        active
                          ? "bg-ink-soft text-heading"
                          : "text-cream/60 hover:bg-ink-soft/50 hover:text-heading",
                      )}
                    >
                      {l.label}
                    </Link>
                  );
                })}
                <GlassButton type="button" icon="file" onClick={openCv} className="mt-2 w-full">
                  CV
                </GlassButton>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </motion.header>

      <CvPreviewModal open={cvOpen} onClose={() => setCvOpen(false)} cv={cv} />
    </>
  );
}
