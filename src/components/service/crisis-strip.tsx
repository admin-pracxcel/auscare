import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { LifeBuoy } from "lucide-react";

export function CrisisStrip({
  heading,
  emphasis,
  body,
}: {
  heading: string;
  emphasis: string;
  body: string;
}) {
  return (
    <Section tone="ink" className="relative overflow-hidden py-16 md:py-20">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[420px] w-[900px] opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.30), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal mx-auto max-w-3xl">
          <div className="flex items-start gap-4 md:gap-6">
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-paper/10 text-dawn">
              <LifeBuoy className="h-5 w-5" strokeWidth={1.6} aria-hidden />
            </span>
            <div>
              <h2 className="display-lg !text-[1.6rem] md:!text-[2rem] text-paper leading-tight text-balance">
                {heading}{" "}
                <span className="serif-italic text-dawn">{emphasis}</span>
              </h2>
              <p className="mt-4 text-[1rem] leading-relaxed text-paper/80">
                {body}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
