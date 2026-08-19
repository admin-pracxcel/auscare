import { Container } from "@/components/primitives/container";
import { cn } from "@/lib/utils";
import {
  BadgeCheck,
  HeartHandshake,
  Accessibility,
  MonitorSmartphone,
  CalendarCheck,
  type LucideIcon,
} from "lucide-react";

type Item = { label: string; sub: string; Icon: LucideIcon };

const items: Item[] = [
  {
    label: "AHPRA registered",
    sub: "Every clinician",
    Icon: BadgeCheck,
  },
  {
    label: "Medicare rebates",
    sub: "With a care plan",
    Icon: HeartHandshake,
  },
  {
    label: "NDIS welcome",
    sub: "Participants supported",
    Icon: Accessibility,
  },
  {
    label: "Telehealth",
    sub: "Across Victoria",
    Icon: MonitorSmartphone,
  },
  {
    label: "Appointments now",
    sub: "No long wait",
    Icon: CalendarCheck,
  },
];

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
      <Container size="wide" className="px-0 md:px-0">
        <ul
          className={cn(
            // Mobile: horizontal scroll snap. Desktop: 5-col grid with hairline dividers.
            "flex snap-x snap-mandatory overflow-x-auto scrollbar-hide",
            "md:grid md:grid-cols-5 md:overflow-visible md:divide-x md:divide-rule/70",
          )}
        >
          {items.map(({ label, sub, Icon }) => (
            <li
              key={label}
              className={cn(
                "group snap-center shrink-0 basis-[70%] first:pl-6 last:pr-6",
                "md:shrink md:basis-auto md:first:pl-0 md:last:pr-0",
                "flex items-center gap-3 px-6 py-4 md:justify-center md:py-5",
              )}
            >
              <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sky-soft/70 text-sky-deep transition-colors duration-300 group-hover:bg-dawn-soft group-hover:text-dawn">
                <Icon className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block text-[0.85rem] font-medium text-ink">
                  {label}
                </span>
                <span className="block text-[0.72rem] text-ink-3">{sub}</span>
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
