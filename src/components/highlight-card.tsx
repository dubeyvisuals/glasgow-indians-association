import Link from "next/link";
import { Rangoli } from "@/components/motifs/rangoli";
import { Fact } from "@/components/ui/fact";
import { StoryCover } from "@/components/story-cover";
import type { Highlight } from "@/content/highlights";

/** Wide story card. The whole card links to the story. */
export function HighlightCard({ story }: { story: Highlight }) {
  return (
    <article className="group hover-lift on-dark relative grid h-full grid-rows-[auto_1fr] overflow-hidden rounded-[2rem] bg-navy text-white shadow-lift lg:grid-cols-[1.4fr_1fr] lg:grid-rows-1">
      <StoryCover
        story={story}
        zoom
        sizes="(min-width: 1024px) 60vw, 100vw"
        className="aspect-16/10 lg:aspect-auto lg:min-h-[28rem]"
      />
      <div className="relative flex flex-col justify-center overflow-hidden p-6 md:p-10">
        <Rangoli className="absolute -right-28 -bottom-28 size-80 text-saffron opacity-30" />
        <p className="relative font-semibold text-marigold">
          <Fact value={story.date} />
        </p>
        <h3 className="relative mt-3 text-3xl md:text-4xl">
          <Link
            href={`/highlights/${story.slug}`}
            className="after:absolute after:-inset-[100rem] after:z-1"
          >
            {story.title}
          </Link>
        </h3>
        <p className="relative mt-4 text-lg">{story.summary}</p>
        <p
          aria-hidden
          className="relative mt-6 font-semibold text-marigold underline underline-offset-4"
        >
          Read the story
        </p>
      </div>
    </article>
  );
}
