import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Button } from "@/components/primitives/button";

const placeholders = [
  {
    image: "/images/team-plate-1.jpg",
    name: "Firstname Lastname",
    title: "Psychologist",
    focus: "Anxiety · Depression · Trauma",
  },
  {
    image: "/images/team-plate-2.jpg",
    name: "Firstname Lastname",
    title: "Psychologist",
    focus: "ADHD · Assessments · Adults",
  },
  {
    image: "/images/team-plate-3.jpg",
    name: "Firstname Lastname",
    title: "Psychologist",
    focus: "Adolescents · CBT · ACT",
  },
];

export function TeamTeaser() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="display-lg text-ink">
              The people you would be{" "}
              <span className="serif-italic text-sky-deep">working with.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-[1rem] leading-relaxed text-ink-2">
            The most important part of therapy is who you sit down with, so
            we make it easy to choose. Take a moment to meet our
            psychologists and their areas of focus, then book with the
            person who feels like the right fit for you.
          </p>
        </div>

        <div className="reveal mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {placeholders.map((p, i) => (
            <Link
              key={i}
              href="/psychologists/firstname-lastname/"
              className="group relative overflow-hidden rounded-2xl border border-rule/70 bg-paper block transition-shadow duration-500 hover:shadow-[0_20px_50px_-30px_rgba(10,29,58,0.35)]"
            >
              <div className="relative aspect-[4/5] overflow-hidden">
                <Image
                  src={p.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 h-3/5"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(10,29,58,0) 0%, rgba(10,29,58,0.6) 55%, rgba(10,29,58,0.85) 100%)",
                  }}
                />
                <div className="absolute inset-x-6 bottom-6 text-paper">
                  <div className="text-[1.15rem] leading-tight">
                    {p.name}
                  </div>
                  <div className="mt-1 text-[0.78rem] font-medium uppercase tracking-[0.16em] text-dawn">
                    {p.title}
                  </div>
                  <div className="mt-3 text-[0.88rem] text-paper/85">
                    {p.focus}
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="reveal mt-12 flex justify-end">
          <Button href="/psychologists/" variant="secondary">
            Meet our psychologists
          </Button>
        </div>
      </Container>
    </Section>
  );
}
