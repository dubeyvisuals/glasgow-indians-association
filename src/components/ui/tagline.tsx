import { siteFacts } from "@/content/site-facts";

/** GIA's tagline, marked as Hindi so screen readers pronounce it properly. */
export function Tagline({
  script = "latin",
  className,
}: {
  script?: "latin" | "devanagari";
  className?: string;
}) {
  // On narrow screens the line breaks after the comma, never inside a phrase.
  const [first, second] = siteFacts.tagline[script].split(", ");
  return (
    <span lang={script === "latin" ? "hi-Latn" : "hi"} className={className}>
      <span className="inline-block">{first},</span>{" "}
      <span className="inline-block">{second}</span>
    </span>
  );
}
