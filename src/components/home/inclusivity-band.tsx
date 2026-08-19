import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { site } from "@/lib/site";

export function InclusivityBand() {
  return (
    <Section
      tone="mist"
      className="py-20 md:py-24 border-t border-b border-rule/60"
    >
      <Container size="wide">
        <div className="reveal mx-auto max-w-3xl text-center">
          <Horizon tone="dawn" className="mx-auto w-16" />
          <p className="mt-8 text-[1.6rem] md:text-[2rem] leading-[1.25] text-ink">
            A{" "}
            <span className="serif-italic text-sky-deep">welcoming</span> space
            for everyone.
          </p>
          <p className="mt-6 text-[1rem] leading-relaxed text-ink-2">
            AusCare Psychology warmly supports people of all backgrounds,
            cultures, faiths, abilities, gender identities and sexual
            orientations. Whoever you are, you belong here.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
          </div>
        </div>
      </Container>
    </Section>
  );
}
