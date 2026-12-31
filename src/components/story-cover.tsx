import { Motif } from "@/components/motifs/motif";
import { Rangoli } from "@/components/motifs/rangoli";
import { SitePhoto } from "@/components/ui/site-photo";
import type { Highlight } from "@/content/highlights";

/** A story's photo or clip, or a drawing of kites until it has one. */
export function StoryCover({
  story,
  className,
  sizes,
  zoom,
}: {
  story: Highlight;
  className: string;
  sizes: string;
  /** Keeps the photo slowly zooming in and out. */
  zoom?: boolean;
}) {
  if (story.cover) {
    return (
      <SitePhoto
        photo={story.cover}
        position={story.cover.position}
        clip={story.clip}
        label={story.title}
        sizes={sizes}
        zoom={zoom}
        className={className}
      />
    );
  }
  return (
    <div aria-hidden className={`relative overflow-hidden bg-marigold ${className}`}>
      <Rangoli className="absolute -bottom-24 -left-24 size-96 text-navy opacity-20" />
      <Motif name="kiteBlue" className="absolute top-[14%] left-[18%] h-[62%] -rotate-12" />
      <Motif name="kiteIndia" className="absolute top-[26%] right-[18%] h-[62%] rotate-12" />
    </div>
  );
}
