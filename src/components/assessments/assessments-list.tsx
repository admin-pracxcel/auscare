import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

const assessments = [
  {
    title: "ADHD assessment",
    body: "For attention, focus, impulsivity and organisation, for children, adolescents or adults.",
    href: "/assessments/adhd-assessment/",
    image: "/images/concern-adhd.jpg",
  },
  {
    title: "Autism assessment",
    body: "A careful, respectful assessment of social communication, patterns of behaviour and sensory experiences.",
    href: "/assessments/autism-assessment/",
    image: "/images/team-plate-1.jpg",
  },
  {
    title: "Cognitive assessment",
    body: "Assessment of intellectual and learning abilities, to understand strengths, challenges and support needs.",
    href: "/assessments/cognitive-assessment/",
    image: "/images/assessments-quiet.jpg",
  },
];

export function AssessmentsList() {
  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Assessments{" "}
            <span className="serif-italic text-sky-deep">we offer.</span>
          </h2>
        </div>

        <ul className="reveal mt-16 grid gap-6 md:grid-cols-3">
          {assessments.map(({ title, body, href, image }) => (
            <li key={href}>
              <Link
                href={href}
                className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-rule/70 bg-paper transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)]"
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
