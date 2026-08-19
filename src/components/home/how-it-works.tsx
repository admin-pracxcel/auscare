import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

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
        {/* Header */}
        <div className="reveal max-w-3xl">
          <h2 className="display-lg text-ink">
            Getting started is{" "}
            <span className="serif-italic text-sky-deep">simple.</span>
          </h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-2">
            You do not need a referral to book privately. A Mental Health
            Care Plan from your GP is only needed if you would like to claim
            a Medicare rebate.
          </p>
        </div>

        {/* Two-column: image + steps */}
        <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-14 md:items-stretch">
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-2xl border border-rule/60 md:aspect-auto md:min-h-[560px]">
            <Image
              src="/images/getting-started.jpg"
              alt=""
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </div>

          <div className="reveal flex flex-col justify-center">
            <ol className="divide-y divide-rule/70">
              {steps.map((s) => (
                <li
                  key={s.n}
                  className="group flex items-start gap-5 py-7 first:pt-0 md:py-8"
                >
                  <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dawn-soft text-dawn text-[0.85rem] font-medium tabular-nums transition-colors duration-300 group-hover:bg-dawn group-hover:text-paper">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-[1.25rem] md:text-[1.35rem] font-medium text-ink leading-tight">
                      {s.title}
                    </h3>
                    <p className="mt-2 text-[0.98rem] leading-relaxed text-ink-2 max-w-md">
                      {s.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8">
              <Button href={site.bookingUrl} size="lg" showArrow>
                Book an appointment
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
