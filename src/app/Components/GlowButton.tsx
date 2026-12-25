import Link from "next/link";
import type { ReactNode } from "react";

type GlowButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
  download?: boolean;
};

const base =
  "inline-flex cursor-pointer items-center justify-center rounded-full border-2 px-8 py-3.5 text-base font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

const variants = {
  solid:
    "border-transparent bg-[var(--accent)] text-[var(--accent-text)] hover:opacity-90",
  outline:
    "border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--heading-accent)]",
};

export default function GlowButton({
  href,
  children,
  variant = "solid",
  download = false,
}: GlowButtonProps) {
  const className = `${base} ${variants[variant]}`;

  if (download) {
    return (
      <a href={href} download className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
