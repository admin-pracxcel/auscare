import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";

const steps = [
  {
    n: "01",
    title: "A short conversation",
    body: "So we understand your plan and your goals.",
  },
  {
    n: "02",
    title: "We confirm we can invoice your plan",
    body: "We work with self-managed and plan-managed participants. We are not currently set up for agency-managed (NDIA-managed) plans.",
  },
  {
    n: "03",
    title: "We book you in",
    body: "And get underway.",
  },
];

export function NdisGettingStarted() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-4">
            <h2 className="display-lg text-ink text-balance">
              Getting{" "}
              <span className="serif-italic text-sky-deep">started.</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-3 max-w-md">
              Three simple steps from your first enquiry to your first
              session.
            </p>
            <div className="mt-8">
              <Button href="/contact/" size="lg" showArrow>
                Enquire as an NDIS participant
              </Button>
            </div>
          </div>

          <ol className="reveal lg:col-span-8 divide-y divide-rule/70">
            {steps.map((s) => (
              <li
                key={s.n}
                className="group flex items-start gap-5 py-8 first:pt-0 md:py-10"
              >
                <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dawn-soft text-dawn text-[0.85rem] font-medium tabular-nums transition-colors duration-300 group-hover:bg-dawn group-hover:text-paper">
                  {s.n}
                </span>
                <div>
                  <h3 className="text-[1.25rem] md:text-[1.4rem] font-medium text-ink leading-tight">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-[1rem] leading-relaxed text-ink-2 max-w-lg">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
