import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";

export function TelehealthBand() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="reveal lg:col-span-7">
            <h2 className="display-lg text-ink text-balance">
              Prefer to meet from home?{" "}
              <span className="serif-italic text-sky-deep">
                Telehealth across Victoria.
              </span>
            </h2>
            <Horizon tone="dawn" className="mt-8" width="6rem" />
            <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              Getting to a clinic is not always easy. Our secure video
              sessions give you the same evidence-based care as coming in,
              from anywhere in Victoria. Many people mix in-person and online
              sessions depending on the week, and you can switch between them
              whenever it suits.
            </p>
            <div className="mt-9">
              <Button href="/services/telehealth-psychology/" showArrow>
                How telehealth works
              </Button>
            </div>
          </div>

          <div className="reveal lg:col-span-5">
            <TelehealthVisual />
          </div>
        </div>
      </Container>
    </Section>
  );
}

function TelehealthVisual() {
  return (
    <div className="relative">
      {/* Ambient sky glow behind window */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[32px] opacity-70"
        style={{
          background:
            "radial-gradient(60% 60% at 60% 40%, rgba(83,153,254,0.22), rgba(83,153,254,0) 70%)",
        }}
      />
      {/* Video window */}
      <div className="relative overflow-hidden rounded-[20px] border border-rule/70 bg-paper shadow-[0_18px_50px_-24px_rgba(10,29,58,0.35)]">
        <div className="flex items-center gap-2 border-b border-rule/60 px-4 py-3">
          <span className="h-2 w-2 rounded-full bg-rule" />
          <span className="h-2 w-2 rounded-full bg-rule" />
          <span className="h-2 w-2 rounded-full bg-rule" />
          <span className="ml-3 text-[0.68rem] font-medium uppercase tracking-[0.18em] text-ink-3">
            Secure video · Ends 3:45pm
          </span>
        </div>
        <div className="relative aspect-[4/3]">
          <Image
            src="/images/telehealth-scene.jpg"
            alt=""
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover"
          />
          {/* Subtle cool wash */}
          <div
            aria-hidden
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,29,58,0.0) 60%, rgba(10,29,58,0.35) 100%)",
            }}
          />
          {/* Corner label */}
          <div className="absolute left-5 bottom-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-paper">
            In session
          </div>
          {/* Small "connected" indicator */}
          <div className="absolute right-5 top-5 flex items-center gap-2 rounded-full bg-paper/85 px-3 py-1 text-[0.7rem] font-medium text-ink backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Connected
          </div>
        </div>
      </div>
    </div>
  );
}
