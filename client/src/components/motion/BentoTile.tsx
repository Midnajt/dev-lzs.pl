import type { ReactNode } from "react";
import { HashLink } from "@/components/layout/HashLink";

type Tone = "forest" | "lime" | "green" | "sage";

type BentoTileProps = {
  tone: Tone;
  children: ReactNode;
  href?: string;
  external?: boolean;
  className?: string;
};

export function BentoTile({ tone, children, href, external, className }: BentoTileProps) {
  const classes = ["bento-tile", `bento-tile--${tone}`, className].filter(Boolean).join(" ");
  if (href && external) {
    return (
      <a className={classes} href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  if (href) {
    return (
      <HashLink className={classes} to={href}>
        {children}
      </HashLink>
    );
  }
  return <div className={classes}>{children}</div>;
}
