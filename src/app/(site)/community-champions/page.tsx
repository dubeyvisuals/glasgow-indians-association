import type { Metadata } from "next";
import { ChampionCard } from "@/components/champion-card";
import { Floaters } from "@/components/motifs/floaters";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { champions } from "@/content/champions";
import { siteFacts } from "@/content/site-facts";

export const metadata: Metadata = {
  title: "Community champions",
  description:
    "The organisations and groups that help Glasgow Indians Association put on its events.",
  alternates: { canonical: "/community-champions" },
};

export default function CommunityChampionsPage() {
  return (
    <>
      <PageHeader title="Community champions">
        The organisations and groups that help make our events happen, with
        funding or in other ways.
      </PageHeader>

      {champions.length > 0 && (
        <Section edge="navy">
          <SectionHeading title="Thank you to our community champions" />
          <ul className="grid gap-6 lg:grid-cols-2">
            {champions.map((champion, index) => (
              <li key={champion.name} className="reveal">
                {/* Different start points, so the cards do not move in step. */}
                <div
                  className="ambient animate-float h-full"
                  style={{ animationDelay: `${-index * 2.7}s` }}
                >
                  <ChampionCard champion={champion} index={index} />
                </div>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section
        tone="green"
        edge={champions.length > 0 ? "ivory" : "navy"}
        backdrop={
          <Floaters
            items={[
              { name: "kite", at: "top-12 right-4 size-16 md:right-[8%] md:size-32" },
              { name: "flower", at: "hidden md:block bottom-8 right-[26%] size-20", delay: 3 },
            ]}
          />
        }
      >
        <h2 className="max-w-72 text-4xl md:max-w-none md:text-5xl">
          Become a community champion
        </h2>
        <p className="mt-4 mb-6 max-w-xl text-lg">
          If your organisation would like to support our events, email us at{" "}
          <span className="inline-block font-semibold">{siteFacts.contact.email}</span>.
        </p>
        <ButtonLink href={`mailto:${siteFacts.contact.email}`}>Email us</ButtonLink>
      </Section>
    </>
  );
}
