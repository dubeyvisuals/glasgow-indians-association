import type { ReactNode } from "react";
import { Scallops } from "@/components/motifs/scallops";

const tones = {
  ivory: "bg-ivory",
  white: "bg-white",
  navy: "on-dark bg-navy text-white",
  green: "on-dark bg-green text-white",
};

const edges = {
  ivory: "text-ivory",
  white: "text-white",
  navy: "text-navy",
  green: "text-green",
};

type Tone = keyof typeof tones;

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-7xl px-5 md:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Section({
  children,
  tone = "ivory",
  edge,
  backdrop,
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  /** Scalloped top edge in the colour of the section above. */
  edge?: Tone;
  /** Decorative artwork behind the content. */
  backdrop?: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} className={`relative overflow-hidden py-14 md:py-20 ${tones[tone]}`}>
      {backdrop}
      {edge && <Scallops className={edges[edge]} />}
      <Container className="relative">{children}</Container>
    </section>
  );
}

export function SectionHeading({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <div className="mb-8 max-w-3xl md:mb-10">
      <h2 className="text-4xl md:text-5xl">{title}</h2>
      {intro && <p className="mt-3 max-w-2xl text-lg">{intro}</p>}
    </div>
  );
}
