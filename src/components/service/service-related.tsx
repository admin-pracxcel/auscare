import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

export type RelatedLink = {
  label: string;
  body: string;
  href: string;
};

export function ServiceRelated({
  heading,
  emphasis,
  items,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  items: RelatedLink[];
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  return (
    <Section
      tone={tone}
      className={`py-24 md:py-32 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            {heading}{" "}
            <span className="serif-italic text-sky-deep">{emphasis}</span>
          </h2>
        </div>

        <ul className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
          {items.map(({ label, body, href }) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-rule/70 bg-paper p-7 md:p-8 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)]"
              >
                <h3 className="text-[1.2rem] md:text-[1.3rem] font-medium text-ink leading-tight">
                  {label}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                  {body}
                </p>
                <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-sky-deep">
                  <span className="border-b border-current pb-0.5">
                    Learn more
                  </span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
