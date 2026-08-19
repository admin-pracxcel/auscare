import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import {
  Target,
  Sparkles,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";

type Item = {
  title: string;
  body: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink";
};

const items: Item[] = [
  {
    title: "Understanding your goals",
    body: "We take the time to understand your plan and to work at a pace that suits you.",
    Icon: Target,
    accent: "sky",
  },
  {
    title: "Evidence-based, tailored support",
    body: "We use approaches matched to your needs.",
    Icon: Sparkles,
    accent: "dawn",
  },
  {
    title: "Your choice of format",
    body: "Support can be provided in person at our Berwick clinic or by telehealth across Victoria, whichever works best for you.",
    Icon: MonitorSmartphone,
    accent: "ink",
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
};

const cardHover = {
  sky: "hover:border-sky/50",
  dawn: "hover:border-dawn/60",
  ink: "hover:border-ink/50",
};

export function HowWeSupport() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[900px] opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.10), rgba(83,153,254,0.08) 55%, transparent 75%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            How we support{" "}
            <span className="serif-italic text-sky-deep">
              NDIS participants.
            </span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
          {items.map(({ title, body, Icon, accent }) => (
            <div
              key={title}
              className={`group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper p-8 md:p-9 min-h-[260px] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] ${cardHover[accent]}`}
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </div>
              <h3 className="mt-8 text-[1.3rem] md:text-[1.45rem] font-medium tracking-tight leading-tight text-ink">
                {title}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
                {body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
