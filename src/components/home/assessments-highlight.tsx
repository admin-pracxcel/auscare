import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function AssessmentsHighlight() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Text */}
          <div className="reveal lg:col-span-7">
            <h2 className="display-lg text-ink">
              Assessments that give you{" "}
              <span className="serif-italic text-sky-deep">clear answers.</span>
            </h2>
            <Horizon tone="dawn" className="mt-8 w-24" />
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Sometimes the most helpful thing is a clear answer. Our
              psychologists provide structured ADHD, autism and cognitive
              assessments for children, teenagers and adults, with a
              straightforward process and a practical written report you can
              actually use, whether that is for your own understanding, a
              formal diagnosis, or support at school or work. We explain
              everything in plain language and tell you what is involved
              before you begin.
            </p>
            <div className="mt-9">
              <Button href="/assessments/" showArrow>
                Explore our assessments
              </Button>
            </div>
          </div>

          {/* Visual — real photo */}
          <div className="reveal lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-rule/70 shadow-[0_18px_50px_-24px_rgba(10,29,58,0.30)]">
              <Image
                src="/images/assessments-quiet.jpg"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
