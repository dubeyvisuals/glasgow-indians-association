import type { Metadata } from "next";
import { Floaters } from "@/components/motifs/floaters";
import { Motif, type MotifName } from "@/components/motifs/motif";
import { ButtonLink } from "@/components/ui/button";
import { Fact } from "@/components/ui/fact";
import type { PhotoTone } from "@/components/ui/photo-placeholder";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import { themes } from "@/content/themes";

export const metadata: Metadata = {
  title: "What we do",
  description:
    "Festivals and arts, community support, wellbeing and equality work by Glasgow Indians Association.",
  alternates: { canonical: "/what-we-do" },
};

const looks: Record<string, { tone: PhotoTone; motif: MotifName }> = {
  culture: { tone: "saffron", motif: "kiteBlue" },
  support: { tone: "saltire", motif: "lantern" },
  wellbeing: { tone: "green", motif: "flower" },
  equality: { tone: "navy", motif: "paisley" },
};

export default function WhatWeDoPage() {
  return (
    <>
      <PageHeader title="What we do">
        Our work covers culture, community, wellbeing and equality.
      </PageHeader>

      {themes.map((theme, index) => (
        <Section
          key={theme.id}
          id={theme.id}
          tone={index % 2 === 0 ? "ivory" : "white"}
          edge={index === 0 ? "navy" : undefined}
        >
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
            <div
              className={`relative ${index % 2 === 1 ? "md:order-last" : ""}`}
            >
              <SitePhoto
                photo={theme.photo}
                label={theme.photoLabel}
                tone={looks[theme.id].tone}
                className="mx-auto aspect-5/4 w-full max-w-lg rounded-t-[5rem] md:rounded-t-[10rem] rounded-b-card"
              />
              <span className="ambient animate-drift absolute right-2 -bottom-4 size-24 md:size-32">
                <Motif name={looks[theme.id].motif} className="size-full" />
              </span>
            </div>
            <div>
              <h2 className="text-4xl md:text-5xl">{theme.title}</h2>
              <p className="mt-4 text-lg">{theme.body}</p>
              <h3 className="mt-6 text-xl">{theme.listTitle}</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 marker:text-saffron">
                {theme.items.map((item) => (
                  <li key={item}>
                    <Fact value={item} />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Section>
      ))}

      <Section
        tone="green"
        edge="white"
        backdrop={
          <Floaters
            items={[
              { name: "kite", at: "top-12 right-4 size-16 md:right-[10%] md:size-32" },
              { name: "flower", at: "hidden md:block bottom-8 right-[28%] size-20", delay: 3 },
            ]}
          />
        }
      >
        <h2 className="text-3xl md:text-4xl">Take part</h2>
        <p className="mt-3 mb-6 max-w-xl text-lg">
          Come to an event, or help us make the next one happen.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/events">See events</ButtonLink>
          <ButtonLink href="/get-involved" variant="onDark">
            Get involved
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
