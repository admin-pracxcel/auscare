import type { ReactNode } from "react";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { site } from "@/lib/site";

export function ArticleProse({ children }: { children: ReactNode }) {
  return (
    <Section tone="paper" className="relative pt-16 pb-0 md:pt-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 top-40 h-[420px] w-[420px] rounded-full opacity-50"
        style={{
          background:
            "radial-gradient(closest-side, rgba(163,199,255,0.20), rgba(163,199,255,0) 70%)",
        }}
      />

      <Container size="wide" className="relative">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
            <span
              aria-hidden
              className="inline-block h-px w-12 bg-dawn"
            />
            <span>By the {site.short} psychologists</span>
          </div>

          <article
            className={[
              "mt-8 text-ink-2",
              // Lede — first paragraph
              "[&>p:first-of-type]:text-[1.25rem] md:[&>p:first-of-type]:text-[1.35rem]",
              "[&>p:first-of-type]:leading-[1.55] [&>p:first-of-type]:text-ink",
              "[&>p:first-of-type]:font-serif [&>p:first-of-type]:font-medium",
              "[&>p:first-of-type]:tracking-tight",
              // Body paragraphs
              "[&_p]:text-[1.05rem] md:[&_p]:text-[1.08rem] [&_p]:leading-[1.75]",
              "[&_p]:mt-6 [&_p:first-child]:mt-0",
              // H2 with dawn accent bar above
              "[&_h2]:relative [&_h2]:mt-16 [&_h2]:pt-10 [&_h2]:mb-6",
              "[&_h2]:text-ink [&_h2]:font-serif [&_h2]:font-medium",
              "[&_h2]:text-[1.7rem] md:[&_h2]:text-[2rem]",
              "[&_h2]:leading-[1.15] [&_h2]:tracking-tight [&_h2]:text-balance",
              "[&_h2]:before:content-[''] [&_h2]:before:absolute [&_h2]:before:top-0",
              "[&_h2]:before:left-0 [&_h2]:before:h-px [&_h2]:before:w-14",
              "[&_h2]:before:bg-dawn",
              // Links
              "[&_a]:text-sky-deep [&_a]:underline [&_a]:underline-offset-4",
              "[&_a]:decoration-sky-deep/40 [&_a:hover]:text-ink",
              "[&_a:hover]:decoration-ink",
              // Lists
              "[&_ul]:mt-6 [&_ul]:space-y-3 [&_ul]:pl-0",
              "[&_ul>li]:relative [&_ul>li]:pl-6 [&_ul>li]:text-[1.05rem]",
              "[&_ul>li]:leading-[1.7]",
              "[&_ul>li]:before:content-[''] [&_ul>li]:before:absolute",
              "[&_ul>li]:before:left-0 [&_ul>li]:before:top-[0.7rem]",
              "[&_ul>li]:before:h-1.5 [&_ul>li]:before:w-1.5",
              "[&_ul>li]:before:rounded-full [&_ul>li]:before:bg-dawn",
              // Strong
              "[&_strong]:text-ink [&_strong]:font-medium",
            ].join(" ")}
          >
            {children}
          </article>
        </div>
      </Container>
    </Section>
  );
}
