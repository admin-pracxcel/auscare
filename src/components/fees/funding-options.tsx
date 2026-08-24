import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import {
  ShieldCheck,
  HeartHandshake,
  KeyRound,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

type Option = {
  label: string;
  body: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink";
  linkLabel?: string;
  linkHref?: string;
};

const options: Option[] = [
  {
    label: "Medicare rebates with a Mental Health Care Plan",
    body: "If you are dealing with a mental health concern, your GP may prepare a Mental Health Care Plan, which makes you eligible for a Medicare rebate on a set number of psychology sessions each calendar year. You pay the session fee and Medicare refunds part of it, so your out-of-pocket cost is the gap between the two. To use this option, book a longer appointment with your GP, ask about a Mental Health Care Plan and a referral to a psychologist, and bring both to your first session with us.",
    Icon: ShieldCheck,
    accent: "sky",
    linkLabel: "How to get a Mental Health Care Plan",
    linkHref: "/medicare-mental-health-care-plan/",
  },
  {
    label: "NDIS participants",
    body: "We welcome NDIS participants whose plans include psychology. We work with self-managed and plan-managed participants, and are not currently set up for agency-managed (NDIA-managed) plans. Our NDIS psychology page explains what we offer and how to get started.",
    Icon: HeartHandshake,
    accent: "dawn",
    linkLabel: "NDIS psychology",
    linkHref: "/ndis-psychology/",
  },
  {
    label: "Private appointments",
    body: "You do not need a referral or a plan to see a psychologist privately. Private appointments give you complete flexibility over how often you come and what you work on, and some private health funds offer a rebate on psychology through their extras cover, so it is worth checking with yours.",
    Icon: KeyRound,
    accent: "ink",
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
};

const linkStyles = {
  sky: "text-sky-deep",
  dawn: "text-dawn",
  ink: "text-ink",
};

const cardHover = {
  sky: "hover:border-sky/50",
  dawn: "hover:border-dawn/60",
  ink: "hover:border-ink/50",
};

export function FundingOptions() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Ambient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[900px] opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.10), rgba(83,153,254,0.08) 55%, transparent 75%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Three ways to fund{" "}
            <span className="serif-italic text-sky-deep">your care.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-5 md:mt-16 lg:grid-cols-3">
          {options.map(({ label, body, Icon, accent, linkLabel, linkHref }) => (
            <div
              key={label}
              className={`group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper p-8 md:p-9 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] ${cardHover[accent]}`}
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </div>
              <h3 className="mt-8 text-[1.35rem] md:text-[1.5rem] font-medium tracking-tight leading-tight text-ink">
                {label}
              </h3>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-2">
                {body}
              </p>
              {linkLabel && linkHref && (
                <Link
                  href={linkHref}
                  className={`mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium ${linkStyles[accent]}`}
                >
                  <span className="border-b border-current pb-0.5">
                    {linkLabel}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
