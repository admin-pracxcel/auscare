import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight, ShieldCheck, HeartHandshake, KeyRound } from "lucide-react";

const funds = [
  {
    label: "Medicare",
    accent: "sky" as const,
    Icon: ShieldCheck,
    lede: "With a Mental Health Care Plan from your GP, you may be able to claim a rebate on a set number of sessions each calendar year.",
    href: "/medicare-mental-health-care-plan/",
    cta: "How it works",
  },
  {
    label: "NDIS",
    accent: "dawn" as const,
    Icon: HeartHandshake,
    lede: "We welcome NDIS participants and work to the goals set out in your plan.",
    href: "/ndis-psychology/",
    cta: "NDIS psychology",
  },
  {
    label: "Private",
    accent: "ink" as const,
    Icon: KeyRound,
    lede: "No referral needed, with complete flexibility over how often you come and what you work on.",
    href: "/medicare-ndis-rebates/",
    cta: "Fees & rebates",
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
};

const cardStyles = {
  sky: "hover:border-sky/50",
  dawn: "hover:border-dawn/60",
  ink: "hover:border-ink/50",
};

const linkStyles = {
  sky: "text-sky-deep",
  dawn: "text-dawn",
  ink: "text-ink",
};

export function FundingSnapshot() {
  return (
    <Section
      tone="paper"
      className="relative overflow-hidden py-24 md:py-32 border-t border-rule/60"
    >
      {/* Soft dawn→sky ambient wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[420px] w-[900px] opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.14), rgba(83,153,254,0.10) 55%, transparent 75%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink">
            Ways to fund{" "}
            <span className="serif-italic text-sky-deep">your sessions.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-5 md:grid-cols-3">
          {funds.map(({ label, accent, Icon, lede, href, cta }) => (
            <Link
              key={label}
              href={href}
              className={`group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper p-8 md:p-9 min-h-[300px] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] ${cardStyles[accent]}`}
            >
              {/* Top-corner accent shape */}
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    accent === "sky"
                      ? "radial-gradient(closest-side, rgba(83,153,254,0.16), transparent 70%)"
                      : accent === "dawn"
                        ? "radial-gradient(closest-side, rgba(255,147,87,0.18), transparent 70%)"
                        : "radial-gradient(closest-side, rgba(10,29,58,0.10), transparent 70%)",
                }}
              />

              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </div>

              <h3 className="mt-8 text-[1.5rem] md:text-[1.7rem] font-medium tracking-tight text-ink">
                {label}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
                {lede}
              </p>

              <span
                className={`mt-auto pt-8 inline-flex items-center gap-1.5 text-[0.9rem] font-medium ${linkStyles[accent]}`}
              >
                <span className="border-b border-current pb-0.5">{cta}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
