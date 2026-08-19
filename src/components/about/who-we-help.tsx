import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

const audiences = [
  {
    label: "For adults",
    title: "Adults.",
    body: "Anxiety, depression, trauma, stress, relationships and life change.",
    tone: "sky" as const,
  },
  {
    label: "For teenagers",
    title: "Teenagers.",
    body: "A safe, relatable space for young people.",
    tone: "dawn" as const,
  },
  {
    label: "For children",
    title: "Children.",
    body: "Warm, family-centred support.",
    tone: "mist" as const,
  },
];

const cardStyles = {
  sky: {
    chip: "bg-sky-soft text-sky-deep",
  },
  dawn: {
    chip: "bg-dawn-soft text-dawn",
  },
  mist: {
    chip: "bg-mist text-ink-2",
  },
};

export function WhoWeHelp() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              Who we{" "}
              <span className="serif-italic text-sky-deep">help.</span>
            </h2>
          </div>
          <p className="reveal lg:col-span-7 text-[1.02rem] leading-relaxed text-ink-2">
            We support adults and young people across a broad range of
            concerns, from everyday stress and relationship difficulties
            through to anxiety, depression and the effects of trauma. We
            also provide psychological assessments for questions about
            attention, learning and development. Whatever you are working
            through, we will help you find the right starting point.
          </p>
        </div>

        <div className="reveal mt-16 grid gap-6 md:grid-cols-3">
          {audiences.map(({ label, title, body, tone }) => (
            <div
              key={title}
              className="flex flex-col rounded-2xl border border-rule/70 bg-paper p-8 md:p-10 min-h-[280px]"
            >
              <span
                className={`inline-flex self-start rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] ${cardStyles[tone].chip}`}
              >
                {label}
              </span>
              <h3 className="mt-8 display-lg !text-[2.4rem] text-ink leading-none">
                {title}
              </h3>
              <p className="mt-4 text-[1rem] leading-relaxed text-ink-2 max-w-xs">
                {body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
