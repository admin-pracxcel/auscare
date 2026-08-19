import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

type Focus = { label: string; href: string };

export function AreasOfFocus({ areas }: { areas: Focus[] }) {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Areas of{" "}
            <span className="serif-italic text-sky-deep">focus.</span>
          </h2>
        </div>

        <ul className="reveal mt-12 flex flex-wrap gap-3 md:mt-14">
          {areas.map(({ label, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-3 text-[0.98rem] text-ink transition-colors hover:border-sky-deep hover:text-sky-deep"
              >
                <span>{label}</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
