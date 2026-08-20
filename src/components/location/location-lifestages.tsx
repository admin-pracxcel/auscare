import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

export type LifeStage = {
  title: string;
  body: string;
  image: string;
  href: string;
};

export function LocationLifestages({
  heading,
  emphasis,
  intro,
  stages,
  tone = "paper",
  borderTop = true,
}: {
  heading: string;
  emphasis: string;
  intro?: string;
  stages: LifeStage[];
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
          {intro && (
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2">
              {intro}
            </p>
          )}
        </div>

        <div className="reveal mt-14 grid gap-5 md:mt-16 md:grid-cols-3">
          {stages.map(({ title, body, image, href }) => (
            <Link
              key={title}
              href={href}
              className="group relative flex flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)] hover:border-sky/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-col p-6 md:p-7">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-[1.2rem] md:text-[1.3rem] font-medium tracking-tight leading-tight text-ink">
                    {title}
                  </h3>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 text-ink-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.75}
                  />
                </div>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                  {body}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Container>
    </Section>
  );
}
