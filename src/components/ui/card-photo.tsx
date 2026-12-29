import Image from "next/image";
import type { Photo } from "@/content/photos";
import { cardFade, cardTones, type CardTone } from "@/lib/card-fade";

/**
 * A faded photo behind a coloured card. Place it first inside a relative,
 * overflow-hidden card whose text sits at the bottom. Decorative, so screen
 * readers skip it.
 */
export function CardPhoto({
  photo,
  tone,
  position = "50% 30%",
  textHeight = 48,
  sizes = "(min-width: 768px) 50vw, 100vw",
}: {
  photo: Photo;
  tone: CardTone;
  /** Which part of the photo to keep in view, for example "70% 20%". */
  position?: string;
  /** How far up the card the text reaches, in percent. The fade is strongest there. */
  textHeight?: number;
  sizes?: string;
}) {
  if (!photo) return null;
  const dark = cardTones[tone] === "dark";
  const cover = (amount: number) =>
    `color-mix(in srgb, var(--color-${tone}) ${amount * 100}%, transparent)`;
  // Only the part behind the text is dimmed or lightened; the top stays vivid.
  const shade = dark
    ? `rgb(0 0 0 / ${1 - cardFade.darkPhoto})`
    : `rgb(255 255 255 / ${1 - cardFade.lightPhoto})`;
  const clear = dark ? "rgb(0 0 0 / 0)" : "rgb(255 255 255 / 0)";
  const fade = (from: string, to: string) =>
    `linear-gradient(to top, ${from} ${textHeight}%, ${to} ${textHeight + 30}%)`;

  return (
    // globals.css uses data-card-photo to put a shadow behind the card's text.
    <div aria-hidden data-card-photo={dark ? "dark" : "light"} className="absolute inset-0">
      <Image
        src={photo.src}
        alt=""
        fill
        sizes={sizes}
        className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
        style={{ objectPosition: position }}
      />
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `${fade(cover(cardFade.text), cover(cardFade.top))}, ${fade(shade, clear)}`,
        }}
      />
    </div>
  );
}
