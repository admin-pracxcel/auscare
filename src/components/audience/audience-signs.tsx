import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Check } from "lucide-react";
import { site } from "@/lib/site";

export function AudienceSigns({
  heading,
  emphasis,
  intro,
  items,
  followup,
  showBookButton = false,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  intro?: string;
  items: string[];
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
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              {heading}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h2>
            {intro && (
              <p className="mt-6 text-[1rem] leading-relaxed text-ink-2 max-w-md">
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

          <div className="reveal lg:col-span-7">
            <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {items.map((item) => (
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

            {followup && (
              <p className="mt-8 max-w-xl text-[1rem] leading-relaxed text-ink-2">
                {followup}
              </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
