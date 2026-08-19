import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";

export function AssessmentAudience({
  heading,
  emphasis,
  intro,
  audiences,
  tone = "mist",
  borderTop = false,
}: {
  heading: string;
  emphasis: string;
  intro?: string;
  audiences: string[];
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  return (
    <Section
      tone={tone}
      className={`py-20 md:py-24 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="reveal display-lg text-ink text-balance">
            {heading}{" "}
            <span className="serif-italic text-sky-deep">{emphasis}</span>
          </h2>
          {intro && (
            <p className="reveal mt-6 text-[1rem] leading-relaxed text-ink-2">
              {intro}
            </p>
          )}
          <ul className="reveal mt-10 flex flex-wrap justify-center gap-3">
            {audiences.map((label) => (
              <li
                key={label}
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-paper px-5 py-2.5 text-[0.95rem] font-medium text-ink"
              >
                <span
                  aria-hidden
                  className="inline-block h-1.5 w-1.5 rounded-full bg-dawn"
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
