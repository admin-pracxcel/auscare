import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";

export function WhatToExpect() {
  return (
    <Section tone="paper" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16 lg:items-stretch">
          {/* Image side — cinematic tall crop */}
          <div className="reveal relative lg:col-span-6 overflow-hidden rounded-[24px] border border-rule/60 min-h-[420px] lg:min-h-[560px]">
            <Image
              src="/images/interlude-warmth.jpg"
              alt=""
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            {/* Subtle cool wash to bring image into the palette */}
            <div
              aria-hidden
              className="absolute inset-0 mix-blend-multiply"
              style={{
                background:
                  "linear-gradient(180deg, rgba(10,29,58,0.05) 0%, rgba(10,29,58,0.28) 100%)",
              }}
            />
          </div>

          {/* Text side */}
          <div className="reveal lg:col-span-6 lg:pl-6 lg:flex lg:flex-col lg:justify-center">
            <h2 className="display-lg text-ink">
              A conversation at{" "}
              <span className="serif-italic text-sky-deep">your pace.</span>
            </h2>
            <Horizon tone="ink" className="mt-8" width="6rem" />
            <div className="mt-8 space-y-5 text-[1.05rem] leading-relaxed text-ink-2 max-w-xl">
              <p>
                Taking the first step can feel daunting, so here is what to
                expect. To see one of our psychologists with a Medicare rebate,
                you first visit your GP, who can prepare a Mental Health Care
                Plan and referral. You do not need a referral to see us
                privately.
              </p>
              <p>
                Your first session is simply a chance to talk through what has
                brought you in, in a relaxed and confidential setting. There is
                no pressure and no judgement, just a conversation at your pace.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
