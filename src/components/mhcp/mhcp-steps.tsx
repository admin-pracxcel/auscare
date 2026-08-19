import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

const steps = [
  {
    n: "01",
    title: "Book a longer GP appointment",
    body: "Mention that you would like to talk about your mental health, as these plans take a little more time than a standard visit.",
  },
  {
    n: "02",
    title: "Have an honest conversation",
    body: "Talk your GP through what has been going on.",
  },
  {
    n: "03",
    title: "Ask for the plan and a referral",
    body: "You are welcome to ask to be referred to AusCare Psychology.",
  },
  {
    n: "04",
    title: "Book with us",
    body: "Bring your plan and referral, either by uploading them when you book or bringing them to your first appointment.",
  },
];

export function MhcpSteps() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal max-w-3xl">
          <h2 className="display-lg text-ink text-balance">
            The{" "}
            <span className="serif-italic text-sky-deep">steps.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-8 md:mt-16 md:grid-cols-2 md:gap-14 md:items-stretch">
          <div className="reveal relative aspect-[4/5] overflow-hidden rounded-2xl border border-rule/60 md:aspect-auto md:min-h-[560px]">
            <Image
              src="/images/interlude-warmth.jpg"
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
                  className="group flex items-start gap-5 py-6 first:pt-0 md:py-7"
                >
                  <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dawn-soft text-dawn text-[0.85rem] font-medium tabular-nums transition-colors duration-300 group-hover:bg-dawn group-hover:text-paper">
                    {s.n}
                  </span>
                  <div>
                    <h3 className="text-[1.2rem] md:text-[1.3rem] font-medium text-ink leading-tight">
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
