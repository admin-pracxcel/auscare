import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export function CtaBand() {
  return (
    <Section tone="paper" className="relative overflow-hidden py-24 md:py-32 border-t border-rule/60">
      {/* Ambient dawn wash */}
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
          <h2 className="mt-8 display-xl text-ink">
            Ready{" "}
            <span className="serif-italic text-sky-deep">when you are.</span>
          </h2>
          <p className="mt-6 text-[1.15rem] md:text-[1.25rem] leading-relaxed text-ink-2">
            Taking the first step is the hardest part. We will make the rest
            easy.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button href={site.phoneHref} variant="secondary" size="lg">
              Call us Mon–Fri, 8am–6pm
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
