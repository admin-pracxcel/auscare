import { cn } from "@/lib/utils";

export function Horizon({
  tone = "ink",
  className,
  width,
}: {
  tone?: "ink" | "dawn" | "paper";
  width?: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "block h-px",
        tone === "ink" && "bg-ink/25",
        tone === "dawn" && "bg-dawn",
        tone === "paper" && "bg-paper/30",
        !width && "w-24",
        className,
      )}
      style={width ? { width } : undefined}
    />
  );
}
