import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { CircleDollarSign, ClipboardList } from "lucide-react";

const blocks = [
  {
    title: "What it costs",
    body: "We keep our fees clear and simple, and we confirm the exact fee with you before your first appointment, so there are never any surprises. We are always happy to talk through costs and rebates when you enquire, so you know exactly where you stand before you book.",
    Icon: CircleDollarSign,
    accent: "sky" as const,
  },
  {
    title: "Assessment fees",
    body: "Fees for assessments such as ADHD, autism and cognitive assessments differ from standard sessions, because of the time and reporting involved. We confirm the full cost before any assessment begins. You can also ask us when you enquire.",
    Icon: ClipboardList,
    accent: "dawn" as const,
  },
];

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
};

export function CostsBlock() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            No{" "}
            <span className="serif-italic text-sky-deep">surprises,</span>{" "}
            no hidden fees.
          </h2>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-ink-2">
            You will know exactly what your session or assessment costs
            before you commit to anything.
          </p>
        </div>

        <div className="reveal mt-14 grid gap-6 md:mt-16 md:grid-cols-2">
          {blocks.map(({ title, body, Icon, accent }) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl border border-rule/70 bg-paper p-8 md:p-10"
            >
              <div
                className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
              </div>
              <h3 className="mt-8 text-[1.4rem] md:text-[1.6rem] font-medium tracking-tight text-ink leading-tight">
                {title}
              </h3>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-2">
                {body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
