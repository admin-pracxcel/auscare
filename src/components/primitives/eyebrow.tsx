import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

export function Eyebrow({
  tone = "ink",
  className,
  children,
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: "ink" | "dawn" | "paper" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.16em]",
        tone === "ink" && "text-ink-2",
        tone === "dawn" && "text-dawn",
        tone === "paper" && "text-paper/70",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block h-px w-6",
          tone === "dawn" ? "bg-dawn" : "bg-current opacity-40",
        )}
      />
      {children}
    </span>
  );
}
