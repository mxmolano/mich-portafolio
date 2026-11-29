
import type { HTMLAttributes } from "react";

interface DividerProps extends HTMLAttributes<HTMLHRElement> {}

export default function Divider({
  className = "",
  ...props
}: DividerProps) {
  return (
    <hr
      className={["divider", className].filter(Boolean).join(" ")}
      {...props}
    />
  );
}
