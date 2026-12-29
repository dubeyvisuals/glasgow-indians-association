import type { Metadata } from "next";
import { Floaters } from "@/components/motifs/floaters";
import { Motif, type MotifName } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { CardPhoto } from "@/components/ui/card-photo";
import { Fact } from "@/components/ui/fact";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import { Tagline } from "@/components/ui/tagline";
import { photos, type Photo } from "@/content/photos";
import { siteFacts } from "@/content/site-facts";
import type { CardTone } from "@/lib/card-fade";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Who Glasgow Indians Association is, what we stand for and how the charity is registered.",
  alternates: { canonical: "/about" },
};

const values: {
  title: string;
  text: string;
  motif: MotifName;
  tone: CardTone;
  photo: Photo;
  position: string;
  tile: string;
}[] = [
  {
    title: "Celebrate",
    text: "We share Indian culture with joy and open our celebrations to everyone.",
    motif: "splash",
    tone: "navy",
    photo: photos.cardCelebrate,
    position: "50% 40%",
    tile: "on-dark bg-navy text-white",
  },
  {
    title: "Respect",
    text: "We celebrate our heritage while respecting Scottish values.",
    motif: "thistle",
    tone: "saltire",
    photo: photos.cardRespect,
    position: "35% 0%",
    tile: "on-dark bg-saltire text-white",
  },
  {
    title: "Include",
    text: "We promote equality and diversity, and stand against racism and hate crime.",
    motif: "kiteBlue",
    tone: "saffron",
    photo: photos.cardInclude,
    position: "32% 20%",
    tile: "bg-saffron text-navy",
  },
  {
    title: "Care",
    text: "We look out for the health and wellbeing of our community.",
    motif: "lotus",
    tone: "green",
    photo: photos.cardCare,
    position: "50% 15%",
    tile: "on-dark bg-green text-white",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader title="About us">
        We help people experience and celebrate Indian culture outside India,
        while respecting Scottish values.
      </PageHeader>

      <Section edge="navy">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <h2 className="text-3xl md:text-4xl">Our story</h2>
            <p className="mt-4">
              <Fact value={siteFacts.foundingStory} />
            </p>
            <p className="mt-4">
              {siteFacts.name} became a registered Scottish charity on{" "}
              {siteFacts.charityRegistered}.
            </p>
            <p className="mt-4">
              In September 2026 we held the 10th Annual Ganesh Utsav and Shobha
              Yatra in association with Hindu Mandir Glasgow. A Consul from the
              Consulate General of India attended.
            </p>
          </div>
          <SitePhoto
            photo={photos.about}
            label="GIA community or committee"
            tone="saffron"
            className="mx-auto aspect-16/10 w-full max-w-xl rounded-t-[3rem] md:rounded-t-[5rem] rounded-b-card"
          />
        </div>
      </Section>

      <Section
        tone="navy"
        edge="ivory"
        backdrop={
          <>
            <div className="ambient animate-turn absolute -right-40 -bottom-60 size-[36rem] opacity-40">
              <Rangoli className="size-full text-saffron" />
            </div>
            <Floaters
              items={[
                { name: "diya", at: "hidden md:block top-16 right-[14%] size-28" },
              ]}
            />
          </>
        }
      >
        <h2 className="text-3xl md:text-4xl">Our mission</h2>
        <p className="mt-5 max-w-4xl font-display text-2xl leading-snug md:text-4xl">
          To promote Indian cultural heritage through festivals and the arts,
          and to build a connected, equal and healthy community in Glasgow.
        </p>
        <div className="mt-10 border-l-4 border-marigold pl-6">
          <p className="font-display text-3xl leading-snug font-semibold text-marigold md:text-5xl">
            <Tagline script="devanagari" />
          </p>
          <p className="mt-2 text-xl font-semibold md:text-2xl">
            <Tagline />
          </p>
          <p className="mt-1 text-lg">{siteFacts.tagline.english}</p>
        </div>
      </Section>

      <Section edge="navy">
        <SectionHeading title="Our values" />
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map(({ title, text, motif, tile, ...backdrop }) => (
            <li
              key={title}
              className={`group reveal relative flex min-h-96 flex-col overflow-hidden rounded-[2rem] p-6 ${tile}`}
            >
              <CardPhoto
                {...backdrop}
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
              <Rangoli className="absolute -top-20 -right-20 size-72 opacity-25" />
              <Motif name={motif} className="relative mb-auto size-20 drop-shadow-lg" />
              <h3 className="relative mt-8 text-2xl">{title}</h3>
              <p className="relative mt-2">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white" id="committee">
        <SectionHeading
          title="Our committee"
          intro="Volunteers who run the charity."
        />
        <Fact value={siteFacts.committee} />
      </Section>

      <Section id="charity-information">
        <SectionHeading title="Charity information" />
        <Card className="p-6 md:p-8">
          <dl className="grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-navy">Name</dt>
              <dd>{siteFacts.name}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Legal form</dt>
              <dd>{siteFacts.legalForm}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">
                Scottish Charity Number
              </dt>
              <dd>{siteFacts.charityNumber}</dd>
            </div>
            <div>
              <dt className="font-semibold text-navy">Registered</dt>
              <dd>{siteFacts.charityRegistered}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="font-semibold text-navy">Charitable purposes</dt>
              <dd>
                <ul className="list-disc pl-5">
                  {siteFacts.purposes.map((purpose) => (
                    <li key={purpose}>{purpose}</li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
          <div className="mt-8">
            <ButtonLink
              href={siteFacts.charityRegisterUrl}
              variant="secondary"
            >
              See our entry on the Scottish Charity Register
            </ButtonLink>
          </div>
        </Card>
      </Section>
    </>
  );
}
