import Image from "next/image";
import type { Photo } from "@/content/photos";
import { Motif } from "./motif";
import { Rangoli } from "./rangoli";

const turns = Array.from({ length: 12 }, (_, i) => i * 30);

/** Turning rangoli with a round photo, or a diya until one is supplied. */
export function Medallion({ photo }: { photo: Photo }) {
  return (
    <div className="relative aspect-square w-full">
      <div className="absolute inset-[6%] rounded-full bg-marigold/25 blur-3xl" />
      <div className="ambient animate-turn absolute inset-0">
        <Rangoli className="size-full text-saffron" />
      </div>
      <div className="absolute inset-[15%] rounded-full bg-navy" />
      <div className="ambient animate-turn-back absolute inset-[13%]">
        {turns.map((a) => (
          <span key={a} className="absolute inset-0" style={{ transform: `rotate(${a}deg)` }}>
            <Motif name="flower" className="mx-auto block size-[13%]" />
          </span>
        ))}
      </div>
      <div className="absolute inset-[21%] overflow-hidden rounded-full border-4 border-marigold bg-saltire">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            preload
            sizes="(min-width: 768px) 330px, 200px"
            className="object-cover"
          />
        ) : (
          <span className="ambient animate-drift absolute inset-[16%]">
            <Motif name="diya" className="size-full" />
          </span>
        )}
      </div>
    </div>
  );
}
