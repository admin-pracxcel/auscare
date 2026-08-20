import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { MapPin } from "lucide-react";

export type NearbyArea = {
  name: string;
  caption: string;
};

export function LocationNearby({
  heading = "Nearby areas we",
  emphasis = "serve.",
  intro,
  areas,
  tone = "paper",
  borderTop = true,
}: {
  heading?: string;
  emphasis?: string;
  intro?: string;
  areas: NearbyArea[];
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
          </div>

          <ul className="reveal lg:col-span-7 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {areas.map(({ name, caption }) => (
              <li
                key={name}
                className="group relative flex flex-col rounded-2xl border border-rule/70 bg-paper p-5 md:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-dawn/50 hover:shadow-[0_16px_40px_-24px_rgba(10,29,58,0.30)]"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-dawn-soft text-dawn transition-transform duration-300 group-hover:-translate-y-0.5">
                    <MapPin className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                  </span>
                  <span className="text-[1.02rem] font-medium text-ink">
                    {name}
                  </span>
                </div>
                <div className="mt-3 text-[0.82rem] uppercase tracking-[0.14em] text-ink-3">
                  {caption}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
