import { isPending } from "@/content/site-facts";

/** Shows a fact, or a clearly marked label while it is unconfirmed. */
export function Fact({ value }: { value: string }) {
  if (!isPending(value)) return <>{value}</>;
  return (
    <mark className="rounded bg-marigold px-1.5 py-0.5 text-sm font-semibold text-navy">
      {value}
    </mark>
  );
}
