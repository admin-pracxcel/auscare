import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import type { Cta } from "./audience-hero";

export function AudienceCta({
  heading,
  emphasis,
  intro,
  ctas,
  tone = "paper",
}: {
  heading: string;
  emphasis: string;
  intro?: string;
  ctas: Cta[];
  tone?: "paper" | "mist";
}) {
  return (
    <Section
      tone={tone}
      className="relative overflow-hidden py-24 md:py-32 border-t border-rule/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(255,147,87,0.18), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Horizon tone="dawn" className="mx-auto w-16" />
          <h2 className="mt-8 display-xl text-ink text-balance">
            {heading}{" "}
            <span className="serif-italic text-sky-deep">{emphasis}</span>
          </h2>

          {intro && (
            <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-2">
              {intro}
            </p>
          )}

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            {ctas.map((cta, i) => (
              <Button
                key={cta.href + i}
                href={cta.href}
                size="lg"
                variant={cta.variant ?? (i === 0 ? "primary" : "secondary")}
                showArrow={i === 0}
              >
                {cta.label}
              </Button>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
