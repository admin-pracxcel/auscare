import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Sparkles, HeartHandshake, BadgeCheck } from "lucide-react";

const values = [
  {
    title: "Clarity, explained",
    body: "An assessment is only as useful as the understanding it leaves you with, so we explain everything in plain language, both along the way and in a clear written report at the end.",
    Icon: Sparkles,
    accent: "sky" as const,
  },
  {
    title: "Patient and respectful",
    body: "We know the process can feel daunting, and we take the time to make it as comfortable as possible.",
    Icon: HeartHandshake,
    accent: "dawn" as const,
  },
  {
    title: "No surprises",
    body: "We tell you exactly what is involved, how long it takes and what it costs before you commit.",
    Icon: BadgeCheck,
    accent: "ink" as const,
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

export function WhyFamiliesChoose() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Why families choose us for{" "}
            <span className="serif-italic text-sky-deep">assessments.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
          {values.map(({ title, body, Icon, accent }) => (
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
