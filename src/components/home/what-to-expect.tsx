import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export function WhatToExpect() {
  return (
    <Section
      tone="paper"
      className="relative overflow-hidden py-24 md:py-32 border-t border-rule/60"
    >
      {/* Ambient dawn-to-sky wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 opacity-90"
        style={{
          background:
            "radial-gradient(50% 100% at 50% 0%, rgba(255,147,87,0.10) 0%, rgba(83,153,254,0.06) 60%, rgba(83,153,254,0) 100%)",
        }}
      />

      <Container size="wide" className="relative">
        {/* Centered narrative */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            A conversation at{" "}
            <span className="serif-italic text-sky-deep">your pace.</span>
          </h2>
          <Horizon tone="dawn" className="reveal mx-auto mt-8 w-16" />

          <p className="reveal mt-10 text-[1.4rem] md:text-[1.6rem] leading-[1.3] text-ink serif-italic max-w-2xl mx-auto">
            &ldquo;Taking the first step can feel daunting, so here is what to
            expect.&rdquo;
          </p>

          <div className="reveal mt-10 space-y-6 text-[1.05rem] leading-relaxed text-ink-2 text-left md:text-center">
            <p>
              To see one of our psychologists with a Medicare rebate, you first
              visit your GP, who can prepare a Mental Health Care Plan and a
              referral. You do not need a referral to see us privately.
            </p>
            <p>
              Your first session is simply a chance to talk through what has
              brought you in, in a relaxed and confidential setting. There is
              no pressure and no judgement, just a conversation at your pace.
            </p>
          </div>
          <div className="reveal mt-10 flex justify-center">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
