import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import {
  BadgeCheck,
  Award,
  MapPin,
  HeartHandshake,
  type LucideIcon,
} from "lucide-react";

type Fact = { kicker: string; body: string; Icon: LucideIcon };

const facts: Fact[] = [
  {
    kicker: "Registered",
    body: "AHPRA and the Psychology Board of Australia",
    Icon: BadgeCheck,
  },
  {
    kicker: "Members of",
    body: "Professional bodies such as the Australian Psychological Society",
    Icon: Award,
  },
  {
    kicker: "Practising",
    body: "In person in Berwick and by telehealth across Victoria",
    Icon: MapPin,
  },
  {
    kicker: "Funded via",
    body: "Medicare, NDIS and private options",
    Icon: HeartHandshake,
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
          {facts.map(({ kicker, body, Icon }) => (
            <li
              key={kicker}
              className="group bg-ink p-8 md:p-10 flex flex-col gap-6 min-h-[220px]"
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
