import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Eyebrow } from "@/components/primitives/eyebrow";
import {
  Waves,
  CloudDrizzle,
  Sunrise,
  Focus,
  MessagesSquare,
  MonitorSmartphone,
  ArrowUpRight,
} from "lucide-react";

const starts = [
  {
    title: "Anxiety & worry",
    body: "Help for constant worry, panic and social anxiety.",
    href: "/services/anxiety-therapy/",
    Icon: Waves,
  },
  {
    title: "Depression & low mood",
    body: "Support when things have felt heavy or flat.",
    href: "/services/depression-counselling/",
    Icon: CloudDrizzle,
  },
  {
    title: "Trauma & EMDR",
    body: "Gentle work for the effects of difficult experiences.",
    href: "/services/trauma-therapy/",
    Icon: Sunrise,
  },
  {
    title: "ADHD assessment",
    body: "Clarity on focus, attention and organisation.",
    href: "/assessments/adhd-assessment/",
    Icon: Focus,
  },
  {
    title: "Counselling",
    body: "A space to talk through stress, change and grief.",
    href: "/services/counselling/",
    Icon: MessagesSquare,
  },
  {
    title: "Telehealth",
    body: "The same care, from wherever you are in Victoria.",
    href: "/services/telehealth-psychology/",
    Icon: MonitorSmartphone,
  },
];

export function WhereToStart() {
  return (
    <Section tone="paper" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <Eyebrow>Where to start</Eyebrow>
            <h2 className="mt-5 display-lg text-ink">
              Whatever brought you here, there is{" "}
              <span className="serif-italic text-sky-deep">a place to begin.</span>
            </h2>
          </div>
          <p className="lg:col-span-6 text-[1.02rem] leading-relaxed text-ink-2 lg:pl-8">
            Choose what fits most. If you are unsure, a short enquiry will
            point you in the right direction — you do not need to have it all
            figured out to start.
          </p>
        </div>

        <ul
          className="reveal mt-16 grid gap-px overflow-hidden rounded-2xl border border-rule/60 bg-rule/60 md:grid-cols-2 lg:grid-cols-3"
          style={{ ["--reveal-delay" as string]: "80ms" }}
        >
          {starts.map(({ title, body, href, Icon }, i) => (
            <li key={href} className="group bg-paper">
              <Link
                href={href}
                className="relative flex h-full flex-col justify-between gap-10 p-8 md:p-10 hover:bg-mist/60 transition-colors duration-300"
              >
                {/* Horizon stub that extends on hover */}
                <span
                  aria-hidden
                  className="absolute left-0 top-0 h-px w-8 bg-dawn transition-all duration-500 group-hover:w-full"
                />
                <div className="flex items-start justify-between">
                  <Icon
                    className="h-6 w-6 text-ink-2"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-ink-3">
                    0{i + 1}
                  </span>
                </div>
                <div>
                  <h3 className="text-[1.22rem] font-medium text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">
                    {body}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-sky-deep">
                    Learn more
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
