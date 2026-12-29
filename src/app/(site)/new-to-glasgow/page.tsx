import type { Metadata } from "next";
import { Floaters } from "@/components/motifs/floaters";
import { Motif } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { ButtonLink } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import { Tagline } from "@/components/ui/tagline";
import {
  citizensAdviceUrl,
  firstSteps,
  mandir,
  studentSocieties,
  welcomeLetter,
} from "@/content/new-to-glasgow";
import { photos } from "@/content/photos";
import { siteFacts } from "@/content/site-facts";

export const metadata: Metadata = {
  title: "New to Glasgow",
  description:
    "A welcome from Glasgow Indians Association, with first steps on housing, health and work, and places to meet people.",
  alternates: { canonical: "/new-to-glasgow" },
};

export default function NewToGlasgowPage() {
  return (
    <>
      <PageHeader title="New to Glasgow">
        Just landed, or curious about Indian culture in your own city? You are
        welcome here.
      </PageHeader>

      <Section edge="navy">
        <div className="grid items-center lg:grid-cols-2 lg:gap-10">
          <SitePhoto
            photo={photos.newcomer}
            label="GIA community"
            className="aspect-4/3 rounded-[2rem]"
          />
          <div className="relative z-1 mx-3 -mt-12 rounded-[2rem] bg-white p-6 shadow-lift md:mx-10 md:p-10 lg:mx-0 lg:mt-0">
            <span className="ambient animate-drift absolute -top-8 right-6 block size-16 md:-top-10 md:right-10 md:size-24">
              <Motif name="flower" className="size-full" />
            </span>
            <h2 className="text-3xl md:text-4xl">Dear newcomer,</h2>
            <div className="mt-5 space-y-4 text-lg">
              {welcomeLetter.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-6 font-display text-xl font-semibold text-navy">
              From all of us at {siteFacts.name}
            </p>
            <p className="mt-1">
              <Tagline />
            </p>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          title="One thing at a time"
          intro="Six places to start, with links to those who can help."
        />
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {firstSteps.map(({ title, text, link, href, motif }) => (
            <li
              key={title}
              className="reveal flex flex-col rounded-[2rem] bg-ivory p-6 md:p-8"
            >
              <span className="block size-20 rounded-full bg-navy p-4">
                <Motif name={motif} className="size-full" />
              </span>
              <h3 className="mt-5 text-2xl">{title}</h3>
              <p className="mt-2 mb-4">{text}</p>
              <a
                href={href}
                rel="noopener"
                className="mt-auto inline-flex min-h-11 items-center font-semibold text-saltire underline underline-offset-4 hover:text-navy"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-8 max-w-3xl text-lg">
          We do not run these services ourselves, but we can point you to the
          right one. For free, confidential advice on housing, work or money,
          contact{" "}
          <a
            href={citizensAdviceUrl}
            rel="noopener"
            className="font-semibold text-saltire underline underline-offset-4"
          >
            Citizens Advice
          </a>
          .
        </p>
      </Section>

      <Section
        tone="navy"
        edge="white"
        backdrop={
          <>
            <div aria-hidden className="ambient animate-turn absolute -right-40 -bottom-48 size-[40rem] opacity-25">
              <Rangoli className="size-full text-saffron" />
            </div>
          </>
        }
      >
        <div className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 className="text-4xl md:text-5xl">Meet people at the mandir</h2>
          <p className="mt-4 text-lg">
            We work closely with {mandir.name}. Many people have made
            connections there that helped them later on, and you do not need to
            be a member to walk in.
          </p>
          <p className="mt-4 text-lg font-semibold">{mandir.address}</p>
          <ButtonLink href={mandir.href} className="mt-6">
            See opening times
          </ButtonLink>
        </div>
          <SitePhoto
            photo={photos.mandir}
            label="Hindu Mandir Glasgow"
            className="aspect-4/3 rounded-t-[5rem] rounded-b-card md:rounded-t-[10rem]"
          />
        </div>
      </Section>

      <Section edge="navy">
        <div className="grid gap-x-12 lg:grid-cols-[1fr_1.5fr]">
          <SectionHeading
            title="Studying here?"
            intro="Find the society at your university. It is one of the quickest ways to make friends."
          />
          <ul>
            {studentSocieties.map(({ name, society, href }) => (
              <li
                key={name}
                className="border-b-2 border-dotted border-saffron py-5 first:pt-0"
              >
                <h3 className="text-2xl">{name}</h3>
                <a
                  href={href}
                  rel="noopener"
                  className="inline-flex min-h-11 items-center font-semibold text-saltire underline underline-offset-4 hover:text-navy"
                >
                  {society}
                </a>
              </li>
            ))}
            <li className="pt-5 text-lg">
              Somewhere else? Ask your students&apos; union about its Indian
              society.
            </li>
          </ul>
        </div>
      </Section>

      <Section
        tone="green"
        edge="ivory"
        backdrop={
          <Floaters
            items={[
              { name: "kite", at: "hidden md:block top-12 right-[8%] size-32" },
              { name: "thistle", at: "hidden lg:block bottom-10 right-[26%] size-24", delay: 3 },
            ]}
          />
        }
      >
        <h2 className="max-w-xl text-4xl md:text-5xl">Come and say hello</h2>
        <p className="mt-4 mb-6 max-w-xl text-lg">
          Our festivals are open to everyone, wherever you are from. If you are
          stuck and do not know who to ask, send us a message.
        </p>
        <div className="flex flex-wrap gap-4">
          <ButtonLink href="/events">See events</ButtonLink>
          <ButtonLink href={siteFacts.social.instagram} variant="onDark">
            DM us on Instagram
          </ButtonLink>
        </div>
      </Section>
    </>
  );
}
