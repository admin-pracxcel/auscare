import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { GraduationCap, BadgeCheck, Users } from "lucide-react";

type Rows = {
  qualifications: string;
  registration: string;
  memberships: string;
};

export function Qualifications({ rows }: { rows: Rows }) {
  const items = [
    {
      Icon: GraduationCap,
      kicker: "Qualifications",
      body: rows.qualifications,
    },
    {
      Icon: BadgeCheck,
      kicker: "AHPRA registration",
      body: rows.registration,
    },
    {
      Icon: Users,
      kicker: "Memberships",
      body: rows.memberships,
    },
  ];

  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Qualifications &{" "}
            <span className="serif-italic text-sky-deep">registration.</span>
          </h2>
        </div>

        <ul className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
          {items.map(({ Icon, kicker, body }) => (
            <li
              key={kicker}
              className="flex flex-col rounded-2xl border border-rule/70 bg-paper p-8"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-sky-soft text-sky-deep">
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </span>
              <div className="mt-8">
                <span className="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-dawn">
                  {kicker}
                </span>
                <p className="mt-2 text-[1rem] leading-relaxed text-ink">
                  {body}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
