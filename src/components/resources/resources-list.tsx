import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";
import { publishedResources } from "@/lib/resources";

export function ResourcesList() {
  const articles = publishedResources();

  return (
    <Section id="articles" tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="reveal max-w-2xl">
          <h2 className="display-lg text-ink text-balance">
            Latest{" "}
            <span className="serif-italic text-sky-deep">articles.</span>
          </h2>
          <p className="mt-6 text-[1rem] leading-relaxed text-ink-2">
            Each article links back to the relevant service or assessment, so
            you can easily take the next step. As the site grows, new
            articles are added here.
          </p>
        </div>

        <ul className="reveal mt-14 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((a) => (
            <li key={a.slug}>
              <Link
                href={`/resources/${a.slug}/`}
                className="group relative flex h-full flex-col overflow-hidden rounded-[20px] border border-rule/70 bg-paper transition-all duration-500 hover:-translate-y-0.5 hover:shadow-[0_24px_60px_-30px_rgba(10,29,58,0.35)] hover:border-sky/50"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10,29,58,0.35), rgba(10,29,58,0) 70%)",
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col p-7 md:p-8">
                  <div className="flex-1">
                    <h3 className="text-[1.15rem] md:text-[1.25rem] font-medium text-ink leading-tight tracking-tight">
                      {a.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">
                      {a.description}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between gap-3">
                    {a.relatedLabel ? (
                      <div className="flex items-center gap-2 text-[0.82rem] text-ink-3">
                        <span
                          aria-hidden
                          className="inline-block h-1.5 w-1.5 rounded-full bg-dawn"
                        />
                        Related to {a.relatedLabel}
                      </div>
                    ) : (
                      <span />
                    )}
                    <span className="inline-flex items-center gap-1 text-[0.9rem] font-medium text-ink group-hover:text-sky-deep transition-colors">
                      Read
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        strokeWidth={1.75}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
