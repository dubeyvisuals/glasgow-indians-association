import Image from "next/image";
import { Rangoli } from "@/components/motifs/rangoli";
import { Fact } from "@/components/ui/fact";
import type { Champion } from "@/content/champions";
import { isPending, pending } from "@/content/site-facts";

const panels = [
  "bg-saltire text-white",
  "bg-green text-white",
  "bg-saffron text-navy",
  "bg-marigold text-navy",
];

/** Logo at one end, description and social links at the other. */
export function ChampionCard({ champion, index }: { champion: Champion; index: number }) {
  const { name, logo, description, links } = champion;
  return (
    <article className="hover-lift grid h-full overflow-hidden rounded-[2rem] bg-white shadow-lift sm:grid-cols-[13rem_1fr]">
      <div
        className={`relative flex min-h-52 items-center justify-center overflow-hidden p-6 ${panels[index % panels.length]}`}
      >
        <Rangoli className="ambient animate-turn absolute size-64 opacity-25" />
        {/* Logos keep their own colours, so they always sit on white. */}
        <div className="relative flex size-40 items-center justify-center rounded-3xl bg-white p-4 text-center text-sm font-semibold text-navy">
          {logo ? (
            <span className="relative block size-full">
              <Image
                src={logo}
                alt={`${name} logo`}
                fill
                sizes="160px"
                className="object-contain"
              />
            </span>
          ) : (
            "Logo to come"
          )}
        </div>
      </div>
      <div className="flex flex-col justify-center p-6 md:p-8">
        <h3 className="text-2xl md:text-3xl">
          <Fact value={name} />
        </h3>
        <p className="mt-3 text-lg">
          <Fact value={description} />
        </p>
        {links.length > 0 ? (
          <ul className="mt-5 flex flex-wrap gap-3">
            {links.map(({ platform, href }) => (
              <li key={platform}>
                <a
                  href={href}
                  rel="noopener"
                  aria-label={`${name} on ${platform}`}
                  className="inline-flex min-h-11 items-center justify-center rounded-full border border-saltire px-4 font-semibold text-saltire transition-colors hover:bg-saltire hover:text-white"
                >
                  {platform}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          isPending(name) && (
            <p className="mt-5">
              <Fact value={pending("social media links")} />
            </p>
          )
        )}
      </div>
    </article>
  );
}
