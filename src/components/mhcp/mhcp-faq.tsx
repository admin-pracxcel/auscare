"use client";

import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

const faqs = [
  {
    q: "Does the plan cost anything?",
    a: "Some GPs bulk bill the appointment and some charge a fee. It is worth asking your clinic when you book.",
  },
  {
    q: "How many sessions does it cover?",
    a: "It covers a set number of rebated sessions per calendar year, and your GP will review your progress along the way. Your GP and plan confirm the exact number.",
  },
  {
    q: "Can I still see you without a plan?",
    a: "Absolutely. You can book privately at any time. The plan simply lets you claim the Medicare rebate.",
  },
];

export function MhcpFaq() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-4">
            <h2 className="display-lg text-ink text-balance">
              Frequently asked{" "}
              <span className="serif-italic text-sky-deep">questions.</span>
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
