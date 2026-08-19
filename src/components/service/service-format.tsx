import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { MapPin, MonitorSmartphone } from "lucide-react";
import { site } from "@/lib/site";

export function ServiceFormat({
  heading,
  emphasis,
  body,
  showBookButton = false,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  body: string;
  showBookButton?: boolean;
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  return (
    <Section
      tone={tone}
      className={`py-20 md:py-24 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              {heading}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h2>
            <div className="mt-8 flex flex-wrap gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[0.9rem] text-ink-2">
                <MapPin
                  className="h-4 w-4 text-sky-deep"
                  strokeWidth={1.75}
                  aria-hidden
                />
                In person in Berwick
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-4 py-2 text-[0.9rem] text-ink-2">
                <MonitorSmartphone
                  className="h-4 w-4 text-dawn"
                  strokeWidth={1.75}
                  aria-hidden
                />
                Telehealth across Victoria
              </span>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <p className="text-[1.05rem] leading-relaxed text-ink-2 max-w-xl">
              {body}
            </p>
            {showBookButton && (
              <div className="mt-8">
                <Button href={site.bookingUrl} size="lg" showArrow>
                  Book an appointment
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
