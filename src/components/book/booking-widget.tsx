import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { CalendarClock, Phone } from "lucide-react";
import { site } from "@/lib/site";

/**
 * Halaxy booking widget slot.
 *
 * When the client confirms Halaxy, replace the placeholder <div> below with the
 * embed snippet from Halaxy (either their <iframe> or their <script> tag).
 *
 * The <script> variant may need to load client-side — see:
 *   https://support.halaxy.com/hc/en-us/articles/360000420656
 *
 * Keep the surrounding <div id="halaxy-embed"> so the site-wide "Book" buttons
 * that point to /book/#enquiry-form or /book/#halaxy-embed continue to anchor
 * correctly.
 */
export function BookingWidget() {
  return (
    <Section
      tone="paper"
      className="relative overflow-hidden py-16 md:py-20 border-t border-rule/60"
      id="halaxy-embed"
    >
      <Container size="wide">
        <div className="mx-auto max-w-4xl">
          {/* PLACEHOLDER — remove this whole block and paste the Halaxy embed here */}
          <div className="relative overflow-hidden rounded-2xl border border-dashed border-ink/25 bg-mist/40 p-10 md:p-14 text-center">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sky-soft text-sky-deep">
              <CalendarClock
                className="h-6 w-6"
                strokeWidth={1.6}
                aria-hidden
              />
            </span>
            <h2 className="mt-6 display-lg text-ink text-balance">
              Online booking will appear{" "}
              <span className="serif-italic text-sky-deep">here.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-md text-[1rem] leading-relaxed text-ink-2">
              Our Halaxy booking system is being finalised. In the meantime,
              give us a call or send an enquiry and we will get you in the
              diary.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={site.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[0.95rem] font-medium text-paper hover:bg-sky-deep transition-colors"
              >
                <Phone className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                Call {site.phoneDisplay}
              </a>
              <Link
                href="/contact/#enquiry-form"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-6 py-3 text-[0.95rem] font-medium text-ink hover:border-ink/60 transition-colors"
              >
                Send an enquiry
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
