
import type { SelectHTMLAttributes } from "react";

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {}

export default function Select({
  className = "",
  children,
  ...props
}: SelectProps) {
  return (
    <select
      className={["select", className].filter(Boolean).join(" ")}
      {...props}
    >
      {children}
    </select>
  );
}
