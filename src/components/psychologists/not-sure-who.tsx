import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";

const steps = [
  {
    n: "01",
    title: "Tell us briefly what is going on",
    body: "A short enquiry is all it takes.",
  },
  {
    n: "02",
    title: "We suggest the right psychologist",
    body: "Based on your concern, your age and your preferences.",
  },
  {
    n: "03",
    title: "You book with confidence",
    body: "In person in Berwick or by telehealth across Victoria.",
  },
];

export function NotSureWho() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-4">
            <h2 className="display-lg text-ink text-balance">
              Not sure who to{" "}
              <span className="serif-italic text-sky-deep">choose?</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-3 max-w-md">
              A short enquiry is the fastest way to be matched with the
              psychologist best suited to what you are working through.
            </p>
            <div className="mt-8">
              <Button href="/contact/" size="lg" showArrow>
                Enquire about availability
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
