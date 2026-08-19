import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function AssessmentFunding() {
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
            "radial-gradient(50% 100% at 50% 0%, rgba(255,147,87,0.10) 0%, rgba(83,153,254,0.06) 60%, transparent 100%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            Funding your{" "}
            <span className="serif-italic text-sky-deep">assessment.</span>
          </h2>
          <Horizon tone="dawn" className="reveal mx-auto mt-8 w-16" />

          <p className="reveal mt-8 text-[1.05rem] leading-relaxed text-ink-2">
            Fees for assessments differ from standard sessions because of
            the time and reporting involved, and rebates work differently
            too. Some families access support through the NDIS, and private
            health extras may contribute depending on your cover. Our Fees
            and Rebates page explains what applies, and we are always happy
            to talk it through when you enquire.
          </p>

          <div className="reveal mt-10 flex justify-center">
            <Button href="/medicare-ndis-rebates/" size="lg" showArrow>
              See fees and rebates
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
