import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export type Cta = { label: string; href: string; variant?: "primary" | "secondary" };

export function AudienceHero({
  eyebrow,
  title,
  emphasis,
  body,
  image,
  ctas,
}: {
  eyebrow: string;
  title: string;
  emphasis: string;
  body: string;
  image: string;
  ctas: Cta[];
}) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.16), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="lg:col-span-7 lg:pr-6">
            <h1 className="reveal">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                {eyebrow}
              </span>
              <span className="mt-6 block display-2xl text-ink text-balance">
                {title}{" "}
                <span className="serif-italic text-sky-deep">{emphasis}</span>
              </span>
            </h1>

            <Horizon tone="dawn" className="reveal mt-10" width="6rem" />

            <p className="reveal mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              {body}
            </p>

            <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
              {ctas.map((cta, i) => (
                <Button
                  key={cta.href + i}
                  href={cta.href}
                  size="lg"
                  variant={cta.variant ?? (i === 0 ? "primary" : "secondary")}
                  showArrow={i === 0}
                >
                  {cta.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="reveal lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] border border-rule/60">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
