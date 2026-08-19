import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

const services = [
  {
    title: "Anxiety therapy",
    body: "Help for worry, panic, social anxiety and constant tension.",
    href: "/services/anxiety-therapy/",
    image: "/images/concern-anxiety.jpg",
  },
  {
    title: "Depression counselling",
    body: "Support for low mood, loss of motivation and heaviness.",
    href: "/services/depression-counselling/",
    image: "/images/concern-depression.jpg",
  },
  {
    title: "Trauma therapy & EMDR",
    body: "Focused, gentle work for the effects of difficult or frightening experiences.",
    href: "/services/trauma-therapy/",
    image: "/images/concern-trauma.jpg",
  },
  {
    title: "Counselling",
    body: "A supportive space for life stress, change, grief and the things that are hard to say out loud.",
    href: "/services/counselling/",
    image: "/images/concern-counselling.jpg",
  },
  {
    title: "Couples counselling",
    body: "Help for communication, connection and navigating conflict together.",
    href: "/services/couples-counselling/",
    image: "/images/concern-couples.jpg",
  },
  {
    title: "Telehealth psychology",
    body: "The same care as coming in, by secure video from anywhere in Victoria.",
    href: "/services/telehealth-psychology/",
    image: "/images/concern-telehealth.jpg",
  },
];

export function TherapyServices() {
  return (
    <Section tone="paper" className="py-24 md:py-32 border-t border-rule/60">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Therapy and{" "}
            <span className="serif-italic text-sky-deep">counselling.</span>
          </h2>
        </div>

        <ul className="reveal mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, body, href, image }) => (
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
