import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

const points = [
  {
    n: "I.",
    title: "Experienced, registered psychologists",
    body: "Every clinician at AusCare is registered with the Psychology Board of Australia through AHPRA, and we tell you each psychologist's areas of focus upfront so you can choose with confidence.",
  },
  {
    n: "II.",
    title: "Care that continues",
    body: "We have built a practice that experienced psychologists want to stay at, which means you are more likely to keep seeing the same person over time rather than starting again with someone new.",
  },
  {
    n: "III.",
    title: "Access made easy",
    body: "Clear fees, several ways to fund your sessions, and appointments in person or by telehealth to fit around your life.",
  },
];

export function WhyChoose() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal">
          <h2 className="display-lg text-ink text-balance">
            Why people choose{" "}
            <span className="serif-italic text-sky-deep">AusCare Psychology.</span>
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
