import type { Metadata } from "next";
import { SocialLinks } from "@/components/layout/social-links";
import { Motif } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { ButtonLink } from "@/components/ui/button";
import { CardPhoto } from "@/components/ui/card-photo";
import { PageHeader } from "@/components/ui/page-header";
import { Section, SectionHeading } from "@/components/ui/section";
import { photos } from "@/content/photos";
import { siteFacts } from "@/content/site-facts";

export const metadata: Metadata = {
  title: "Contact us",
  description:
    "Message Glasgow Indians Association on Instagram, or email us about urgent issues and sponsorship.",
  alternates: { canonical: "/contact" },
};

const topics = [
  {
    title: "Coming to an event",
    text: "Dates, venues and answers to common questions.",
    link: "See events",
    href: "/events",
  },
  {
    title: "Volunteering",
    text: "What it is like to help, and how to join in.",
    link: "Get involved",
    href: "/get-involved",
  },
  {
    title: "Event photos",
    text: "Our albums from past festivals are on Facebook.",
    link: "See photos",
    href: siteFacts.galleryUrl,
  },
];

export default function ContactPage() {
  const { email } = siteFacts.contact;

  return (
    <>
      <PageHeader title="Contact us">
        Send us a message and we will reply as soon as we can. We are
        volunteers, so it may take a little time.
      </PageHeader>

      <Section edge="navy">
        <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <div className="group relative flex min-h-[34rem] flex-col overflow-hidden rounded-[2rem] bg-marigold p-6 text-navy md:p-12">
            <CardPhoto photo={photos.cardInstagram} tone="marigold" position="50% 15%" textHeight={58} />
            <Rangoli className="absolute -right-16 -bottom-16 size-60 opacity-20" />
            <div className="relative flex grow flex-col items-start">
              <span className="mb-auto block size-20 rounded-full bg-navy p-3 md:size-24">
                <Motif name="flower" className="size-full" />
              </span>
              <h2 className="mt-6 text-4xl md:text-5xl">Message us on Instagram</h2>
              <p className="mt-4 max-w-lg text-lg">
                This is the best way to reach us about events, volunteering or
                anything else. It is also where we post every update.
              </p>
              <ButtonLink
                href={siteFacts.social.instagram}
                variant="secondary"
                className="mt-6"
              >
                DM us on Instagram
              </ButtonLink>
            </div>
          </div>

          <div className="on-dark group relative flex min-h-[34rem] flex-col overflow-hidden rounded-[2rem] bg-saltire p-6 text-white md:p-10">
            <CardPhoto photo={photos.cardEmail} tone="saltire" position="50% 20%" />
            <Rangoli className="absolute -top-8 -right-8 size-48 opacity-20 md:-top-2 md:-right-2" />
            <div className="relative flex grow flex-col items-start">
              <span className="mb-auto ml-auto block size-20 rounded-full bg-navy p-3 md:size-24">
                <Motif name="lantern" className="size-full" />
              </span>
              <h2 className="mt-6 text-3xl md:text-4xl">Email us</h2>
              <p className="mt-4 text-lg">
                For urgent issues, safety concerns and sponsorship.
              </p>
              <p className="mt-2 text-lg font-semibold break-all">{email}</p>
              <ButtonLink href={`mailto:${email}`} className="mt-6">
                Send an email
              </ButtonLink>
            </div>
          </div>
        </div>
        <p className="mt-6 max-w-3xl text-lg">
          <strong>If someone is in immediate danger, call 999.</strong> We do
          not monitor our messages around the clock.
        </p>
      </Section>

      <Section tone="white">
        <SectionHeading title="You may find your answer here" />
        <ul className="grid gap-x-10 gap-y-8 md:grid-cols-3">
          {topics.map(({ title, text, link, href }) => (
            <li key={title} className="border-t-4 border-saffron pt-5">
              <h3 className="text-2xl">{title}</h3>
              <p className="mt-2 mb-5">{text}</p>
              <ButtonLink href={href} variant="outline">
                {link}
              </ButtonLink>
            </li>
          ))}
        </ul>
      </Section>

      <Section>
        <SectionHeading title="Follow us" intro="See what we are up to." />
        <SocialLinks />
      </Section>
    </>
  );
}
