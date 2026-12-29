import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SocialLinks } from "./social-links";

/** Temporary page for sections built in a later phase. */
export function comingSoonPage(title: string) {
  const metadata: Metadata = { title, robots: { index: false } };

  function ComingSoon() {
    return (
      <>
        <PageHeader title={title}>
          We are still building this page. Follow us for the latest in the
          meantime.
        </PageHeader>
        <Section>
          <SocialLinks />
          <div className="mt-8">
            <ButtonLink href="/">Back to the home page</ButtonLink>
          </div>
        </Section>
      </>
    );
  }

  return { metadata, Page: ComingSoon };
}
