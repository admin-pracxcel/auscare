import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import { site } from "@/lib/site";

export function ResourcesHero() {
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

      <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-20">
        <div className="mx-auto max-w-3xl">
          <div className="reveal text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
            Resources
          </div>
          <h1 className="reveal mt-6 display-2xl text-ink text-balance">
            Psychology resources and{" "}
            <span className="serif-italic text-sky-deep">articles.</span>
          </h1>

          <Horizon tone="dawn" className="reveal mt-10" width="6rem" />

          <p className="reveal mt-6 text-[1.05rem] leading-relaxed text-ink-2">
            Understanding what you are going through is often the first step
            toward feeling better, so our psychologists share clear, practical
            articles on the things people most often ask us about. There is no
            jargon and no lecturing here, just useful, down-to-earth
            information you can actually use. Browse the articles below, and
            whenever you are ready to talk to someone, we are here.
          </p>

          <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button href="#articles" size="lg" variant="secondary">
              Browse the articles
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
