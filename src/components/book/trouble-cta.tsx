import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";

export function TroubleCta() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-20 md:py-24"
    >
      <Container size="wide" className="relative">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Horizon tone="dawn" className="mx-auto w-16" />
          <h2 className="mt-8 display-lg text-ink text-balance">
            Trouble finding{" "}
            <span className="serif-italic text-sky-deep">a time?</span>
          </h2>
          <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2">
            Send us a quick enquiry and we will help.
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              href="/contact/#enquiry-form"
              size="lg"
              showArrow
            >
              Enquire about availability
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
