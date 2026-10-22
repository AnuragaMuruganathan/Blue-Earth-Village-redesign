import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Variant = "navy" | "light" | "outline-light" | "outline";

const styles: Record<Variant, string> = {
  navy: "bg-navy text-white hover:bg-navy-deep",
  light: "bg-white text-navy hover:bg-ice",
  "outline-light": "border border-white/60 text-white hover:bg-white hover:text-navy",
  outline: "border border-navy/30 text-navy hover:bg-navy hover:text-white",
};

type Props = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  /** Show the ↗ arrow (defaults to on for external links). */
  arrow?: boolean;
};

export function Button({ href, children, variant = "navy", className = "", arrow }: Props) {
  const external = /^(https?:|mailto:|tel:)/.test(href) || href.endsWith(".pdf");
  const cls = `caps group inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 transition-colors duration-300 ${styles[variant]} ${className}`;
  const icon = (arrow ?? external) && (
    <ArrowUpRight aria-hidden className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
  );

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        {icon}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
      {icon}
    </Link>
  );
}
