import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function NdisHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.18), rgba(255,147,87,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[520px] rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(83,153,254,0.16), rgba(83,153,254,0) 70%)",
        }}
      />

      <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="reveal">
            <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
              NDIS psychologist Berwick
            </span>
            <span className="mt-6 block display-2xl text-ink text-balance">
              Support aligned to{" "}
              <span className="serif-italic text-sky-deep">your goals.</span>
            </span>
          </h1>

          <Horizon tone="dawn" className="reveal mx-auto mt-10 w-16" />

          <p className="reveal mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
            As an NDIS psychologist Berwick participants can access, we work
            with the goals set out in your plan. If psychology is part of
            your NDIS plan, we would be glad to support you, whether that is
            managing anxiety, building emotional regulation skills,
            processing difficult experiences, or developing greater
            independence and wellbeing. We aim to make getting started as
            simple as possible.
          </p>

          <p className="reveal mx-auto mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-ink-3">
            We work with{" "}
            <span className="text-ink font-medium">self-managed</span> and{" "}
            <span className="text-ink font-medium">plan-managed</span>{" "}
            participants. Agency-managed (NDIA-managed) plans are not
            covered.
          </p>

          <div className="reveal mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="/contact/" size="lg" showArrow>
              Enquire as an NDIS participant
            </Button>
            <Button href="/contact/" variant="secondary" size="lg">
              Ask a question
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
