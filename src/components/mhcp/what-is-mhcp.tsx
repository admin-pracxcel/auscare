import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";

export function WhatIsMhcp() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 20%, rgba(255,147,87,0.08) 0%, rgba(83,153,254,0.04) 55%, transparent 100%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            What a Mental Health Care Plan{" "}
            <span className="serif-italic text-sky-deep">is.</span>
          </h2>
          <Horizon tone="dawn" className="reveal mx-auto mt-8 w-16" />
        </div>

        <figure className="reveal relative mx-auto mt-14 max-w-4xl text-center">
          <blockquote className="relative serif-italic text-[1.6rem] md:text-[2rem] leading-[1.25] text-ink text-balance">
            A plan your GP prepares when you are experiencing a mental
            health concern, such as anxiety or depression.
          </blockquote>
        </figure>

        <div className="reveal mx-auto mt-14 max-w-3xl space-y-6 text-center text-[1.02rem] leading-relaxed text-ink-2">
          <p>
            It records what you are dealing with and your goals, and it
            includes a referral to a psychologist. With it, you become
            eligible for a Medicare rebate on a set number of sessions each
            calendar year, which lowers what you pay out of pocket.
          </p>
        </div>
      </Container>
    </Section>
  );
}
