import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { GlobalTrustBar } from "@/components/layout/global-trust-bar";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <>
      <section className="relative isolate overflow-hidden -mt-16 md:-mt-20 flex min-h-[92vh] items-end text-paper">
        {/* Full-bleed background video */}
        <video
          className="absolute inset-0 -z-20 h-full w-full object-cover"
          src="/hero-video.webm"
          poster="/images/hero-dawn.jpg"
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden
        />
        {/* Legibility layers — uniform tint + bottom-weighted gradient */}
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-ink/35"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,29,58,0.35) 0%, rgba(10,29,58,0.10) 35%, rgba(10,29,58,0.30) 60%, rgba(10,29,58,0.75) 100%)",
          }}
        />

        <Container size="wide" className="relative w-full pb-16 md:pb-24 pt-32 md:pt-40">
          <div className="max-w-4xl">
            <h1 className="reveal">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.22em] text-paper/85">
                Psychologist Berwick
              </span>
              <span className="mt-6 block display-2xl text-paper text-balance">
                Caring, evidence-based support to help you feel like{" "}
                <span className="serif-italic text-dawn">yourself</span> again.
              </span>
            </h1>

            <p className="reveal mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-paper/85">
              Finding a psychologist in Berwick you feel comfortable with
              should be simple, especially once you have taken the hardest
              step of deciding to reach out. AusCare Psychology is a warm,
              welcoming clinic offering practical, evidence-based support for
              adults and young people across anxiety, depression, trauma,
              stress and much more.
            </p>

            <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
              <Button href={site.bookingUrl} variant="onInk" size="lg" showArrow>
                Book an appointment
              </Button>
              <Button href="/contact/" variant="secondaryLight" size="lg">
                Enquire about availability
              </Button>
            </div>
          </div>
        </Container>
      </section>

      <GlobalTrustBar tone="paper" />
    </>
  );
}
