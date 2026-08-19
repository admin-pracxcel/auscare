import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

const starts = [
  {
    title: "Anxiety & worry",
    body: "Help for constant worry, panic and social anxiety.",
    href: "/services/anxiety-therapy/",
    image: "/images/concern-anxiety.jpg",
  },
  {
    title: "Depression & low mood",
    body: "Support when things have felt heavy or flat.",
    href: "/services/depression-counselling/",
    image: "/images/concern-depression.jpg",
  },
  {
    title: "Trauma & EMDR",
    body: "Gentle work for the effects of difficult experiences.",
    href: "/services/trauma-therapy/",
    image: "/images/concern-trauma.jpg",
  },
  {
    title: "ADHD assessment",
    body: "Clarity on focus, attention and organisation.",
    href: "/assessments/adhd-assessment/",
    image: "/images/concern-adhd.jpg",
  },
  {
    title: "Counselling",
    body: "A space to talk through stress, change and grief.",
    href: "/services/counselling/",
    image: "/images/concern-counselling.jpg",
  },
  {
    title: "Telehealth",
    body: "The same care, from wherever you are in Victoria.",
    href: "/services/telehealth-psychology/",
    image: "/images/concern-telehealth.jpg",
  },
];

export function WhereToStart() {
  return (
    <Section tone="paper" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <h2 className="display-lg text-ink">
              Find the right{" "}
              <span className="serif-italic text-sky-deep">starting point.</span>
            </h2>
          </div>
          <p className="lg:col-span-6 text-[1.02rem] leading-relaxed text-ink-2 lg:pl-8">
            Whatever has brought you here, there is a place to begin. Choose
            the area that fits you most below, and if you are not sure which
            is right, that is completely normal. A short enquiry will point
            you in the right direction.
          </p>
        </div>

        <ul
          className="reveal mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          style={{ ["--reveal-delay" as string]: "80ms" }}
        >
          {starts.map(({ title, body, href, image }) => (
            <li key={href}>
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-rule/70 bg-paper transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)]"
              >
                {/* Image */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>

                {/* Text */}
                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <h3 className="text-[1.22rem] font-medium text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-[0.95rem] leading-relaxed text-ink-2">
                    {body}
                  </p>
                  <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.85rem] font-medium text-sky-deep">
                    <span className="border-b border-current pb-0.5">
                      Learn more
                    </span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
