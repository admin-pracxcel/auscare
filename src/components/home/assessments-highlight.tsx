import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { ArrowUpRight } from "lucide-react";

const assessments = [
  {
    label: "ADHD",
    href: "/assessments/adhd-assessment/",
    focuses: ["Attention", "Focus", "Impulsivity", "Organisation"],
  },
  {
    label: "Autism",
    href: "/assessments/autism-assessment/",
    focuses: [
      "Social communication",
      "Patterns of behaviour",
      "Sensory experiences",
    ],
  },
  {
    label: "Cognitive",
    href: "/assessments/cognitive-assessment/",
    focuses: [
      "Intellectual ability",
      "Learning needs",
      "Strengths & support",
    ],
  },
];

export function AssessmentsHighlight() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Ambient dawn wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-20 h-[420px] w-[520px] opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.20), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        {/* Two-column editorial header */}
        <div className="reveal grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display-lg text-ink">
              Assessments that give you{" "}
              <span className="serif-italic text-sky-deep">clear answers.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[1.02rem] leading-relaxed text-ink-2">
            Sometimes the most helpful thing is a clear answer. Our
            psychologists provide structured assessments for children,
            teenagers and adults, with a practical written report you can
            actually use.
          </p>
        </div>

        {/* Three assessment types as editorial rows */}
        <div className="reveal mt-16 border-t border-ink/15">
          {assessments.map(({ label, href, focuses }) => (
            <Link
              key={label}
              href={href}
              className="group grid grid-cols-12 items-center gap-6 border-b border-ink/15 py-8 md:py-10"
            >
              <div className="col-span-12 md:col-span-4">
                <div className="display-lg text-ink !text-[2.25rem] md:!text-[2.5rem] leading-none transition-colors duration-300 group-hover:text-sky-deep">
                  {label}
                  <span className="text-dawn">.</span>
                </div>
                <div className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  Assessment
                </div>
              </div>
              <ul className="col-span-12 md:col-span-7 flex flex-wrap gap-x-6 gap-y-2 text-[0.98rem] text-ink-2">
                {focuses.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span
                      aria-hidden
                      className="h-1 w-1 rounded-full bg-dawn/70"
                    />
                    {f}
                  </li>
                ))}
              </ul>
              <div className="col-span-12 md:col-span-1 flex md:justify-end">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink-2 transition-all duration-300 group-hover:border-sky-deep group-hover:bg-sky-deep group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-md text-[0.95rem] leading-relaxed text-ink-2">
            We explain everything in plain language and tell you what is
            involved before you begin.
          </p>
          <Button href="/assessments/" showArrow>
            Explore our assessments
          </Button>
        </div>
      </Container>
    </Section>
  );
}
