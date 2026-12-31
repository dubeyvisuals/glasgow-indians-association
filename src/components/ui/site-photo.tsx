import Image from "next/image";
import type { Photo } from "@/content/photos";
import { Clip } from "./clip";
import { PhotoPlaceholder, type PhotoTone } from "./photo-placeholder";

/** A fixed-page photo, or a labelled placeholder until one is supplied. */
export function SitePhoto({
  photo,
  label,
  className = "aspect-4/3",
  sizes = "(min-width: 768px) 50vw, 100vw",
  preload = false,
  tone,
  clip,
  position,
  zoom = false,
}: {
  photo: Photo;
  label: string;
  className?: string;
  sizes?: string;
  preload?: boolean;
  /** Placeholder colour. */
  tone?: PhotoTone;
  /** A short silent video to play over the photo. */
  clip?: string;
  /** Which part to keep in view, for example "50% 0%". */
  position?: string;
  /** Keeps the photo slowly zooming in and out. */
  zoom?: boolean;
}) {
  if (!photo) {
    return <PhotoPlaceholder label={label} className={className} tone={tone} />;
  }
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={sizes}
        preload={preload}
        className={`object-cover ${zoom ? "ambient animate-zoom" : ""}`}
        // Zooming from the same point keeps the important part in view.
        style={{ objectPosition: position, transformOrigin: position }}
      />
      {clip && <Clip src={clip} />}
    </div>
  );
}
