import type { ReactNode } from "react";
import { Floaters } from "@/components/motifs/floaters";
import { Rangoli } from "@/components/motifs/rangoli";
import { PointerParallax } from "./pointer-parallax";
import { Container } from "./section";

export function PageHeader({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <PointerParallax className="on-dark relative overflow-hidden bg-navy text-white">
      <div className="ambient animate-turn absolute -top-32 -right-40 size-96 opacity-30 md:-top-40 md:-right-16 md:size-[36rem] lg:opacity-100">
        <Rangoli className="size-full text-saffron" />
      </div>
      <Floaters
        items={[
          { name: "kite", at: "hidden md:block top-10 right-[40%] size-16", depth: 24 },
          { name: "lantern", at: "bottom-6 right-6 size-14 md:right-[30%] md:size-16", depth: 16, delay: 3 },
          { name: "diya", at: "hidden md:block bottom-10 right-[8%] size-20", depth: 30, delay: 5 },
        ]}
      />
      <Container className="relative py-16 md:py-24">
        <h1 className="max-w-3xl text-5xl md:text-7xl">{title}</h1>
        {children && <p className="mt-5 max-w-xl text-lg md:text-xl">{children}</p>}
      </Container>
    </PointerParallax>
  );
}
