import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { ArrowUpRight } from "lucide-react";

const funds = [
  {
    label: "Medicare",
    lede: "With a Mental Health Care Plan you may claim a rebate on a set number of sessions each year.",
    href: "/medicare-mental-health-care-plan/",
    cta: "How it works",
  },
  {
    label: "NDIS",
    lede: "We welcome NDIS participants and work to the goals in your plan.",
    href: "/ndis-psychology/",
    cta: "NDIS psychology",
  },
  {
    label: "Private",
    lede: "No referral needed. Complete flexibility, with clear fees confirmed upfront.",
    href: "/medicare-ndis-rebates/",
    cta: "Fees & rebates",
  },
];

export function FundingSnapshot() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>Fees & funding</Eyebrow>
            <h2 className="mt-5 display-lg text-ink">
              Ways to fund{" "}
              <span className="serif-italic text-sky-deep">your sessions.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 lg:col-start-8 text-[1rem] leading-relaxed text-ink-2">
            We keep fees clear and confirm the exact cost with you before your
            first appointment, so there are never any surprises.
          </p>
        </div>

        <div className="reveal mt-16 grid divide-y divide-rule/70 border-y border-rule/70 md:grid-cols-3 md:divide-x md:divide-y-0">
          {funds.map((f, i) => (
            <div key={f.label} className="group relative py-10 md:px-10 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline justify-between">
                <span className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  0{i + 1}
                </span>
                <h3 className="text-[1.6rem] md:text-[1.8rem] font-medium tracking-tight text-ink">
                  {f.label}
                </h3>
              </div>
              <p className="mt-6 text-[0.98rem] leading-relaxed text-ink-2">
                {f.lede}
              </p>
              <Link
                href={f.href}
                className="mt-8 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-sky-deep hover:text-ink transition-colors"
              >
                <span className="border-b border-current pb-0.5">{f.cta}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
