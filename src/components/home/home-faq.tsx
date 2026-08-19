"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";

const faqs = [
  {
    q: "Do I need a referral to see a psychologist?",
    a: "No. You can book privately at any time. A Mental Health Care Plan from your GP is only needed to claim a Medicare rebate.",
  },
  {
    q: "How soon can I be seen?",
    a: "As a new clinic with genuine availability, we can usually offer an appointment without a long wait.",
  },
  {
    q: "Do you offer telehealth?",
    a: "Yes, secure video sessions across Victoria for most services.",
  },
  {
    q: "How much does it cost?",
    a: "We keep our fees clear and confirm the exact cost with you before your first appointment, so there are no surprises. See our fees and rebates page for how Medicare, NDIS and private options work.",
  },
];

export function HomeFaq() {
  return (
    <Section tone="paper" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-4">
            <Eyebrow>Common questions</Eyebrow>
            <h2 className="mt-5 display-lg text-ink">
              What people ask{" "}
              <span className="serif-italic text-sky-deep">before booking.</span>
            </h2>
            <p className="mt-6 text-[1rem] leading-relaxed text-ink-2">
              A few of the things we hear most often. If yours isn't covered,
              a short enquiry is the fastest way to a real answer.
            </p>
          </div>

          <div className="reveal lg:col-span-8">
            <Accordion.Root type="single" collapsible className="border-t border-rule/70">
              {faqs.map(({ q, a }, i) => (
                <Accordion.Item
                  key={i}
                  value={`item-${i}`}
                  className="group border-b border-rule/70"
                >
                  <Accordion.Header>
                    <Accordion.Trigger className="flex w-full items-start justify-between gap-6 py-6 md:py-7 text-left text-[1.05rem] md:text-[1.15rem] font-medium text-ink transition-colors hover:text-sky-deep focus-visible:outline-none">
                      <span className="flex items-baseline gap-4">
                        <span className="mt-1 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3 tabular-nums">
                          0{i + 1}
                        </span>
                        <span>{q}</span>
                      </span>
                      <Plus
                        className="mt-1 h-5 w-5 shrink-0 text-ink-3 transition-transform duration-300 group-data-[state=open]:rotate-45 group-data-[state=open]:text-dawn"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Content className="overflow-hidden data-[state=open]:animate-[accordion-down_300ms_var(--ease-out-quart)] data-[state=closed]:animate-[accordion-up_300ms_var(--ease-out-quart)]">
                    <div className="pl-0 md:pl-[calc(0.72rem+1rem+1ch)] pr-12 pb-7 text-[1rem] leading-relaxed text-ink-2 max-w-2xl">
                      {a}
                    </div>
                  </Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </div>
        </div>
      </Container>

      <style>{`
        @keyframes accordion-down {
          from { height: 0; opacity: 0; }
          to { height: var(--radix-accordion-content-height); opacity: 1; }
        }
        @keyframes accordion-up {
          from { height: var(--radix-accordion-content-height); opacity: 1; }
          to { height: 0; opacity: 0; }
        }
      `}</style>
    </Section>
  );
}
