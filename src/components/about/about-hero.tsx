import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import { site } from "@/lib/site";

export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      {/* Ambient washes */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.18), rgba(255,147,87,0) 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -left-20 top-40 h-[420px] w-[420px] rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(83,153,254,0.14), rgba(83,153,254,0) 70%)",
        }}
      />

      <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-24 lg:pt-28 lg:pb-32">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          {/* Left: statement */}
          <div className="lg:col-span-7 lg:pr-6">
            <h1 className="reveal">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                Psychology clinic Berwick
              </span>
              <span className="mt-6 block display-2xl text-ink text-balance">
                A modern practice built around{" "}
                <span className="serif-italic text-sky-deep">
                  good, accessible care.
                </span>
              </span>
            </h1>

            <Horizon tone="dawn" className="reveal mt-10" width="6rem" />

            <p className="reveal mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              We believe seeking support is a sign of strength, not weakness.
              AusCare Psychology gives the growing Berwick and Casey
              community a genuinely welcoming place to be met with warmth and
              without judgement, with experienced clinicians and sensible
              availability.
            </p>

            <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
              <Button href="/psychologists/" size="lg" showArrow>
                Meet our psychologists
              </Button>
              <Button href={site.bookingUrl} variant="secondary" size="lg">
                Book an appointment
              </Button>
            </div>
          </div>

          {/* Right: image */}
          <div className="reveal lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] border border-rule/60">
              <Image
                src="/images/about-hero.jpg"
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
