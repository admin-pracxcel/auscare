import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export function MhcpCta() {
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
            Got your plan? We make the{" "}
            <span className="serif-italic text-sky-deep">rest easy.</span>
          </h2>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button
              href="/medicare-ndis-rebates/"
              variant="secondary"
              size="lg"
            >
              See fees and rebates
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
