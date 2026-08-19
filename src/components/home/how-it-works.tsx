import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

const steps = [
  {
    n: "01",
    title: "Reach out",
    body: "Book online in a couple of minutes, or send a short enquiry and we will call you back.",
  },
  {
    n: "02",
    title: "Get matched",
    body: "We pair you with the psychologist whose experience best suits what you are working through.",
  },
  {
    n: "03",
    title: "Begin at your pace",
    body: "Meet us in Berwick or by telehealth, and start with a plan that feels manageable.",
  },
];

export function HowItWorks() {
  return (
    <Section tone="paper" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-4">
            <h2 className="display-lg text-ink">
              Getting started is{" "}
              <span className="serif-italic text-sky-deep">simple.</span>
            </h2>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2">
              You do not need a referral to book privately. A Mental Health
              Care Plan from your GP is only needed if you would like to
              claim a Medicare rebate.
            </p>
          </div>

          <ol className="reveal lg:col-span-8">
            {steps.map((s, i) => (
              <li key={s.n} className="relative pl-10 pb-12 last:pb-0 md:pl-14">
                {/* Connecting line to next step, only between steps */}
                {i < steps.length - 1 && (
                  <span
                    aria-hidden
                    className="absolute left-[7px] top-6 bottom-0 w-px bg-rule/80 md:left-[9px] md:top-8"
                  />
                )}
                {/* Node */}
                <span
                  aria-hidden
                  className="absolute left-0 top-2 flex h-[15px] w-[15px] items-center justify-center rounded-full bg-paper ring-1 ring-ink/25 md:h-[19px] md:w-[19px]"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-dawn" />
                </span>
                <div className="flex items-baseline gap-4">
                  <span className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-ink-3">
                    Step {s.n}
                  </span>
                </div>
                <h3 className="mt-2 text-[1.4rem] md:text-[1.6rem] leading-tight text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 max-w-lg text-[1rem] leading-relaxed text-ink-2">
                  {s.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </Section>
  );
}
