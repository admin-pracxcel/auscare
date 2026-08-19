import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";

const placeholders = [
  {
    image: "/images/team-plate-1.jpg",
    focus: "Anxiety · Depression · Trauma",
    availability: "Coming soon",
  },
  {
    image: "/images/team-plate-2.jpg",
    focus: "ADHD · Assessments · Adults",
    availability: "Coming soon",
  },
  {
    image: "/images/team-plate-3.jpg",
    focus: "Adolescents · CBT · ACT",
    availability: "Coming soon",
  },
];

export function TeamTeaser() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display-lg text-ink">
              The people you would be{" "}
              <span className="serif-italic text-sky-deep">working with.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[1rem] leading-relaxed text-ink-2">
            The most important part of therapy is who you sit down with, so
            we make it easy to choose. Take a moment to meet our
            psychologists and their areas of focus, then book with the
            person who feels like the right fit for you.
          </p>
        </div>

        <div className="reveal mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {placeholders.map((p, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl border border-rule/70 bg-paper"
            >
              {/* Portrait plate — photographic backdrop */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Legibility gradient bottom */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-3/5"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,29,58,0) 0%, rgba(10,29,58,0.6) 55%, rgba(10,29,58,0.85) 100%)",
                  }}
                />
                {/* Availability chip top-right */}
                <div className="absolute right-5 top-5 rounded-full bg-paper/90 backdrop-blur px-3 py-1 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-dawn">
                  {p.availability}
                </div>
                {/* Text overlay */}
                <div className="absolute inset-x-6 bottom-6 text-paper">
                  <div className="text-[1.05rem] leading-snug">
                    Psychologist name to be announced
                  </div>
                  <div className="mt-2 text-[0.85rem] text-paper/80">
                    {p.focus}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.88rem] text-ink-3">
            Individual profiles publish as clinician contracts are signed,
            with AHPRA registration numbers, qualifications and areas of
            focus.
          </p>
          <Button href="/psychologists/" variant="secondary">
            Meet our psychologists
          </Button>
        </div>
      </Container>
    </Section>
  );
}
