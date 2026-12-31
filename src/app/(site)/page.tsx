import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SocialLinks } from "@/components/layout/social-links";
import { Floaters, Petals } from "@/components/motifs/floaters";
import { Garland } from "@/components/motifs/garland";
import { Motif, type MotifName } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { ButtonLink } from "@/components/ui/button";
import { HighlightCard } from "@/components/highlight-card";
import { CardPhoto } from "@/components/ui/card-photo";
import { Carousel } from "@/components/ui/carousel";
import { Fact } from "@/components/ui/fact";
import type { PhotoTone } from "@/components/ui/photo-placeholder";
import { PointerParallax } from "@/components/ui/pointer-parallax";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import { Tagline } from "@/components/ui/tagline";
import {
  festivalCalendar,
  festivalSource,
  festivalYear,
} from "@/content/festival-calendar";
import { nextEvent } from "@/content/events";
import { highlights } from "@/content/highlights";
import { impactFigures, movingUpdate, partners } from "@/content/home";
import { photos, type Photo } from "@/content/photos";
import { flagship, flagshipSentence } from "@/content/flagship";
import { siteFacts } from "@/content/site-facts";
import { themes } from "@/content/themes";
import type { CardTone } from "@/lib/card-fade";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const themeTiles: Record<
  string,
  { tile: string; motif: MotifName; tone: CardTone; photo: Photo; position?: string }
> = {
  culture: {
    tile: "on-warm bg-saffron text-navy sm:col-span-2 lg:row-span-2 lg:min-h-[38rem]",
    motif: "kiteBlue",
    tone: "saffron",
    photo: photos.cardCulture,
    position: "50% 0%",
  },
  support: {
    tile: "on-dark bg-saltire text-white sm:col-span-2",
    motif: "lantern",
    tone: "saltire",
    photo: photos.cardSupport,
    position: "50% 28%",
  },
  wellbeing: {
    tile: "on-dark bg-green text-white",
    motif: "lotus",
    tone: "green",
    photo: photos.cardWellbeing,
    position: "50% 0%",
  },
  equality: {
    tile: "on-dark bg-navy text-white",
    motif: "thistle",
    tone: "navy",
    photo: photos.cardEquality,
    position: "50% 0%",
  },
};

const festivalMoments: {
  photo: Photo;
  label: string;
  tone: PhotoTone;
}[] = [
  {
    photo: photos.holi,
    label: flagship.holi,
    tone: "saltire",
  },
  {
    photo: photos.independenceDay,
    label: flagship.independenceDay,
    tone: "navy",
  },
  {
    photo: photos.ganeshUtsav,
    label: flagship.ganpati,
    tone: "saffron",
  },
  {
    photo: photos.garba,
    label: flagship.garba,
    tone: "green",
  },
];

