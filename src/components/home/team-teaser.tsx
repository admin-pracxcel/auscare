import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Button } from "@/components/primitives/button";

const placeholders = [
  { focus: "Anxiety · Depression · Trauma", availability: "Coming soon" },
  { focus: "ADHD · Assessments · Adults", availability: "Coming soon" },
  { focus: "Adolescents · CBT · ACT", availability: "Coming soon" },
];

export function TeamTeaser() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Eyebrow>The team</Eyebrow>
            <h2 className="mt-5 display-lg text-ink">
              The people you would be{" "}
              <span className="serif-italic text-sky-deep">working with.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[1rem] leading-relaxed text-ink-2">
            The most important part of therapy is who you sit down with. We
            make it easy to choose the psychologist whose experience suits
            you.
          </p>
        </div>

        <div className="reveal mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {placeholders.map((p, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-rule/70 bg-paper"
            >
              {/* Portrait plate */}
              <div className="relative aspect-[4/5] bg-gradient-to-b from-mist to-sky-soft/70">
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-px w-8 bg-dawn transition-all duration-500 group-hover:w-full"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-paper/90 to-transparent" />
                <div className="absolute left-6 top-6 text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  Portrait
                </div>
                <div className="absolute inset-x-6 bottom-6">
                  <div className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-dawn">
                    {p.availability}
                  </div>
                  <div className="mt-2 text-[1.05rem] leading-snug text-ink">
                    Psychologist name to be announced
                  </div>
                  <div className="mt-2 text-[0.85rem] text-ink-2">
                    {p.focus}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.88rem] text-ink-3">
            Individual profiles publish as clinician contracts are signed —
            with AHPRA registration numbers, qualifications and areas of focus.
          </p>
          <Button href="/psychologists/" variant="secondary">
            Meet our psychologists
          </Button>
        </div>
      </Container>
    </Section>
  );
}
