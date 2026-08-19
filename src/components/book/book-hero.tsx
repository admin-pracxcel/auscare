import { Container } from "@/components/primitives/container";
import { Horizon } from "@/components/primitives/horizon";

export function BookHero() {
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

      <Container size="wide" className="relative pt-16 pb-12 md:pt-24 md:pb-16 lg:pt-28 lg:pb-20">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="reveal">
            <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
              Book an appointment
            </span>
            <span className="mt-6 block display-2xl text-ink text-balance">
              You are moments away from taking{" "}
              <span className="serif-italic text-sky-deep">the next step.</span>
            </span>
          </h1>

          <Horizon tone="dawn" className="reveal mx-auto mt-10 w-16" />

          <p className="reveal mx-auto mt-8 max-w-2xl text-[1.05rem] leading-relaxed text-ink-2">
            Choose a time that suits you below, and select whether you would
            like to meet in person at our Berwick clinic or by telehealth
            from anywhere in Victoria. If you cannot see a time that works,
            or you would like a hand choosing the right psychologist, send
            us an enquiry and we will sort it out with you.
          </p>
        </div>
      </Container>
    </section>
  );
}
