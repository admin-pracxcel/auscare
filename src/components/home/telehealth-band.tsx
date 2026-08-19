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
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-rule/70 shadow-[0_18px_50px_-24px_rgba(10,29,58,0.30)]">
              <Image
                src="/images/telehealth.webp"
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
