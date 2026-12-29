import Image from "next/image";
import { siteFacts } from "@/content/site-facts";

/**
 * The supplied logo, unaltered. It contains dark blue and black artwork on a
 * transparent background, so it always sits on a white plate.
 */
export function Logo({
  className = "w-56",
  alt = siteFacts.name,
  sizes = "(min-width: 768px) 320px, 288px",
  preload = false,
}: {
  className?: string;
  /** Pass an empty string when the name is written next to the logo. */
  alt?: string;
  sizes?: string;
  preload?: boolean;
}) {
  return (
    <span className={`inline-block rounded-xl bg-white p-1 ${className}`}>
      <Image
        src="/assets/gia-logo.png"
        alt={alt}
        width={899}
        height={466}
        sizes={sizes}
        preload={preload}
        className="h-auto w-full"
      />
    </span>
  );
}
