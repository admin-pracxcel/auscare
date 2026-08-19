import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { BadgeCheck, Layers, MonitorSmartphone, type LucideIcon } from "lucide-react";

type Fact = { kicker: string; body: string; Icon: LucideIcon };

const facts: Fact[] = [
  {
    kicker: "Registered",
    body: "All of our clinicians are registered with AHPRA and the Psychology Board of Australia.",
    Icon: BadgeCheck,
  },
  {
    kicker: "Specialised",
    body: "Between them, the team covers a broad range of specialisations.",
    Icon: Layers,
  },
  {
    kicker: "Accessible",
    body: "We offer both in-person appointments in Berwick and telehealth across Victoria.",
    Icon: MonitorSmartphone,
  },
];

export function RegisteredExperienced() {
  return (
    <Section tone="ink" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-3xl">
          <h2 className="display-lg text-paper text-balance">
            Registered, experienced, here for{" "}
            <span className="serif-italic text-dawn">the long term.</span>
          </h2>
        </div>

        <ul className="reveal mt-16 grid gap-px overflow-hidden rounded-2xl bg-paper/15 md:grid-cols-3">
          {facts.map(({ kicker, body, Icon }) => (
            <li
              key={kicker}
              className="group bg-ink p-8 md:p-10 flex flex-col gap-6 min-h-[240px]"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-paper/10 text-dawn transition-colors duration-300 group-hover:bg-dawn group-hover:text-ink">
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </span>
              <div className="mt-auto">
                <span className="block text-[0.7rem] font-medium uppercase tracking-[0.22em] text-dawn">
                  {kicker}
                </span>
                <p className="mt-2 text-[1.05rem] leading-snug text-paper">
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
