import { siteFacts } from "@/content/site-facts";

const links = [
  { label: "Instagram", href: siteFacts.social.instagram },
  { label: "Facebook", href: siteFacts.social.facebook },
  { label: "YouTube", href: siteFacts.social.youtube },
  { label: "X", href: siteFacts.social.x },
];

export function SocialLinks({ onDark = false }: { onDark?: boolean }) {
  const colours = onDark
    ? "border-white/60 text-white hover:bg-white hover:text-navy"
    : "border-saltire text-saltire hover:bg-saltire hover:text-white";
  return (
    <ul className="flex flex-wrap gap-3">
      {links.map(({ label, href }) => (
        <li key={label}>
          <a
            href={href}
            rel="noopener"
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border px-4 font-semibold transition-colors ${colours}`}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
