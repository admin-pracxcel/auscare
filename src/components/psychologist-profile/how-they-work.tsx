import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";

export function HowTheyWork({
  firstName,
  body,
}: {
  firstName: string;
  body: string;
}) {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-full"
        style={{
          background:
            "radial-gradient(60% 100% at 50% 20%, rgba(255,147,87,0.08) 0%, rgba(83,153,254,0.05) 55%, transparent 100%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            How {firstName}{" "}
            <span className="serif-italic text-sky-deep">works.</span>
          </h2>
          <Horizon tone="dawn" className="reveal mx-auto mt-8 w-16" />
          <p className="reveal mt-10 text-[1.15rem] md:text-[1.25rem] leading-relaxed text-ink-2">
            {body}
          </p>
        </div>
      </Container>
    </Section>
  );
}
