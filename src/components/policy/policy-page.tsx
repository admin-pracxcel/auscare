import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { ArrowUpRight } from "lucide-react";

const otherPolicies = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Feedback and Complaints", href: "/complaints/" },
  { label: "Website Terms of Use", href: "/terms/" },
];

export function PolicyPage({
  eyebrow,
  title,
  emphasis,
  intro,
  slug,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  intro: string;
  slug: string;
}) {
  const others = otherPolicies.filter((p) => p.href !== slug);

  return (
    <>
      <section className="relative overflow-hidden bg-paper">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-60"
          style={{
            background:
              "radial-gradient(closest-side, rgba(255,147,87,0.14), rgba(255,147,87,0) 70%)",
          }}
        />

        <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-20">
          <div className="mx-auto max-w-3xl">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
              {eyebrow}
            </div>
            <h1 className="mt-6 display-xl text-ink text-balance">
              {title}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h1>
            <Horizon tone="dawn" className="mt-8 w-16" />
            <div className="mt-10 space-y-6 text-[1.05rem] leading-relaxed text-ink-2">
              <p>{intro}</p>
            </div>
          </div>
        </Container>
      </section>

      <Section tone="mist" className="py-16 md:py-20">
        <Container size="wide">
          <div className="mx-auto max-w-3xl grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div>
              <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dawn">
                Questions?
              </div>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink-2">
                If you have a question about how we handle your information,
                would like to make a complaint, or need something else
                explained, please get in touch.
              </p>
            </div>
            <Link
              href="/contact/"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-paper px-5 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-sky-deep hover:text-sky-deep"
            >
              <span>Contact us</span>
              <ArrowUpRight
                className="h-4 w-4"
                strokeWidth={1.75}
                aria-hidden
              />
            </Link>
          </div>
        </Container>
      </Section>

      <Section tone="paper" className="py-16 md:py-20 border-t border-rule/60">
        <Container size="wide">
          <div className="mx-auto max-w-3xl">
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
              Related policies
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {others.map((p) => (
                <li key={p.href}>
                  <Link
                    href={p.href}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-rule/70 bg-paper px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(10,29,58,0.30)]"
                  >
                    <span className="text-[0.98rem] font-medium text-ink">
                      {p.label}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>
    </>
  );
}