function Hero() {
  return (
    <PointerParallax className="on-dark relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-x-0 top-0 h-60 md:h-full">
        <Image
          src={photos.hero.src}
          alt={photos.hero.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-top"
        />
        <div aria-hidden className="absolute inset-0 bg-linear-to-t from-navy via-navy/10 via-30% to-transparent md:from-22% md:via-navy/65 md:via-46% md:to-68%" />
      </div>
      <Petals />

      <Container className="relative z-1 pt-56 pb-36 md:pt-[23rem] lg:pt-[25rem]">
        <h1 className="max-w-5xl text-[2.9rem] md:text-6xl lg:text-[5rem]">
          Celebrating <span className="text-saffron">India</span>, at home in{" "}
          <span className="text-marigold">Glasgow</span>
        </h1>
        <div className="mt-6 grid gap-x-12 gap-y-6 lg:grid-cols-[1.2fr_1fr] lg:items-end">
          <div>
            <p className="font-display text-2xl leading-snug font-semibold md:text-3xl">
              <Tagline />
            </p>
            <p className="mt-3 max-w-xl text-lg md:text-xl">
              We are a Scottish charity bringing people together through Indian
              festivals, arts and community life.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 lg:justify-end">
            <ButtonLink href="/about">Who are we?</ButtonLink>
            <ButtonLink href="/get-involved" variant="onDark">
              Join the community
            </ButtonLink>
          </div>
        </div>
      </Container>

      <div aria-hidden className="absolute inset-x-0 bottom-16 h-14">
        {[
          "left-[6%] top-2 size-9",
          "left-[27%] top-5 size-11",
          "left-[52%] top-1 size-8",
          "left-[73%] top-5 size-11",
          "left-[91%] top-2 size-9",
        ].map((at, i) => (
          <span
            key={at}
            className={`ambient animate-drift absolute ${at}`}
            style={{ animationDelay: `${-i * 1.7}s` }}
          >
            <Motif name="diya" className="size-full" />
          </span>
        ))}
      </div>

      <div aria-hidden className="ambient animate-sway absolute -inset-x-4 top-0">
        <Garland />
      </div>
    </PointerParallax>
  );
}

/** Styled like an event ticket, overlapping the hero. */
function NextEvent() {
  return (
    <section aria-labelledby="next-event" className="relative z-1 -mt-14 pb-12">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-lift md:grid-cols-[1.1fr_1fr]">
          <div className="relative flex min-h-64 items-end overflow-hidden bg-marigold p-4 text-navy md:min-h-88 md:p-6">
            {nextEvent?.photo ? (
              <Image
                src={nextEvent.photo.src}
                alt={nextEvent.photo.alt}
                fill
                sizes="(min-width: 1280px) 40rem, (min-width: 768px) 52vw, 100vw"
                className="object-cover"
              />
            ) : (
              <Rangoli className="absolute -top-10 -right-10 size-96 opacity-20" />
            )}
            <div className="relative flex items-center gap-3 rounded-full bg-marigold py-2 pr-6 pl-2 shadow-lift">
              <span className="block size-12 rounded-full bg-navy p-2 md:size-14">
                <Motif name={nextEvent?.motif ?? "flower"} className="size-full" />
              </span>
              <p className="font-display text-2xl font-semibold md:text-3xl">
                {nextEvent ? nextEvent.name : "Coming soon"}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-start justify-center gap-6 p-6 md:p-10">
            <div>
              <h2 id="next-event" className="text-3xl md:text-4xl">
                Our next event
              </h2>
              {nextEvent ? (
                <>
                  <p className="mt-3 text-lg font-semibold text-navy">
                    {nextEvent.when}. {nextEvent.price}.
                  </p>
                  <p className="mt-1 text-lg">{nextEvent.summary}</p>
                </>
              ) : (
                <p className="mt-3 text-lg">
                  We announce every new event on Instagram first.
                </p>
              )}
            </div>
            <ButtonLink
              href={nextEvent ? "/events" : siteFacts.social.instagram}
              variant="secondary"
            >
              {nextEvent ? "See upcoming events" : "Follow us on Instagram"}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Moving strip that carries a short update. */
function UpdateStrip() {
  if (!movingUpdate) return null;
  return (
    <div className="overflow-hidden bg-ivory py-3">
      <p className="sr-only">{movingUpdate}</p>
      <div aria-hidden className="-mx-4 -rotate-1 bg-saffron py-3 text-navy">
        <div className="ambient animate-marquee flex w-max">
          {Array.from({ length: 20 }, (_, i) => (
            <span
              key={i}
              className="flex items-center gap-6 pr-6 font-display text-xl font-semibold whitespace-nowrap md:text-2xl"
            >
              {movingUpdate}
              <Motif name={i % 2 ? "kiteIndia" : "kiteBlue"} className="size-10" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <NextEvent />
      <UpdateStrip />

      <Section>
        <SectionHeading title="What we do" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {themes.map((theme) => {
            const { tile, motif, ...backdrop } = themeTiles[theme.id];
            const large = theme.id === "culture";
            return (
              <li
                key={theme.id}
                className={`group hover-lift reveal relative flex ${large ? "min-h-[26rem]" : "min-h-80"} flex-col justify-end overflow-hidden rounded-[2rem] p-6 md:p-8 ${tile}`}
              >
                <CardPhoto {...backdrop} textHeight={large ? 46 : 60} />
                <Rangoli
                  className={`absolute opacity-25 ${large ? "-top-7 -right-7 size-44 md:-top-4 md:-right-4 md:size-72" : "-top-6 -right-6 size-44"}`}
                />
                <span
                  className={`ambient animate-drift absolute ${large ? "top-5 right-5 size-20 md:top-10 md:right-10 md:size-44" : "top-6 right-6 size-20"}`}
                >
                  <Motif
                    name={motif}
                    className="size-full transition-transform duration-500 group-hover:scale-115 motion-reduce:transform-none"
                  />
                </span>
                <h3
                  className={`relative ${large ? "max-w-sm text-4xl md:text-5xl" : "max-w-52 text-2xl md:text-3xl"}`}
                >
                  <Link
                    href={`/what-we-do#${theme.id}`}
                    className="after:absolute after:-inset-96 after:z-1"
                  >
                    {theme.title}
                  </Link>
                </h3>
                <p className={`relative mt-3 ${large ? "max-w-md text-lg" : "max-w-sm"}`}>
                  {theme.summary}
                </p>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section
        tone="white"
        backdrop={
          <Floaters
            items={[
              { name: "paisley", at: "hidden lg:block bottom-6 left-[24%] size-24" },
            ]}
          />
        }
      >
        <SectionHeading title="Highlights" intro="Stories from our community." />
        <Carousel
          label="Highlights"
          slides={highlights.map((story) => ({
            id: story.slug,
            title: story.title,
            content: <HighlightCard story={story} />,
          }))}
        />
        <div className="mt-8">
          <ButtonLink href="/highlights" variant="outline">
            See all highlights
          </ButtonLink>
        </div>
      </Section>

      <Section
        tone="navy"
        edge="white"
        backdrop={
          <div aria-hidden className="ambient animate-turn absolute -top-40 -right-40 size-[40rem] opacity-20">
            <Rangoli className="size-full text-marigold" />
          </div>
        }
      >
        <SectionHeading
          title={`Festival dates for ${festivalYear}`}
          intro="When each festival falls in Glasgow. Dates in India can differ by a day."
        />
        <div className="mb-8 max-w-3xl rounded-card bg-marigold p-5 text-navy md:p-6">
          <p className="font-display text-xl font-semibold">
            Our celebrations may be on a different day
          </p>
          <p className="mt-1">
            These are the dates of the festivals themselves, not of our events.
            We will announce the date and venue of each Glasgow Indians Association celebration
            separately, so please check before you travel.
          </p>
          <p className="mt-3">
            Our flagship events are {flagshipSentence}. We support the other
            festivals or celebrate them in collaboration with partners.
          </p>
        </div>
        <div
          role="region"
          aria-label="Festival calendar, scrolls sideways"
          tabIndex={0}
          className="mx-[calc(50%-50vw)] overflow-x-auto px-[calc(50vw-50%)] pt-2 pb-5"
        >
          <ol className="flex w-max gap-4 md:gap-5">
            {festivalCalendar.map((festival) => (
              <li
                key={festival.name}
                className="group flex w-56 flex-col items-center rounded-t-[7rem] rounded-b-card bg-ivory px-4 pt-7 pb-6 text-center text-ink"
              >
                <span className="flex size-32 items-center justify-center rounded-full bg-navy">
                  <Motif
                    name={festival.motif}
                    className="size-20 transition-transform duration-500 group-hover:scale-115 group-hover:rotate-12 motion-reduce:transform-none"
                  />
                </span>
                <p className="mt-5 text-sm font-semibold text-saltire">
                  <Fact value={festival.when} />
                </p>
                <p className="mt-1 font-display text-xl leading-tight font-semibold text-navy">
                  {festival.name}
                </p>
                <p className="mt-2 text-sm">{festival.about}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-3 text-sm">
          Lunar festival dates from{" "}
          <a href={festivalSource.href} rel="noopener" className="font-semibold underline">
            {festivalSource.name}
          </a>
          , calculated for Glasgow.
        </p>
      </Section>

      <Section
        edge="navy"
        backdrop={
          <Floaters
            items={[
              { name: "flower", at: "top-12 right-6 size-16 md:right-[12%] md:size-24" },
              { name: "dandiya", at: "hidden md:block top-16 right-[26%] size-16", delay: 4 },
            ]}
          />
        }
      >
        <SectionHeading title="Festival moments" />
        <ul className="grid gap-4 sm:grid-cols-2 lg:gap-5">
          {festivalMoments.map(({ photo, label, tone }) => (
            <li key={label} className="reveal aspect-4/3">
              <SitePhoto
                photo={photo}
                label={label}
                tone={tone}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="size-full rounded-[2rem]"
              />
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <ButtonLink href={siteFacts.galleryUrl} variant="secondary">
            See our photo albums on Facebook
          </ButtonLink>
        </div>
      </Section>

      {impactFigures.length > 0 && (
        <Section tone="white">
          <SectionHeading title="Our impact" />
          <dl className="grid gap-6 sm:grid-cols-3">
            {impactFigures.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt>{label}</dt>
                <dd className="font-display text-5xl font-semibold text-navy">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      )}

      {partners.length > 0 && (
        <Section>
          <SectionHeading title="Partners and sponsors" />
          <ul className="flex flex-wrap gap-6">
            {partners.map(({ name, href }) => (
              <li key={name}>
                <a href={href} className="font-semibold text-saltire underline">
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <Section
        tone="green"
        edge="ivory"
        backdrop={
          <>
            <Rangoli className="absolute -bottom-52 left-1/2 size-[36rem] -translate-x-1/2 text-white opacity-15" />
            <Floaters
              items={[
                { name: "kite", at: "top-10 right-4 size-14 md:right-[4%] md:size-24" },
                { name: "thistle", at: "hidden lg:block bottom-8 left-[43%] size-20", delay: 3 },
              ]}
            />
          </>
        }
      >
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="max-w-60 text-4xl md:max-w-none md:text-5xl">Volunteer with us</h2>
            <p className="mt-4 mb-6 max-w-md text-lg">
              Help at a festival, share a skill or lend a hand behind the
              scenes.
            </p>
            <ButtonLink href="/get-involved">Get involved</ButtonLink>
          </div>
          <div>
            <h2 className="text-4xl md:text-5xl">Support our work</h2>
            <p className="mt-4 mb-6 max-w-md text-lg">
              Donations help us run events and activities for the community.
            </p>
            <ButtonLink href="/donate" variant="onDark">
              Donate
            </ButtonLink>
          </div>
        </div>
      </Section>

      <Section tone="white" edge="green">
        <div className="grid items-center gap-x-12 md:grid-cols-2">
          <SectionHeading
            title="Stay in touch"
            intro="Follow us for event news and photos. Our email newsletter is coming soon."
          />
          <SocialLinks />
        </div>
      </Section>
    </>
  );
}
