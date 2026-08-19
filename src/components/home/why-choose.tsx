import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";

const points = [
  {
    n: "I.",
    title: "Experienced, registered psychologists",
    body: "Every clinician is registered with the Psychology Board of Australia, and we tell you each person's areas of focus upfront.",
  },
  {
    n: "II.",
    title: "Care that continues",
    body: "We have built a practice experienced psychologists want to stay at, so you are more likely to keep seeing the same person over time.",
  },
  {
    n: "III.",
    title: "Access made easy",
    body: "Clear fees, several funding options, and appointments in person or by telehealth.",
  },
];

export function WhyChoose() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <Eyebrow>Why AusCare</Eyebrow>
          <h2 className="mt-5 display-lg text-ink">
            A modern practice built around{" "}
            <span className="serif-italic text-sky-deep">good, accessible care.</span>
          </h2>
        </div>

        <div className="reveal mt-16 grid gap-y-14 md:grid-cols-3 md:gap-x-10">
          {points.map((p, i) => (
            <div key={p.n} className="relative md:pl-8">
              {i > 0 && (
                <span
                  aria-hidden
                  className="hidden md:block absolute left-0 top-0 bottom-6 w-px bg-rule/70"
                />
              )}
              <div className="flex items-baseline gap-3">
                <span className="text-[0.75rem] font-medium uppercase tracking-[0.2em] text-dawn">
                  {p.n}
                </span>
              </div>
              <h3 className="mt-4 text-[1.35rem] leading-tight text-ink">
                {p.title}
              </h3>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-2 max-w-md">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
