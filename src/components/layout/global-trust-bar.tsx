import { globalTrust } from "@/lib/site";
import { Container } from "@/components/primitives/container";
import { cn } from "@/lib/utils";

export function GlobalTrustBar({
  tone = "paper",
}: {
  tone?: "paper" | "mist";
}) {
  return (
    <div
      className={cn(
        "border-y border-rule/60",
        tone === "paper" ? "bg-paper" : "bg-mist",
      )}
    >
      <Container
        size="wide"
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 py-3.5"
      >
        {globalTrust.map((label, i) => (
          <span key={label} className="flex items-center gap-3">
            <span className="text-[0.78rem] font-medium tracking-tight text-ink-2">
              {label}
            </span>
            {i < globalTrust.length - 1 && (
              <span
                aria-hidden
                className="inline-block h-1 w-1 rounded-full bg-dawn/70"
              />
            )}
          </span>
        ))}
      </Container>
    </div>
  );
}
