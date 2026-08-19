import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import {
  MessagesSquare,
  Feather,
  Compass,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

type Value = {
  title: string;
  body: string;
  accent: "sky" | "dawn" | "ink" | "mist";
  Icon: LucideIcon;
};

const values: Value[] = [
  {
    title: "Collaborative",
    body: "We agree on goals that matter to you and check in on progress so therapy stays useful.",
    accent: "sky",
    Icon: MessagesSquare,
  },
  {
    title: "Unhurried",
    body: "We move at a pace that feels safe, and you stay in charge of the work throughout.",
    accent: "dawn",
    Icon: Feather,
  },
  {
    title: "Practical",
    body: "You leave with real understanding and with skills you can use in daily life.",
    accent: "ink",
    Icon: Compass,
  },
  {
    title: "Tailored",
    body: "From CBT and ACT through to trauma-focused work, we match the method to the person in front of us.",
    accent: "mist",
    Icon: Sparkles,
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
  mist: "bg-mist text-ink-2",
};

const cardHover = {
  sky: "hover:border-sky/50",
  dawn: "hover:border-dawn/60",
  ink: "hover:border-ink/50",
  mist: "hover:border-ink/40",
};

export function OurApproach() {
  return (
    <Section
      tone="mist"
      className="relative overflow-hidden py-24 md:py-32"
    >
      {/* Ambient sky wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[420px] w-[520px] opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(83,153,254,0.18), rgba(83,153,254,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              Our approach to{" "}
              <span className="serif-italic text-sky-deep">therapy.</span>
            </h2>
          </div>
          <p className="reveal lg:col-span-7 text-[1.02rem] leading-relaxed text-ink-2">
            We practise evidence-based psychology, which means the approaches
            we use are drawn from research and adapted to you rather than
            applied from a script. Depending on what you are working through,
            that might involve cognitive behavioural therapy, acceptance and
            commitment therapy, or trauma-focused approaches such as EMDR.
            What stays constant is the way we work.
          </p>
        </div>

        <div className="reveal mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 md:mt-16">
          {values.map(({ title, body, accent, Icon }) => (
            <div
              key={title}
              className={`group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper p-8 min-h-[280px] transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] ${cardHover[accent]}`}
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </div>
              <h3 className="mt-8 text-[1.4rem] md:text-[1.5rem] font-medium tracking-tight text-ink">
                {title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                {body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
