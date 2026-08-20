import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { MapPin, MonitorSmartphone } from "lucide-react";

export function LocationFormat({
  heading = "In person or by",
  emphasis = "telehealth.",
  intro,
  inPersonBody,
  telehealthBody,
  tone = "paper",
  borderTop = true,
}: {
  heading?: string;
  emphasis?: string;
  intro?: string;
  inPersonBody: string;
  telehealthBody: string;
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  return (
    <Section
      tone={tone}
      className={`py-24 md:py-32 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            {heading}{" "}
            <span className="serif-italic text-sky-deep">{emphasis}</span>
          </h2>
          {intro && (
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2">
              {intro}
            </p>
          )}
        </div>

        <div className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
          <div className="group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper p-8 md:p-9 min-h-[220px] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] hover:border-sky/50">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-soft text-sky-deep">
              <MapPin className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            </div>
            <h3 className="mt-8 text-[1.3rem] md:text-[1.45rem] font-medium tracking-tight leading-tight text-ink">
              In person in Berwick
            </h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
              {inPersonBody}
            </p>
          </div>

          <div className="group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper p-8 md:p-9 min-h-[220px] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] hover:border-dawn/60">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-dawn-soft text-dawn">
              <MonitorSmartphone
                className="h-5 w-5"
                strokeWidth={1.6}
                aria-hidden
              />
            </div>
            <h3 className="mt-8 text-[1.3rem] md:text-[1.45rem] font-medium tracking-tight leading-tight text-ink">
              Telehealth across Victoria
            </h3>
            <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
              {telehealthBody}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
