import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

export function AvailabilityFunding({
  firstName,
  availability,
}: {
  firstName: string;
  availability: string;
}) {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              Availability &{" "}
              <span className="serif-italic text-sky-deep">funding.</span>
            </h2>
          </div>

          <div className="reveal lg:col-span-7">
            <p className="text-[1.05rem] leading-relaxed text-ink-2 max-w-xl">
              {firstName} is available {availability}. You can fund your
              sessions privately, through a Mental Health Care Plan for a
              Medicare rebate, or via the NDIS where eligible.
            </p>
            <div className="mt-8">
              <Link
                href="/medicare-ndis-rebates/"
                className="group inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:border-sky-deep hover:text-sky-deep"
              >
                <span>See fees and rebates</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
