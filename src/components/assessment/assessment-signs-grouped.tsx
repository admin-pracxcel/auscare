import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Check } from "lucide-react";
import { site } from "@/lib/site";

export type SignsGroup = {
  title: string;
  items: string[];
};

export function AssessmentSignsGrouped({
  heading,
  emphasis,
  intro,
  groups,
  showBookButton = false,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  intro?: string;
  groups: SignsGroup[];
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
        <div className="reveal max-w-3xl">
          <h2 className="display-lg text-ink text-balance">
            {heading}{" "}
            <span className="serif-italic text-sky-deep">{emphasis}</span>
          </h2>
          {intro && (
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2">
              {intro}
            </p>
          )}
          {showBookButton && (
            <div className="mt-8">
              <Button href={site.bookingUrl} size="lg" showArrow>
                Book an appointment
              </Button>
            </div>
          )}
        </div>

        <div className="reveal mt-14 grid gap-10 md:mt-16 md:grid-cols-2 md:gap-14">
          {groups.map((group) => (
            <div key={group.title}>
              <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dawn">
                {group.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden
                      className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-dawn-soft text-dawn"
                    >
                      <Check className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    <span className="text-[1rem] leading-relaxed text-ink-2">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
