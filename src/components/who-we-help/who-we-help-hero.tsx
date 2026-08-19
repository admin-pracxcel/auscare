import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import { site } from "@/lib/site";

export function WhoWeHelpHero() {
  return (
    <section className="relative overflow-hidden bg-paper">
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
        className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[520px] rounded-full opacity-70"
        style={{
          background:
            "radial-gradient(closest-side, rgba(83,153,254,0.16), rgba(83,153,254,0) 70%)",
        }}
      />

      <Container size="wide" className="relative pt-16 pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="reveal">
            <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
              Who we help
            </span>
            <span className="mt-6 block display-2xl text-ink text-balance">
              Children, teenagers and adults in{" "}
              <span className="serif-italic text-sky-deep">Berwick.</span>
            </span>
          </h1>

          <Horizon tone="dawn" className="reveal mx-auto mt-10 w-16" />

          <p className="reveal mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
            Good psychological support looks a little different at each
            stage of life, so we match our care to the person in front of
            us. Whether you are seeking help for yourself, your teenager or
            your child, our psychologists tailor their approach to suit the
            age, the situation and the goals. Find the right starting point
            for your family below.
          </p>

          <div className="reveal mt-10 flex flex-col sm:flex-row gap-3 justify-center">
            <Button href={site.bookingUrl} size="lg" showArrow>
              Book an appointment
            </Button>
            <Button href="/contact/" variant="secondary" size="lg">
              Enquire and we will match you
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
