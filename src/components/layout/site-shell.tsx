import Link from "next/link";
import type { ReactNode } from "react";
import { Ribbon } from "@/components/motifs/ribbon";
import { Logo } from "@/components/ui/logo";
import { Tagline } from "@/components/ui/tagline";
import { Container } from "@/components/ui/section";
import { urgentNotice, type AlertNotice } from "@/content/home";
import { donateLink, mainNav, policyNav } from "@/content/navigation";
import { siteFacts } from "@/content/site-facts";
import { MotionToggle } from "./motion-toggle";
import { SiteNav } from "./site-nav";
import { SocialLinks } from "./social-links";

function AlertBar({ notice }: { notice: AlertNotice }) {
  if (!notice) return null;
  return (
    <aside aria-label="Urgent notice" className="bg-marigold text-navy">
      <Container className="py-3 font-semibold">
        {notice.href ? (
          <Link href={notice.href} className="underline underline-offset-4">
            {notice.message}
          </Link>
        ) : (
          notice.message
        )}
      </Container>
    </aside>
  );
}

function SiteHeader() {
  return (
    <header className="on-dark relative z-10 bg-navy text-white">
      <Container className="flex items-center gap-3 py-3 md:gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Logo alt="" sizes="96px" className="w-20 shrink-0 sm:w-24" />
          <span className="max-w-36 font-display text-base leading-tight sm:text-lg font-semibold">
            {siteFacts.name}
          </span>
        </Link>
        <SiteNav />
      </Container>
      <Ribbon />
    </header>
  );
}

function SiteFooter() {
  const linkClass =
    "inline-flex min-h-11 items-center underline-offset-4 hover:underline";
  return (
    <footer className="on-dark mt-auto bg-navy text-white">
      <Ribbon />
      <Container className="grid gap-10 py-12 md:grid-cols-3">
        <div>
          <Logo className="w-48" sizes="192px" />
          <p className="mt-4 font-display text-xl leading-snug font-semibold text-marigold">
            <Tagline />
          </p>
          <p className="mt-4 font-semibold">{siteFacts.name}</p>
          <p>Scottish Charity {siteFacts.charityNumber}</p>
          <p className="mt-4">
            <a
                href={`mailto:${siteFacts.contact.email}`}
                className={`${linkClass} break-all`}
              >
                {siteFacts.contact.email}
              </a>
          </p>
        </div>
        <nav aria-label="Quick links">
          <h2 className="text-xl">Quick links</h2>
          <ul className="mt-3 grid grid-cols-2 gap-x-4">
            {[...mainNav, donateLink].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 text-xl">Follow us</h2>
          <SocialLinks onDark />
        </div>
      </Container>
      <nav aria-label="Policies" className="border-t border-white/20">
        <Container className="py-4">
          <ul className="flex flex-wrap gap-x-6">
            {policyNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </nav>
    </footer>
  );
}

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-10 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:font-semibold focus:text-navy"
      >
        Skip to main content
      </a>
      <AlertBar notice={urgentNotice} />
      <SiteHeader />
      <main id="main" tabIndex={-1} className="outline-none">
        {children}
      </main>
      <SiteFooter />
      <MotionToggle />
    </div>
  );
}
