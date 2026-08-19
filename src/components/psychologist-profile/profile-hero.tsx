import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import { site } from "@/lib/site";

export function ProfileHero({
  firstName,
  fullName,
  title,
  image,
  intro,
  quickFacts,
}: {
  firstName: string;
  fullName: string;
  title: string;
  image: string;
  intro: string;
  quickFacts: string[];
}) {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.14), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-20 lg:pt-24 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Image */}
          <div className="reveal lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-rule/60">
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

          {/* Text */}
          <div className="lg:col-span-7 lg:pl-6">
            <h1 className="reveal">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-dawn">
                {title} in Berwick
              </span>
              <span className="mt-5 block display-2xl text-ink text-balance">
                {fullName}
                <span className="text-dawn">.</span>
              </span>
            </h1>

            <Horizon tone="dawn" className="reveal mt-8" width="6rem" />

            <p className="reveal mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              {intro}
            </p>

            <ul className="reveal mt-8 flex flex-wrap gap-2">
              {quickFacts.map((fact) => (
                <li
                  key={fact}
                  className="rounded-full border border-ink/15 bg-paper px-3.5 py-1.5 text-[0.85rem] text-ink-2"
                >
                  {fact}
                </li>
              ))}
            </ul>

            <div className="reveal mt-10">
              <Button href={site.bookingUrl} size="lg" showArrow>
                Book with {firstName}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
