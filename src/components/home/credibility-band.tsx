import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";

const facts = [
  {
    kicker: "Registered",
    body: "AHPRA & the Psychology Board of Australia",
  },
  {
    kicker: "Members of",
    body: "Australian professional bodies including the APS",
  },
  {
    kicker: "Delivered",
    body: "In person in Berwick · Telehealth across Victoria",
  },
  {
    kicker: "Funded via",
    body: "Medicare · NDIS · Private appointments",
  },
];

export function CredibilityBand() {
  return (
    <Section tone="ink" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-end">
          <div className="lg:col-span-5">
            <Eyebrow tone="paper">Care you can trust</Eyebrow>
            <h2 className="mt-5 display-lg text-paper">
              A practice built to a{" "}
              <span className="serif-italic text-dawn">higher standard.</span>
            </h2>
          </div>
          <p className="lg:col-span-6 lg:col-start-7 text-[1rem] leading-relaxed text-paper/75">
            No testimonials, no promises, no "best-in-town" claims — just
            registered psychologists doing careful, evidence-based work in a
            way AHPRA is comfortable with, and we would want for our own
            families.
          </p>
        </div>

        <ul className="reveal mt-16 grid gap-px overflow-hidden rounded-2xl bg-paper/15 md:grid-cols-2 lg:grid-cols-4">
          {facts.map((f) => (
            <li
              key={f.kicker}
              className="bg-ink p-8 md:p-10 flex flex-col justify-between gap-8 min-h-[180px]"
            >
              <span className="text-[0.7rem] font-medium uppercase tracking-[0.22em] text-dawn">
                {f.kicker}
              </span>
              <p className="text-[1.05rem] leading-snug text-paper">
                {f.body}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
