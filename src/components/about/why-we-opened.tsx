import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export function WhyWeOpened() {
  return (
    <Section
      tone="paper"
      className="relative overflow-hidden py-24 md:py-32 border-t border-rule/60"
    >
      {/* Ambient washes */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 20%, rgba(255,147,87,0.10) 0%, rgba(83,153,254,0.05) 55%, transparent 100%)",
        }}
      />

      <Container size="wide" className="relative">
        {/* Centered header */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            Why we{" "}
            <span className="serif-italic text-sky-deep">opened.</span>
          </h2>
          <Horizon tone="dawn" className="reveal mx-auto mt-8 w-16" />
        </div>

        {/* Big italic pull-quote */}
        <figure className="reveal relative mx-auto mt-14 max-w-4xl text-center">
          {/* Oversized decorative quotation mark */}
          <span
            aria-hidden
            className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 serif-italic text-[8rem] md:text-[12rem] leading-none text-dawn/15 select-none"
          >
            &ldquo;
          </span>
          <blockquote className="relative serif-italic text-[1.8rem] md:text-[2.4rem] leading-[1.2] text-ink text-balance">
            Quality psychology appointments can still be hard to come by when
            you need them. We set out to change that.
          </blockquote>
        </figure>

        {/* Body in a single centered column */}
        <div className="reveal mx-auto mt-16 max-w-3xl space-y-6 text-center text-[1.02rem] leading-relaxed text-ink-2">
          <p>
            Our catchment is one of the fastest growing in Melbourne, full of
            families, professionals and young people, and yet quality
            psychology appointments can still be hard to come by when you
            need them.
          </p>
          <p>
            We set out to change that, with a clear path from your first
            enquiry through to sitting down with the right psychologist, and
            without the long waits that leave people struggling alone.
          </p>
        </div>

        <div className="reveal mt-10 flex justify-center">
          <Button href={site.bookingUrl} size="lg" showArrow>
            Book an appointment
          </Button>
        </div>
      </Container>
    </Section>
  );
}
