import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { MapPin, MonitorSmartphone, ArrowUpRight, type LucideIcon } from "lucide-react";

type Format = {
  title: string;
  body: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn";
  href?: string;
  linkLabel?: string;
};

const formats: Format[] = [
  {
    title: "In person in Berwick",
    body: "The routine and privacy of the consulting room.",
    Icon: MapPin,
    accent: "sky",
  },
  {
    title: "Telehealth across Victoria",
    body: "Secure video sessions from wherever you are.",
    Icon: MonitorSmartphone,
    accent: "dawn",
    href: "/services/telehealth-psychology/",
    linkLabel: "How telehealth works",
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
};

const linkStyles = {
  sky: "text-sky-deep",
  dawn: "text-dawn",
};

export function FormatOptions() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            In person or by{" "}
            <span className="serif-italic text-sky-deep">telehealth.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-2">
          {formats.map(({ title, body, Icon, accent, href, linkLabel }) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl border border-rule/70 bg-paper p-8 md:p-10"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </div>
              <h3 className="mt-8 text-[1.4rem] md:text-[1.6rem] font-medium tracking-tight leading-tight text-ink">
                {title}
              </h3>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-2">
                {body}
              </p>
              {href && linkLabel && (
                <Link
                  href={href}
                  className={`mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium ${linkStyles[accent]}`}
                >
                  <span className="border-b border-current pb-0.5">
                    {linkLabel}
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 hover:translate-x-0.5 hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </Link>
              )}
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
