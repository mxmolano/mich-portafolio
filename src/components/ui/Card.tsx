import type { HTMLAttributes } from "react";
import type { Tone } from "./types";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  tone?: Tone;
}

export default function Card({
  tone,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={[
        "card",
        tone ? `tone-${tone}` : "",
        className,
      ].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </div>
  );
}