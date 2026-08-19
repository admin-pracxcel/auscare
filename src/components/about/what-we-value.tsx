import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

const points = [
  {
    n: "01",
    heading: "Relationship",
    emphasis: "first",
    trailing: ".",
    body: "Feeling genuinely understood is what makes the harder work possible, so the relationship with your psychologist comes before everything else.",
  },
  {
    n: "02",
    heading: "Access made",
    emphasis: "simple",
    trailing: ".",
    body: "We keep our booking, our fees and our rebate information clear and upfront, because seeking help should not come with hurdles.",
  },
  {
    n: "03",
    heading: "Continuity of",
    emphasis: "care",
    trailing: ".",
    body: "We have deliberately built a practice good clinicians want to stay at, so you can keep seeing the same person over time.",
  },
];

export function WhatWeValue() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-20 lg:items-start">
          {/* Left — sticky heading */}
          <div className="reveal lg:col-span-5 lg:sticky lg:top-32">
            <h2 className="display-lg text-ink text-balance">
              What we{" "}
              <span className="serif-italic text-sky-deep">value.</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-3 max-w-md">
              Three principles that shape every session, from your first
              enquiry to the work over months and years.
            </p>
            <div className="mt-8">
              <Button href={site.bookingUrl} size="lg" showArrow>
                Book an appointment
              </Button>
            </div>
          </div>

          {/* Right — stacked values */}
          <ol className="reveal lg:col-span-7">
            {points.map(({ n, heading, emphasis, trailing, body }) => (
              <li
                key={n}
                className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 border-t border-rule/70 py-10 md:gap-x-8 md:py-12 last:border-b"
              >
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
