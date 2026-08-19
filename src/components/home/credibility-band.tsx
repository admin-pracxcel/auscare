import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

const facts = [
  {
    kicker: "Registered",
    body: "AHPRA and the Psychology Board of Australia",
  },
  {
    kicker: "Members of",
    body: "Professional bodies such as the Australian Psychological Society",
  },
  {
    kicker: "Delivered",
    body: "In person in Berwick and by telehealth across Victoria",
  },
  {
    kicker: "Funded via",
    body: "Medicare, NDIS and private options",
  },
];

export function CredibilityBand() {
  return (
    <Section tone="ink" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-3xl">
          <h2 className="display-lg text-paper">
            Care you can{" "}
            <span className="serif-italic text-dawn">trust.</span>
          </h2>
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
