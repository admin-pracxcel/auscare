import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "See your GP",
    body: "Book a longer appointment and ask about a Mental Health Care Plan and a referral.",
  },
  {
    n: "02",
    title: "Bring both to your first session",
    body: "Upload them when you book, or bring them along.",
  },
  {
    n: "03",
    title: "Claim your rebate",
    body: "You pay the fee and Medicare refunds the rebate portion.",
  },
];

export function HowToClaim() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        {/* Header */}
        <div className="reveal max-w-3xl">
          <h2 className="display-lg text-ink text-balance">
            How to claim a{" "}
            <span className="serif-italic text-sky-deep">Medicare rebate.</span>
          </h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-2">
            Straightforward once you know the steps. If your GP has any
            questions, we are happy to speak with them directly.
          </p>
        </div>

        {/* Two-column: image + steps */}
        <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-14 md:items-stretch">
          <div className="reveal relative aspect-square overflow-hidden rounded-2xl border border-rule/60 bg-mist md:aspect-auto md:min-h-[520px]">
            {/* Ambient sky glow */}
            <div
              aria-hidden
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(60% 60% at 50% 45%, rgba(255,255,255,0.85), rgba(255,255,255,0) 75%)",
              }}
            />
            <div className="relative flex h-full w-full items-center justify-center p-10 md:p-14">
              <Image
                src="/images/medicare-logo.webp"
                alt="Medicare"
                width={480}
                height={480}
                className="h-auto w-full max-w-[300px] md:max-w-[360px] object-contain"
              />
            </div>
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
