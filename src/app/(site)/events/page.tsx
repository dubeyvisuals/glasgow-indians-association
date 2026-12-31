import type { Metadata } from "next";
import { Floaters } from "@/components/motifs/floaters";
import { Motif } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import {
  collaborations,
  eventQuestions,
  flagshipEvents,
  nextEvent,
} from "@/content/events";
import { festivalDate, festivalSource } from "@/content/festival-calendar";
import { flagshipSentence } from "@/content/flagship";
import { siteFacts } from "@/content/site-facts";

export const metadata: Metadata = {
  title: "Events",
  description:
    `${flagshipSentence} with Glasgow Indians Association. Everyone is welcome.`,
  alternates: { canonical: "/events" },
};

function NextEventFeature() {
  if (!nextEvent) {
    return (
      <EmptyState
        title="Our next event is on its way"
        action={
          <ButtonLink href={siteFacts.social.instagram} variant="secondary">
            Follow us on Instagram
          </ButtonLink>
        }
      >
        We announce every new event on Instagram first.
      </EmptyState>
    );
  }

  const details = [
    { term: "When", value: nextEvent.when, note: nextEvent.whenNote },
    { term: "Where", value: nextEvent.where, note: nextEvent.whereNote },
    { term: "Cost", value: nextEvent.price, note: nextEvent.priceNote },
  ];

  return (
    <div className="overflow-hidden rounded-[2rem] bg-white shadow-lift">
      <div className="grid lg:grid-cols-[1.25fr_1fr]">
        <SitePhoto
          photo={nextEvent.photo}
          label={nextEvent.name}
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="aspect-4/3 lg:aspect-auto"
        />
        <div className="relative overflow-hidden bg-marigold p-6 text-navy md:p-10">
          <Rangoli className="absolute -right-32 -bottom-32 size-96 opacity-20" />
          <div className="relative">
            <p className="font-semibold">Next event</p>
            <h2 className="mt-1 text-5xl md:text-6xl">{nextEvent.name}</h2>
            <p className="mt-4 text-lg">{nextEvent.summary}</p>
            <dl className="mt-6 space-y-4 border-t-2 border-dotted border-navy pt-6">
              {details.map(({ term, value, note }) => (
                <div key={term}>
                  <dt className="font-semibold">{term}</dt>
                  <dd>
                    <span className="block font-display text-xl leading-snug font-semibold">
                      {value}
                    </span>
                    {note}
                  </dd>
                </div>
              ))}
            </dl>
            <ButtonLink
              href={siteFacts.social.instagram}
              variant="secondary"
              className="mt-8"
            >
              Get updates on Instagram
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EventsPage() {
  return (
    <>
      <PageHeader title="Events">
        Colour, music, dance and food through the year. Everyone is welcome, so
        bring your friends.
      </PageHeader>

      <Section edge="navy">
        <NextEventFeature />
      </Section>

      <Section tone="white">
        <SectionHeading
          title="Our flagship events"
          intro="The four celebrations we organise every year."
        />
        <p className="mb-8 max-w-3xl rounded-card bg-marigold p-5 text-navy">
          The dates below are the festivals&apos; own dates. We may celebrate on
          a different day, so wait for our announcement before you make plans.
        </p>
        <ul className="grid gap-6 md:grid-cols-2">
          {flagshipEvents.map(({ name, text, motif, photo }) => (
            <li
              key={name}
              className="reveal flex flex-col overflow-hidden rounded-[2rem] bg-ivory"
            >
              {photo ? (
                <SitePhoto photo={photo} label={name} className="aspect-16/10" />
              ) : (
                <div
                  aria-hidden
                  className="relative flex aspect-16/10 items-center justify-center overflow-hidden bg-saltire"
                >
                  <Rangoli className="absolute size-[30rem] text-white opacity-20" />
                  <Motif name={motif} className="relative size-32 md:size-44" />
                </div>
              )}
              <div className="flex flex-col gap-4 p-6 sm:flex-row md:p-8">
                <Motif name={motif} className="size-14 shrink-0" />
                <div>
                  <h3 className="text-2xl md:text-3xl">{name}</h3>
                  <p className="mt-1 font-semibold text-saltire">
                    Festival date: {festivalDate(name)}
                  </p>
                  <p className="mt-3">{text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="navy"
        edge="white"
        backdrop={
          <div aria-hidden className="ambient animate-turn absolute -right-40 -bottom-40 size-[36rem] opacity-20">
            <Rangoli className="size-full text-marigold" />
          </div>
        }
      >
        <SectionHeading
          title="Events we support"
          intro="We hold these in collaboration with the Consulate General of India, Edinburgh and Hindu Mandir Glasgow, or play a supporting role."
        />
        <ul className="grid gap-6 md:grid-cols-2">
          {collaborations.map(({ name, festival, motif }) => (
            <li
              key={name}
              className="flex items-center gap-5 rounded-[2rem] border-2 border-white/30 bg-navy p-6 md:p-8"
            >
              <Motif name={motif} className="size-20 shrink-0 md:size-24" />
              <div>
                <h3 className="text-2xl md:text-3xl">{name}</h3>
                <p className="mt-1">Festival date: {festivalDate(festival)}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm">
          Lunar festival dates on this page are from{" "}
          <a href={festivalSource.href} rel="noopener" className="font-semibold underline">
            {festivalSource.name}
          </a>
          , calculated for Glasgow.
        </p>
      </Section>

      <Section edge="navy">
        <div className="grid gap-x-12 lg:grid-cols-[1fr_1.8fr]">
          <SectionHeading title="Before you come" />
          <dl className="space-y-6">
            {eventQuestions.map(({ question, answer }) => (
              <div key={question} className="border-b-2 border-dotted border-saffron pb-6">
                <dt className="font-display text-2xl font-semibold text-navy">
                  {question}
                </dt>
                <dd className="mt-2 max-w-2xl text-lg">{answer}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section
        tone="green"
        edge="ivory"
        backdrop={
          <Floaters
            items={[
              { name: "kite", at: "top-12 right-4 size-16 md:right-[8%] md:size-32" },
              { name: "flower", at: "hidden md:block bottom-8 right-[26%] size-20", delay: 3 },
            ]}
          />
        }
      >
        <h2 className="max-w-60 text-4xl md:max-w-none md:text-5xl">
          Hear about it first
        </h2>
        <p className="mt-4 mb-6 max-w-xl text-lg">
          Instagram is where we post every update, and the best place to message
          us. You can look back at past events in our Facebook albums.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href={siteFacts.social.instagram}>
            Follow us on Instagram
          </ButtonLink>
          <ButtonLink href={siteFacts.galleryUrl} variant="onDark">
            See photos on Facebook
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
