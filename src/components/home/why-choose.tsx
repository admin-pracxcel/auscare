import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

const points = [
  {
    n: "01",
    heading: "Experienced,",
    emphasis: "registered",
    trailing: " psychologists",
    body: "Every clinician at AusCare is registered with the Psychology Board of Australia through AHPRA, and we tell you each psychologist's areas of focus upfront so you can choose with confidence.",
  },
  {
    n: "02",
    heading: "Care that",
    emphasis: "continues",
    trailing: ".",
    body: "We have built a practice that experienced psychologists want to stay at, which means you are more likely to keep seeing the same person over time rather than starting again with someone new.",
  },
  {
    n: "03",
    heading: "Access made",
    emphasis: "easy",
    trailing: ".",
    body: "Clear fees, several ways to fund your sessions, and appointments in person or by telehealth to fit around your life.",
  },
];

export function WhyChoose() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20 lg:items-start">
          {/* Left — sticky heading */}
          <div className="reveal lg:col-span-5 lg:sticky lg:top-32">
            <h2 className="display-lg text-ink text-balance">
              Why people choose{" "}
              <span className="serif-italic text-sky-deep">
                AusCare Psychology.
              </span>
            </h2>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-3 max-w-md">
              Three things that shape how we work, and what you can expect
              when you sit down with us.
            </p>
            <div className="mt-8">
              <Button href={site.bookingUrl} size="lg" showArrow>
                Book an appointment
              </Button>
            </div>
          </div>

          {/* Right — stacked reasons, editorial */}
          <ol className="reveal lg:col-span-7">
            {points.map(({ n, heading, emphasis, trailing, body }, i) => (
              <li
                key={n}
                className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 border-t border-rule/70 py-10 md:gap-x-8 md:py-12 last:border-b"
              >
                {/* Number */}
                <div className="row-span-2 pt-1 md:pt-2">
                  <span className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dawn tabular-nums">
                    {n}
                  </span>
                </div>

                <h3 className="display-lg text-ink !text-[2rem] md:!text-[2.4rem] leading-[1.05]">
                  {heading}{" "}
                  <span className="serif-italic text-sky-deep">
                    {emphasis}
                  </span>
                  {trailing}
                </h3>

                <p className="col-start-2 text-[1rem] leading-relaxed text-ink-2 max-w-xl">
                  {body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
