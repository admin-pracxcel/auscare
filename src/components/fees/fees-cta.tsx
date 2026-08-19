import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export function FeesCta() {
  return (
    <Section
      tone="paper"
      className="relative overflow-hidden py-24 md:py-32 border-t border-rule/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 0%, rgba(255,147,87,0.18), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Horizon tone="dawn" className="mx-auto w-16" />
          <h2 className="mt-8 display-xl text-ink text-balance">
            Clear on{" "}
            <span className="serif-italic text-sky-deep">your options?</span>
          </h2>
          <p className="mt-6 text-[1.15rem] md:text-[1.25rem] leading-relaxed text-ink-2">
            Book online in a couple of minutes, or send us an enquiry if you
            would like to talk through anything about fees before you book.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button href="/contact/" variant="secondary" size="lg">
              Contact us about fees
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
