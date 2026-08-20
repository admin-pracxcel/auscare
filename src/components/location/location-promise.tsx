import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Phone, CalendarCheck, HeartHandshake, type LucideIcon } from "lucide-react";

type Pillar = {
  title: string;
  body: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink";
};

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
};

export function LocationPromise({
  heading,
  emphasis,
  body,
  pillars,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  body: string;
  pillars?: Pillar[];
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  const defaults: Pillar[] = [
    {
      title: "We answer the phone ourselves",
      body: "No call centre. When you reach out, you speak to our team.",
      Icon: Phone,
      accent: "sky",
    },
    {
      title: "Genuine availability, no six-week wait",
      body: "As a new clinic, we can usually offer you a time soon.",
      Icon: CalendarCheck,
      accent: "dawn",
    },
    {
      title: "The same psychologist over time",
      body: "Continuity of care in a calm, private setting close to home.",
      Icon: HeartHandshake,
      accent: "ink",
    },
  ];
  const items = pillars ?? defaults;

  return (
    <Section
      tone={tone}
      className={`py-24 md:py-32 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              {heading}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h2>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2 max-w-md">
              {body}
            </p>
          </div>

          <ul className="reveal lg:col-span-7 grid gap-4">
            {items.map(({ title, body: pBody, Icon, accent }) => (
              <li
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-rule/70 bg-paper p-5 md:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-24px_rgba(10,29,58,0.30)]"
              >
                <span
                  className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[1rem] font-medium text-ink">
                    {title}
                  </span>
                  <span className="mt-1 block text-[0.94rem] leading-relaxed text-ink-2">
                    {pBody}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
