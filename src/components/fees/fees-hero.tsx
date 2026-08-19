import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import { site } from "@/lib/site";

export function FeesHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      {/* Ambient washes */}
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
              Medicare psychologist Berwick
            </span>
            <span className="mt-6 block display-2xl text-ink text-balance">
              Fees, rebates and NDIS,{" "}
              <span className="serif-italic text-sky-deep">explained.</span>
            </span>
          </h1>

          <Horizon tone="dawn" className="reveal mx-auto mt-10 w-16" />

          <p className="reveal mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
            Seeing a Medicare psychologist can make support far more
            affordable, and cost should never be a mystery or stand between
            you and help. This page explains the ways you can fund your
            sessions at AusCare Psychology, so you can plan with confidence.
            If anything here is unclear, we are always happy to talk it
            through before you book.
          </p>

          <div className="reveal mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button href="/contact/" variant="secondary" size="lg">
              Ask us about fees
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
