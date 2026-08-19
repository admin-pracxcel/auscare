import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import {
  ShieldCheck,
  HeartHandshake,
  KeyRound,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

type Fund = {
  label: string;
  href: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink";
};

const funds: Fund[] = [
  {
    label: "Medicare",
    href: "/medicare-mental-health-care-plan/",
    Icon: ShieldCheck,
    accent: "sky",
  },
  {
    label: "NDIS",
    href: "/ndis-psychology/",
    Icon: HeartHandshake,
    accent: "dawn",
  },
  {
    label: "Private",
    href: "/medicare-ndis-rebates/",
    Icon: KeyRound,
    accent: "ink",
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
};

export function SupportWithinReach() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Ambient dawn wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
        style={{
          background:
            "radial-gradient(50% 100% at 50% 0%, rgba(255,147,87,0.14) 0%, rgba(83,153,254,0.06) 60%, transparent 100%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            Support{" "}
            <span className="serif-italic text-sky-deep">within reach.</span>
          </h2>
          <Horizon tone="dawn" className="reveal mx-auto mt-8 w-16" />

          <p className="reveal mt-8 text-[1.05rem] leading-relaxed text-ink-2">
            Cost should never be the reason someone goes without support, so
            we work across several funding options. Many clients access a
            Medicare rebate through a Mental Health Care Plan, we welcome
            NDIS participants, and private appointments are available
            without a referral.
          </p>
        </div>

        {/* Three funding options as inline pills */}
        <div className="reveal mx-auto mt-12 grid max-w-3xl gap-3 sm:grid-cols-3">
          {funds.map(({ label, href, Icon, accent }) => (
            <Link
              key={label}
              href={href}
              className="group flex items-center justify-between gap-4 rounded-full border border-rule/70 bg-paper px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(10,29,58,0.30)]"
            >
              <span className="flex items-center gap-3">
                <span
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${badgeStyles[accent]}`}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                </span>
                <span className="text-[0.98rem] font-medium text-ink">
                  {label}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
              />
            </Link>
          ))}
        </div>

        <div className="reveal mt-10 flex justify-center">
          <Button href="/medicare-ndis-rebates/" size="lg" showArrow>
            See fees and rebates
          </Button>
        </div>
      </Container>
    </Section>
  );
}
