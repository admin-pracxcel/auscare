import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export type ProcessStep = { title: string; body: string };

export function ServiceProcess({
  heading,
  emphasis,
  steps,
  followup,
  showBookButton = false,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  steps: ProcessStep[];
  followup?: string;
  showBookButton?: boolean;
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  return (
    <Section
      tone={tone}
      className={`py-24 md:py-32 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-start">
          <div className="reveal lg:col-span-4 lg:sticky lg:top-32">
            <h2 className="display-lg text-ink text-balance">
              {heading}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h2>
            {showBookButton && (
              <div className="mt-8">
                <Button href={site.bookingUrl} size="lg" showArrow>
                  Book an appointment
                </Button>
              </div>
            )}
          </div>

          <div className="reveal lg:col-span-8">
            <ol className="divide-y divide-rule/70">
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className="group flex items-start gap-5 py-8 first:pt-0 md:py-10"
                >
                  <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dawn-soft text-dawn text-[0.85rem] font-medium tabular-nums transition-colors duration-300 group-hover:bg-dawn group-hover:text-paper">
                    {`0${i + 1}`}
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
            {followup && (
              <p className="mt-10 text-[1rem] leading-relaxed text-ink-2 max-w-xl">
                {followup}
              </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
