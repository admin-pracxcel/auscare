import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { ArrowUpRight } from "lucide-react";

const assessments = [
  {
    label: "ADHD",
    body: "A comprehensive assessment for attention, focus, impulsivity and organisation.",
    href: "/assessments/adhd-assessment/",
  },
  {
    label: "Autism",
    body: "A careful, respectful assessment of social communication, patterns of behaviour and sensory experiences.",
    href: "/assessments/autism-assessment/",
  },
  {
    label: "Cognitive",
    body: "Assessment of intellectual and learning abilities, to understand strengths and support needs.",
    href: "/assessments/cognitive-assessment/",
  },
];

export function AssessmentsFeature() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-20 h-[420px] w-[520px] opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.16), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-end">
          <div className="reveal lg:col-span-7">
            <h2 className="display-lg text-ink text-balance">
              Psychological{" "}
              <span className="serif-italic text-sky-deep">assessments.</span>
            </h2>
          </div>
          <div className="reveal lg:col-span-5 lg:flex lg:justify-end">
            <Button href="/assessments/" showArrow>
              Explore all assessments
            </Button>
          </div>
        </div>

        <div className="reveal mt-16 border-t border-ink/15">
          {assessments.map(({ label, body, href }) => (
            <Link
              key={label}
              href={href}
              className="group grid grid-cols-12 items-center gap-6 border-b border-ink/15 py-8 md:py-10"
            >
              <div className="col-span-12 md:col-span-4">
                <div className="display-lg text-ink !text-[2rem] md:!text-[2.4rem] leading-none transition-colors duration-300 group-hover:text-sky-deep">
                  {label}
                  <span className="text-dawn">.</span>
                </div>
                <div className="mt-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  Assessment
                </div>
              </div>
              <p className="col-span-12 md:col-span-7 text-[1rem] leading-relaxed text-ink-2">
                {body}
              </p>
              <div className="col-span-12 md:col-span-1 flex md:justify-end">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink-2 transition-all duration-300 group-hover:border-sky-deep group-hover:bg-sky-deep group-hover:text-paper">
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
