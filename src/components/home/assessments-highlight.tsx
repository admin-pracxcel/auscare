import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function AssessmentsHighlight() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Text */}
          <div className="reveal lg:col-span-7">
            <Eyebrow tone="dawn">The assessments cluster</Eyebrow>
            <h2 className="mt-5 display-lg text-ink">
              Assessments that give you{" "}
              <span className="serif-italic text-sky-deep">clear answers.</span>
            </h2>
            <Horizon tone="dawn" className="mt-8 w-24" />
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Questions about attention, learning or development deserve a
              proper answer. Our psychologists provide structured ADHD, autism
              and cognitive assessments for children, teens and adults — with a
              clear process and a practical written report.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button href="/assessments/" showArrow>
                Explore our assessments
              </Button>
              <Button
                href="/assessments/adhd-assessment/"
                variant="ghost"
                size="md"
              >
                ADHD →
              </Button>
              <Button
                href="/assessments/autism-assessment/"
                variant="ghost"
                size="md"
              >
                Autism →
              </Button>
              <Button
                href="/assessments/cognitive-assessment/"
                variant="ghost"
                size="md"
              >
                Cognitive →
              </Button>
            </div>
          </div>

          {/* Visual — a stylised "report card" */}
          <div className="reveal lg:col-span-5">
            <ReportCard />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function ReportCard() {
  return (
    <div className="relative">
      {/* Back paper */}
      <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-rule/70 bg-paper/70" aria-hidden />
      {/* Front card */}
      <div className="relative overflow-hidden rounded-2xl border border-rule/70 bg-paper shadow-[0_10px_40px_-20px_rgba(10,29,58,0.25)]">
        {/* Header strip */}
        <div className="flex items-center justify-between border-b border-rule/60 px-7 py-4">
          <div className="text-[0.68rem] font-medium uppercase tracking-[0.2em] text-ink-3">
            Assessment report · sample
          </div>
          <div className="h-2 w-2 rounded-full bg-dawn" aria-hidden />
        </div>
        {/* Body — layered rules imitating structured findings */}
        <div className="px-7 py-8 space-y-6">
          <div>
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink-3">
              Areas assessed
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "Attention",
                "Executive function",
                "Working memory",
                "Processing speed",
                "Emotional regulation",
              ].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-ink/15 px-3 py-1 text-[0.78rem] text-ink-2"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {[
              { label: "Attention", value: 0.72 },
              { label: "Executive function", value: 0.54 },
              { label: "Working memory", value: 0.83 },
              { label: "Processing speed", value: 0.66 },
            ].map((r) => (
              <div key={r.label}>
                <div className="flex items-center justify-between text-[0.85rem]">
                  <span className="text-ink-2">{r.label}</span>
                  <span className="tabular-nums text-ink-3">—</span>
                </div>
                <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-rule/70">
                  <div
                    className="h-full rounded-full bg-sky"
                    style={{ width: `${r.value * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-rule/60 pt-5">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-ink-3">
              Recommendations
            </div>
            <ul className="mt-3 space-y-1.5 text-[0.9rem] text-ink-2">
              <li>· Practical strategies for focus and organisation</li>
              <li>· Supports for school, study or work</li>
              <li>· Onward pathways as appropriate</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
