import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function NdisAssessments() {
  return (
    <Section
      tone="ink"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Ambient dawn wash to warm the ink */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 h-[520px] w-[900px] opacity-40"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.35), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <h2 className="display-lg text-paper text-balance">
            Assessments and{" "}
            <span className="serif-italic text-dawn">the NDIS.</span>
          </h2>
          <Horizon tone="dawn" className="mx-auto mt-8 w-16" />

          <p className="mt-8 text-[1.05rem] leading-relaxed text-paper/80">
            Some participants come to us for an autism assessment or
            another psychological assessment as part of understanding
            their support needs. We can discuss whether an assessment is
            appropriate for your situation when you enquire.
          </p>

          <div className="mt-10 flex justify-center">
            <Button href="/assessments/" variant="onInk" size="lg" showArrow>
              Explore our assessments
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
