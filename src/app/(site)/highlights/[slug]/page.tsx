import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StoryCover } from "@/components/story-cover";
import { ButtonLink } from "@/components/ui/button";
import { Fact } from "@/components/ui/fact";
import { PageHeader } from "@/components/ui/page-header";
import { Section } from "@/components/ui/section";
import { SitePhoto } from "@/components/ui/site-photo";
import { highlights } from "@/content/highlights";
import { siteFacts } from "@/content/site-facts";

type Props = PageProps<"/highlights/[slug]">;

const findStory = (slug: string) =>
  highlights.find((story) => story.slug === slug);

export function generateStaticParams() {
  return highlights.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.summary,
    alternates: { canonical: `/highlights/${slug}` },
    openGraph: story.cover && { images: [story.cover.src] },
  };
}

export default async function HighlightPage({ params }: Props) {
  const { slug } = await params;
  const story = findStory(slug);
  if (!story) notFound();

  return (
    <article>
      <PageHeader title={story.title}>{story.summary}</PageHeader>

      <Section edge="navy">
        <StoryCover
          story={story}
          sizes="(min-width: 1280px) 76rem, 100vw"
          className="aspect-16/10 w-full rounded-[2rem] md:aspect-[1.87]"
        />
        {story.cover?.credit && (
          <p className="mt-3 px-2 text-sm">Photo: {story.cover.credit}</p>
        )}
        <div className="mt-8 max-w-3xl md:mt-12">
          <p className="font-semibold">
            <Fact value={story.date} />
          </p>
          <div className="mt-4 space-y-5 text-lg md:text-xl md:leading-relaxed">
            {story.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {story.stats && (
            <dl className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
              {story.stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="flex flex-col-reverse justify-end rounded-3xl bg-navy p-5 text-white"
                >
                  <dt>{label}</dt>
                  <dd className="font-display text-4xl font-semibold text-marigold">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
          <ul className="mt-8 flex flex-wrap gap-x-4 gap-y-5">
            {story.links.map(({ href, label, note }, i) => (
              <li key={href}>
                <ButtonLink href={href} variant={i ? "outline" : "primary"}>
                  {label}
                </ButtonLink>
                {note && <p className="mt-2 px-2">{note}</p>}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section tone="white">
        {story.photos.length > 0 && (
          <h2 className="mb-8 text-4xl md:text-5xl">In pictures</h2>
        )}
        {story.photos.length > 0 && (
        <ul className={`grid gap-4 lg:gap-5 ${story.photos.length === 3 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
          {story.photos.map((photo, i) => (
            <li
              key={photo.src}
              className={i === 0 ? "md:col-span-full" : undefined}
            >
              <SitePhoto
                photo={photo}
                label={story.title}
                sizes={
                  i === 0 ? "(min-width: 1280px) 76rem, 100vw" : "(min-width: 768px) 33vw, 100vw"
                }
                className={`w-full rounded-[2rem] ${i === 0 ? "aspect-16/10 md:aspect-[1.87]" : "aspect-16/10"}`}
              />
            </li>
          ))}
        </ul>
        )}
        <div className="flex flex-wrap gap-4 not-first:mt-8">
          <ButtonLink href="/highlights" variant="outline">
            All highlights
          </ButtonLink>
          <ButtonLink href={siteFacts.galleryUrl} variant="secondary">
            See our photo albums on Facebook
          </ButtonLink>
        </div>
      </Section>
    </article>
  );
}
