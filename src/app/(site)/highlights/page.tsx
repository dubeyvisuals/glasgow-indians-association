import type { Metadata } from "next";
import { HighlightCard } from "@/components/highlight-card";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { highlights } from "@/content/highlights";
import { siteFacts } from "@/content/site-facts";

export const metadata: Metadata = {
  title: "Highlights",
  description: "Stories and photos from Glasgow Indians Association.",
  alternates: { canonical: "/highlights" },
};

export default function HighlightsPage() {
  return (
    <>
      <PageHeader title="Highlights">
        Stories and photos from our community in Glasgow.
      </PageHeader>
      <Section edge="navy">
        <h2 className="sr-only">All stories</h2>
        <ul className="space-y-8">
          {highlights.map((story) => (
            <li key={story.slug}>
              <HighlightCard story={story} />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <p className="text-lg">Want to see more, or hear it first?</p>
          <ButtonLink href={siteFacts.galleryUrl} variant="secondary">
            See our photo albums
          </ButtonLink>
          <ButtonLink href={siteFacts.social.instagram} variant="outline">
            Follow us on Instagram
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
