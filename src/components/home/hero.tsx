import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Horizon } from "@/components/primitives/horizon";
import { Button } from "@/components/primitives/button";
import { GlobalTrustBar } from "@/components/layout/global-trust-bar";
import { Phone, Clock, MonitorSmartphone } from "lucide-react";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <>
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
              "radial-gradient(closest-side, rgba(83,153,254,0.18), rgba(83,153,254,0) 70%)",
          }}
        />

        <Container size="wide" className="relative pt-10 pb-16 md:pt-16 md:pb-20 lg:pt-20 lg:pb-28">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: statement */}
            <div className="lg:col-span-7 lg:pr-6">
              <h1 className="reveal">
                <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  Psychologist Berwick
                </span>
                <span className="mt-6 block display-2xl text-ink text-balance">
                  Caring, evidence-based support to help you feel like{" "}
                  <span className="serif-italic text-sky-deep">yourself</span>{" "}
                  again.
                </span>
              </h1>

              <Horizon tone="dawn" className="reveal mt-10" width="6rem" />

              <p className="reveal mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
                Finding a psychologist in Berwick you feel comfortable with
                should be simple, especially once you have taken the hardest
                step of deciding to reach out. AusCare Psychology is a warm,
                welcoming clinic offering practical, evidence-based support
                for adults and young people across anxiety, depression,
                trauma, stress and much more. You can see us in person in
                Berwick or by telehealth anywhere in Victoria, and because we
                are a new clinic with genuine availability, you are unlikely
                to wait weeks for a first appointment.
              </p>

              <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
                <Button href={site.bookingUrl} size="lg" showArrow>
                  Book an appointment
                </Button>
                <Button href="/contact/" variant="secondary" size="lg">
                  Enquire about availability
                </Button>
              </div>

            </div>

            {/* Right: brand-signature panel with real photo */}
            <div className="lg:col-span-5">
              <HeroPanel />
            </div>
          </div>
        </Container>
      </section>

      <GlobalTrustBar tone="paper" />
    </>
  );
}

function HeroPanel() {
  return (
    <div className="reveal relative isolate overflow-hidden rounded-[28px] border border-rule/60 h-full min-h-[440px] lg:min-h-[540px]">
      {/* Background photo */}
      <Image
        src="/images/hero-dawn.jpg"
        alt=""
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        priority
        className="object-cover object-center"
      />
      {/* Cool wash to tie into palette + text legibility */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,29,58,0.05) 0%, rgba(10,29,58,0.10) 40%, rgba(10,29,58,0.55) 100%)",
        }}
      />

      {/* Ghost wordmark */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-[10%] text-center text-[9vw] lg:text-[5.2rem] font-medium leading-none tracking-tight text-paper/15 select-none"
      >
        AusCare
      </div>

      {/* Content overlay */}
      <div className="relative flex h-full flex-col justify-end p-8 md:p-10 text-paper">
        <ul className="grid gap-3 text-[0.95rem] text-paper/90">
          <li className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 text-paper/70" strokeWidth={1.75} />
            <span>{site.hours}</span>
          </li>
          <li className="flex items-start gap-3">
            <MonitorSmartphone
              className="mt-0.5 h-4 w-4 text-paper/70"
              strokeWidth={1.75}
            />
            <span>In person in Berwick · Telehealth across Victoria</span>
          </li>
          <li className="flex items-start gap-3">
            <Phone className="mt-0.5 h-4 w-4 text-paper/70" strokeWidth={1.75} />
            <a
              href={site.phoneHref}
              className="text-paper hover:text-dawn transition-colors"
            >
              {site.phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
