import Link from "next/link";

export const QUOTE_LABEL = "Request a Quote";

type CtaLinkProps = {
  href: string
  children?: React.ReactNode
  className?: string
  variant?: "solid" | "on-dark"
};

export function CtaLink({
  href,
  children = QUOTE_LABEL,
  className = "",
  variant = "solid",
}: CtaLinkProps) {
  const tone =
    variant === "on-dark"
      ? "bg-cta text-cta-ink hover:bg-cta-hover"
      : "bg-cta text-cta-ink hover:bg-cta-hover";
  return (
    <Link
      href={href}
      className={`inline-block rounded-full px-5 py-2.5 text-sm font-semibold shadow-sm ${tone} ${className}`}
    >
      {children}
    </Link>
  );
}
