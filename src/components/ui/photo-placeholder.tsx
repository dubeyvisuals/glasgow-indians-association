import { Rangoli } from "@/components/motifs/rangoli";

const tones = {
  navy: "bg-navy text-white",
  saltire: "bg-saltire text-white",
  green: "bg-green text-white",
  saffron: "bg-saffron text-navy",
  marigold: "bg-marigold text-navy",
};

export type PhotoTone = keyof typeof tones;

/** Stands in for a GIA photo that has not been supplied yet. */
export function PhotoPlaceholder({
  label,
  className = "aspect-4/3",
  tone = "navy",
}: {
  label: string;
  className?: string;
  tone?: PhotoTone;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden p-6 text-center ${tones[tone]} ${className}`}
    >
      <Rangoli className="absolute size-[22rem] opacity-25" />
      <p className={`relative rounded-xl px-4 py-2 font-semibold ${tones[tone]}`}>
        Photo needed: {label}
      </p>
    </div>
  );
}
