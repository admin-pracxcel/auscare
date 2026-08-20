import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import { site } from "@/lib/site";

export type Concern = {
  title: string;
  body: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink";
  href?: string;
};

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
};

const cardHover = {
  sky: "hover:border-sky/50",
  dawn: "hover:border-dawn/60",
  ink: "hover:border-ink/50",
};

export function LocationConcerns({
  heading,
  emphasis,
  intro,
  concerns,
  followup,
  tone = "paper",
  borderTop = true,
}: {
  heading: string;
  emphasis: string;
  intro?: string;
  concerns: Concern[];
  followup?: string;
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  return (
    <Section
      tone={tone}
      className={`py-24 md:py-32 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              {heading}{" "}
              <span className="serif-italic text-sky-deep">{emphasis}</span>
            </h2>
            {intro && (
              <p className="mt-6 text-[1rem] leading-relaxed text-ink-2 max-w-md">
                {intro}
              </p>
            )}
            <div className="mt-8">
              <Button href={site.bookingUrl} size="lg" showArrow>
                Book an appointment
              </Button>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <ul className="grid gap-4 sm:grid-cols-2 sm:auto-rows-fr">
              {concerns.map(({ title, body, Icon, accent, href }) => {
                const inner = (
                  <>
                    <div className="flex items-start justify-between gap-3">
                      <span
                        className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
                      >
                        <Icon
                          className="h-5 w-5"
                          strokeWidth={1.6}
                          aria-hidden
                        />
                      </span>
                      {href && (
                        <ArrowUpRight
                          className="h-4 w-4 text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          strokeWidth={1.75}
                        />
                      )}
                    </div>
                    <h3 className="mt-6 min-h-[3rem] text-[1.1rem] md:text-[1.15rem] font-medium tracking-tight leading-tight text-ink">
                      {title}
                    </h3>
                    <p className="mt-2 text-[0.94rem] leading-relaxed text-ink-2">
                      {body}
                    </p>
                  </>
                );

                const classes = `group relative flex h-full flex-col rounded-[18px] border border-rule/70 bg-paper p-6 md:p-7 transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] ${cardHover[accent]}`;

                return (
                  <li key={title}>
                    {href ? (
                      <Link href={href} className={classes}>
                        {inner}
                      </Link>
                    ) : (
                      <div className={classes}>{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            {followup && (
              <p className="mt-8 max-w-xl text-[0.98rem] leading-relaxed text-ink-2">
                {followup}
              </p>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}
