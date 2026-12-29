import type { Metadata } from "next";
import { Floaters } from "@/components/motifs/floaters";
import { Motif, type MotifName } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { ButtonLink } from "@/components/ui/button";
import { CardPhoto } from "@/components/ui/card-photo";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import { Tagline } from "@/components/ui/tagline";
import { photos, type Photo } from "@/content/photos";
import { siteFacts } from "@/content/site-facts";
import type { CardTone } from "@/lib/card-fade";

export const metadata: Metadata = {
  title: "Get involved",
  description:
    "Volunteer with Glasgow Indians Association or sponsor our events. No forms and no membership: just message us on Instagram.",
  alternates: { canonical: "/get-involved" },
};

const rewards: {
  title: string;
  text: string;
  motif: MotifName;
  tone: CardTone;
  photo: Photo;
  position: string;
  tile: string;
}[] = [
  {
    title: "See how it is done",
    text: "Experience how we plan and run events on a big stage, miles away from home.",
    motif: "lantern",
    tone: "saltire",
    photo: photos.cardSeeHow,
    position: "55% 30%",
    tile: "on-dark bg-saltire text-white",
  },
  {
    title: "Make real friends",
    text: "Build genuine connections with the people working beside you.",
    motif: "flower",
    tone: "green",
    photo: photos.cardFriends,
    position: "50% 0%",
    tile: "on-dark bg-green text-white",
  },
  {
    title: "Keep the memories",
    text: "Take home memories you will cherish for the rest of your life.",
    motif: "kiteBlue",
    tone: "saffron",
    photo: photos.cardMemories,
    position: "50% 25%",
    tile: "bg-saffron text-navy",
  },
];

const steps = [
  {
    title: "Follow us",
    text: "We post every event and call for help on Instagram.",
  },
  {
    title: "Send us a DM",
    text: "Tell us your name and how you would like to help.",
  },
  {
    title: "Join in",
    text: "We will reply with what happens next.",
  },
];

function InstagramButton({ className }: { className?: string }) {
  return (
    <ButtonLink href={siteFacts.social.instagram} className={className}>
      DM us on Instagram
    </ButtonLink>
  );
}

export default function GetInvolvedPage() {
  const { email } = siteFacts.contact;

  return (
    <>
      <PageHeader title="Get involved">
        Help bring India&apos;s festivals to Glasgow. There is no form to fill
        in and no membership to buy.
      </PageHeader>

      <Section edge="navy">
        <div className="grid items-center gap-8 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <SitePhoto
            photo={photos.volunteer}
            label="GIA volunteers"
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="aspect-4/3 w-full rounded-[2rem]"
          />
          <div>
            <h2 className="text-4xl md:text-5xl">Volunteer with us</h2>
            <p className="mt-4 text-lg">
              Our events are run by people who give their time. Help at a
              festival, share a skill or lend a hand behind the scenes.
            </p>
            <p className="mt-4 text-lg">
              There is no minimum age, and people of every background are
              welcome.
            </p>
            <InstagramButton className="mt-6" />
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading title="What you will take away" />
        <p className="-mt-4 mb-8 text-lg md:-mt-6">
          <Tagline className="font-display text-2xl font-semibold text-navy" />
          <span className="block">
            {siteFacts.tagline.english}. This is what our volunteers do.
          </span>
        </p>
        <ul className="grid gap-6 md:grid-cols-3">
          {rewards.map(({ title, text, motif, tile, ...backdrop }) => (
            <li
              key={title}
              className={`group reveal relative flex min-h-96 flex-col overflow-hidden rounded-[2rem] p-6 md:p-8 ${tile}`}
            >
              <CardPhoto {...backdrop} />
              <Rangoli className="absolute -top-20 -right-20 size-72 opacity-25" />
              <Motif name={motif} className="relative mb-auto size-20 drop-shadow-lg md:size-24" />
              <h3 className="relative mt-8 text-2xl md:text-3xl">{title}</h3>
              <p className="relative mt-2 text-lg">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        tone="navy"
        edge="white"
        backdrop={
          <Floaters
            items={[
              { name: "kite", at: "top-16 right-4 size-14 md:right-[8%] md:size-24" },
              { name: "diya", at: "hidden lg:block top-24 right-[24%] size-20", delay: 3 },
            ]}
          />
        }
      >
        <SectionHeading title="How to join" />
        <ol className="grid gap-8 md:grid-cols-3">
          {steps.map(({ title, text }, i) => (
            <li key={title} className="flex gap-5">
              <span
                aria-hidden
                className="flex size-14 shrink-0 items-center justify-center rounded-full bg-marigold font-display text-2xl font-bold text-navy"
              >
                {i + 1}
              </span>
              <div>
                <h3 className="text-2xl">{title}</h3>
                <p className="mt-1 text-lg">{text}</p>
              </div>
            </li>
          ))}
        </ol>
        <InstagramButton className="mt-10" />
      </Section>

      <Section edge="navy">
        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <div>
            <h2 className="text-3xl md:text-4xl">Have something else in mind?</h2>
            <p className="mt-4 mb-6 max-w-lg text-lg">
              If you would like to perform, run a stall or share an idea, ask us
              in a message.
            </p>
            <InstagramButton />
          </div>
          <div id="sponsors">
            <h2 className="text-3xl md:text-4xl">Sponsor our events</h2>
            <p className="mt-4 max-w-lg text-lg">
              Sponsors can contact us at our official email address.
            </p>
            <p className="mt-2 text-lg font-semibold break-all text-navy">
              {email}
            </p>
            <ButtonLink
              href={`mailto:${email}`}
              variant="secondary"
              className="mt-6"
            >
              Email us
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
