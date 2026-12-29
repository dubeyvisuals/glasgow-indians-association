import type { Metadata } from "next";
import { Garland } from "@/components/motifs/garland";
import { Rangoli } from "@/components/motifs/rangoli";
import { Ribbon } from "@/components/motifs/ribbon";
import { Badge, DateBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Fact } from "@/components/ui/fact";
import { Logo } from "@/components/ui/logo";
import { PhotoPlaceholder } from "@/components/ui/photo-placeholder";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { siteFacts } from "@/content/site-facts";

export const metadata: Metadata = {
  title: "Design system",
  robots: { index: false, follow: false },
};

const colours = [
  { name: "Navy", hex: "#0B1F4B", swatch: "bg-navy", use: "Header, footer, headings" },
  { name: "Saltire Blue", hex: "#005EB8", swatch: "bg-saltire", use: "Links, secondary buttons" },
  { name: "Saffron", hex: "#F28C28", swatch: "bg-saffron", use: "Primary buttons, highlights" },
  { name: "India Green", hex: "#13751A", swatch: "bg-green", use: "Success, community sections" },
  { name: "Marigold", hex: "#F2B705", swatch: "bg-marigold", use: "Festival accents, date badges" },
  { name: "Ivory", hex: "#FFF9F0", swatch: "bg-ivory", use: "Page background" },
  { name: "Ink", hex: "#1C2230", swatch: "bg-ink", use: "Body text" },
];

export default function DesignSystemPage() {
  return (
    <main>
      <Ribbon />
      <header className="on-dark relative overflow-hidden bg-navy text-white">
        <Rangoli className="absolute -top-24 -right-24 size-96 text-saffron opacity-30" />
        <Container className="relative py-14 md:py-20">
          <Logo preload className="w-60 md:w-72" />
          <h1 className="mt-8 text-4xl md:text-6xl">Design system</h1>
          <p className="mt-4 max-w-xl text-lg">
            The colours, type and components used across the {siteFacts.name}{" "}
            website. For review only and hidden from search engines.
          </p>
        </Container>
      </header>

      <Section>
        <SectionHeading title="Colour" />
        <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {colours.map((colour) => (
            <li key={colour.name}>
              <Card className="h-full">
                <div className={`h-20 border-b border-navy/10 ${colour.swatch}`} />
                <div className="p-4">
                  <p className="font-semibold">{colour.name}</p>
                  <p className="text-sm">{colour.hex}</p>
                  <p className="mt-1 text-sm">{colour.use}</p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <SectionHeading title="Typography" />
        <p className="font-display text-4xl font-semibold text-navy md:text-6xl">
          Celebrating India, at home in Glasgow
        </p>
        <p className="mt-6 max-w-2xl text-lg">
          Headings use Fraunces. Body text uses Inter at a comfortable size for
          reading on a phone. This is how a{" "}
          <a
            href="#components"
            className="font-semibold text-saltire underline underline-offset-4"
          >
            text link
          </a>{" "}
          looks.
        </p>
        <p lang="hi" className="mt-6 text-3xl font-semibold text-navy">
          नमस्ते ग्लासगो
        </p>
      </Section>

      <Section id="components">
        <SectionHeading title="Buttons" intro="At least 48 px tall for easy tapping." />
        <div className="flex flex-wrap gap-4">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      <Section tone="green">
        <SectionHeading
          title="Community sections"
          intro="Green is reserved for community and volunteering."
        />
        <div className="flex flex-wrap gap-4">
          <Button>Primary</Button>
          <Button variant="onDark">On dark</Button>
        </div>
      </Section>

      <Section>
        <SectionHeading
          title="Cards and badges"
          intro="Example content only. This is not a real event."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <Card interactive className="reveal">
            <PhotoPlaceholder label="festival stage" />
            <div className="flex gap-4 p-5">
              <div className="shrink-0">
                <DateBadge date="2027-01-01T18:00:00Z" />
              </div>
              <div>
                <h3 className="text-xl">Example event title</h3>
                <p className="mt-1">Example venue, Glasgow</p>
              </div>
            </div>
          </Card>
          <Card className="reveal p-6">
            <h3 className="text-xl">Status labels</h3>
            <div className="mt-4 flex flex-wrap gap-2">
              <Badge tone="festival">Festival</Badge>
              <Badge tone="success">Open</Badge>
              <Badge tone="info">Postponed</Badge>
              <Badge tone="strong">Cancelled</Badge>
              <Badge>Sold out</Badge>
            </div>
          </Card>
          <Card className="reveal p-6">
            <h3 className="text-xl">Unconfirmed facts</h3>
            <p className="mt-4">
              <Fact value={siteFacts.contact.email} />
            </p>
            <p className="mt-3">
              Anything missing from the content file is marked like this.
            </p>
          </Card>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading title="Motifs" intro="Original artwork, drawn in code." />
        <Garland />
        <div className="mt-8 flex flex-wrap gap-8">
          <Rangoli className="size-44 text-saffron" />
          <Rangoli className="size-44 text-saltire" />
          <Rangoli className="size-44 text-green" />
        </div>
        <Ribbon className="mt-10" />
      </Section>
    </main>
  );
}
