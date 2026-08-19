import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Check } from "lucide-react";

const items = [
  "For a Medicare rebate, arrange a Mental Health Care Plan with your GP first and have it ready.",
  "If you are an NDIS participant, have your plan details handy.",
  "If you are unsure which service fits, our Services pages can help, or simply ask us.",
];

export function BeforeYouBook() {
  return (
    <Section tone="mist" className="py-16 md:py-20">
      <Container size="wide">
        <div className="mx-auto max-w-3xl">
          <div className="reveal flex items-baseline gap-4">
            <span className="text-[0.72rem] font-medium uppercase tracking-[0.22em] text-dawn">
              Before you book
            </span>
            <span aria-hidden className="h-px flex-1 bg-rule/70" />
          </div>

          <ul className="reveal mt-8 grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 rounded-2xl border border-rule/70 bg-paper p-5"
              >
                <span
                  aria-hidden
                  className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-dawn-soft text-dawn"
                >
                  <Check className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
                <span className="text-[0.95rem] leading-relaxed text-ink-2">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
