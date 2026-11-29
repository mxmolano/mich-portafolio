
import type { HTMLAttributes } from "react";
import type { Tone } from "./types";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: Tone;
}

export default function Badge({
  tone,
  className = "",
  children,
  ...props
}: BadgeProps) {
  const classes = [
    "badge",
    tone ? `tone-${tone}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span className={classes} {...props}>
      {children}
    </span>
  );
}
