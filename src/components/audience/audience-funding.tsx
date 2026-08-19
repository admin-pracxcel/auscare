import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight, ShieldCheck, HeartHandshake, KeyRound } from "lucide-react";

type Variant =
  | { kind: "paragraph"; body: string }
  | { kind: "bullets"; items: string[] };

const bulletIcons = [ShieldCheck, HeartHandshake, KeyRound] as const;
const bulletBadges = [
  "bg-sky-soft text-sky-deep",
  "bg-dawn-soft text-dawn",
  "bg-ink text-paper",
] as const;

export function AudienceFunding({
  heading,
  emphasis,
  variant,
}: {
  heading: string;
  emphasis: string;
  variant: Variant;
}) {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              {heading}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h2>
          </div>

          <div className="reveal lg:col-span-7">
            {variant.kind === "paragraph" ? (
              <>
                <p className="text-[1.05rem] leading-relaxed text-ink-2 max-w-xl">
                  {variant.body}
                </p>
                <div className="mt-8">
                  <Link
                    href="/medicare-ndis-rebates/"
                    className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-sky-deep hover:text-sky-deep"
                  >
                    <span>See fees and rebates</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </>
            ) : (
              <>
                <ul className="grid gap-3">
                  {variant.items.map((item, i) => {
                    const Icon = bulletIcons[i % bulletIcons.length];
                    const badge = bulletBadges[i % bulletBadges.length];
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-4 rounded-2xl border border-rule/70 bg-paper p-5"
                      >
                        <span
                          className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${badge}`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                        </span>
                        <span className="text-[0.98rem] leading-relaxed text-ink-2">
                          {item}
                        </span>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-8">
                  <Link
                    href="/medicare-ndis-rebates/"
                    className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-sky-deep hover:text-sky-deep"
                  >
                    <span>See fees and rebates</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
