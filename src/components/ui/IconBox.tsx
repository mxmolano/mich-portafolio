
import type { HTMLAttributes } from "react";
import type { Tone } from "./types";

interface IconBoxProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
}

export default function IconBox({
  tone,
  className = "",
  children,
  ...props
}: IconBoxProps) {
  const classes = [
    "icon-box",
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
