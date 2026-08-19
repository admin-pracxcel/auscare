import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function AssessmentsHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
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
              Psychological Assessment Melbourne and Berwick
            </span>
            <span className="mt-6 block display-2xl text-ink text-balance">
              Clear answers,{" "}
              <span className="serif-italic text-sky-deep">caring support.</span>
            </span>
          </h1>

          <Horizon tone="dawn" className="reveal mx-auto mt-10 w-16" />

          <p className="reveal mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
            A psychological assessment Melbourne and Berwick families can
            rely on often begins with one simple question. Sometimes the
            most helpful thing is a clear answer. A thorough assessment can
            make sense of long-standing questions about attention, learning,
            development or emotional wellbeing, and it gives you something
            practical to work with, whether that is understanding, a
            diagnosis, support at school or work, or a plan for what comes
            next.
          </p>

          <div className="reveal mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href="/contact/" size="lg" showArrow>
              Enquire about an assessment
            </Button>
            <Button href="/contact/" variant="secondary" size="lg">
              Ask a question
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
