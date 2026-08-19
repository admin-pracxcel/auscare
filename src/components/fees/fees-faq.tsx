"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

const faqs = [
  {
    q: "How many Medicare-rebated sessions can I have?",
    a: "Eligible clients can access a set number of subsidised sessions each calendar year with a Mental Health Care Plan. Your GP and your plan will confirm the number that applies to you.",
  },
  {
    q: "Do I need a referral to see a psychologist?",
    a: "No. A referral and Mental Health Care Plan are only needed if you want to claim the Medicare rebate. You can always book privately without one.",
  },
  {
    q: "Can I claim through private health insurance?",
    a: "Many extras policies include psychology. You cannot claim both Medicare and private health for the same session, so we will help you choose whichever suits you best.",
  },
];

export function FeesFaq() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-4">
            <h2 className="display-lg text-ink text-balance">
              Common questions about{" "}
              <span className="serif-italic text-sky-deep">fees & rebates.</span>
            </h2>
          </div>

          <div className="reveal lg:col-span-8">
            <Accordion.Root
              type="single"
              collapsible
              className="border-t border-rule/70"
            >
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
