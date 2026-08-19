import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type Tone = "paper" | "mist" | "ink";

export function Section({
  tone = "paper",
  className,
  ...props
}: HTMLAttributes<HTMLElement> & { tone?: Tone }) {
  return (
    <section
      className={cn(
        "relative py-20 md:py-28",
        tone === "paper" && "bg-paper text-ink",
        tone === "mist" && "bg-mist text-ink",
        tone === "ink" && "bg-ink text-paper",
        className,
      )}
      {...props}
    />
  );
}
