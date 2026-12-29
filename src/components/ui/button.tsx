import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  primary: "bg-saffron text-navy hover:bg-marigold",
  secondary: "bg-saltire text-white hover:bg-navy",
  outline: "border-2 border-navy text-navy hover:bg-navy hover:text-white",
  onDark: "border-2 border-white text-white hover:bg-white hover:text-navy",
};

type Variant = keyof typeof variants;

function buttonClass(variant: Variant, className = "") {
  return `inline-flex min-h-12 text-shadow-none items-center justify-center gap-2 rounded-full px-6 py-2.5 text-center font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${variants[variant]} ${className}`;
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & { variant?: Variant }) {
  return (
    <button type={type} className={buttonClass(variant, className)} {...props} />
  );
}

export function ButtonLink({
  variant = "primary",
  className,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}
