
import type { HTMLAttributes } from "react";
import type { Tone } from "./types";

interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
}

export default function Panel({
  tone,
  className = "",
  children,
  ...props
}: PanelProps) {
  const classes = [
    "panel",
    tone ? `tone-${tone}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}
