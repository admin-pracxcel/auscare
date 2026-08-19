import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

const audiences = [
  {
    chip: "For adults",
    title: "Adults",
    body: "Support across anxiety, depression, trauma, stress, relationships and life change.",
    href: "/adult-psychology-berwick/",
    image: "/images/adult.webp",
    accent: "sky" as const,
  },
  {
    chip: "For teenagers",
    title: "Teenagers",
    body: "A safe, relatable space for young people navigating school, identity, mood and pressure.",
    href: "/teenage-psychologist-berwick/",
    image: "/images/teenager.webp",
    accent: "dawn" as const,
  },
  {
    chip: "For children",
    title: "Children",
    body: "Warm, family-centred support for younger children and their families.",
    href: "/child-psychologist-berwick/",
    image: "/images/children.webp",
    accent: "mist" as const,
  },
];

const chipStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  mist: "bg-mist text-ink-2",
};

export function AudienceCards() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            The people{" "}
            <span className="serif-italic text-sky-deep">we support.</span>
          </h2>
        </div>

        <div className="reveal mt-14 grid gap-6 md:mt-16 md:grid-cols-3">
          {audiences.map(({ chip, title, body, href, image, accent }) => (
            <Link
              key={href}
              href={href}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-rule/70 bg-paper transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="flex flex-1 flex-col p-8">
                <span
                  className={`inline-flex self-start rounded-full px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.18em] ${chipStyles[accent]}`}
                >
                  {chip}
                </span>
                <h3 className="mt-6 display-lg !text-[2rem] text-ink leading-tight">
                  {title}
                  <span className="text-dawn">.</span>
                </h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-2">
                  {body}
                </p>
                <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[0.9rem] font-medium text-sky-deep">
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
          ))}
        </div>
      </Container>
    </Section>
  );
}
