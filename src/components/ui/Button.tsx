
import type { ButtonHTMLAttributes } from "react";
import type { Tone } from "./types";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: Tone;
}

export default function Button({
  tone,
  className = "",
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = [
    "button",
    tone ? `tone-${tone}` : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      {children}
    </button>
  );
}
