import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { ArrowUpRight } from "lucide-react";

export function ArticleAuthor({
  name,
  role,
  bio,
  image,
  href,
}: {
  name: string;
  role: string;
  bio: string;
  image: string;
  href?: string;
}) {
  const nameNode = href ? (
    <Link
      href={href}
      className="group/name inline-flex items-center gap-2 text-ink hover:text-sky-deep transition-colors"
    >
      <span>{name}</span>
      <ArrowUpRight
        className="h-4 w-4 transition-transform duration-300 group-hover/name:translate-x-0.5 group-hover/name:-translate-y-0.5"
        strokeWidth={1.75}
        aria-hidden
      />
    </Link>
  ) : (
    <span>{name}</span>
  );

  return (
    <Section
      tone="paper"
      className="relative overflow-hidden py-16 md:py-20"
    >
      <Container size="wide">
        <div className="mx-auto max-w-3xl">
          <div className="relative flex flex-col overflow-hidden rounded-[24px] border border-rule/70 bg-mist/60 p-8 md:p-10">
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 h-56 w-56 rounded-full opacity-70"
              style={{
                background:
                  "radial-gradient(closest-side, rgba(255,147,87,0.18), rgba(255,147,87,0) 70%)",
              }}
            />

            <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:gap-10">
              <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-rule/70 bg-paper md:h-40 md:w-40">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="160px"
                  className="object-cover"
                />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-4 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  <span
                    aria-hidden
                    className="inline-block h-px w-10 bg-dawn"
                  />
                  <span>Written by</span>
                </div>

                <h3 className="mt-4 font-serif font-medium text-balance text-[1.5rem] md:text-[1.65rem] leading-tight tracking-tight">
                  {nameNode}
                </h3>
                <div className="mt-1.5 text-[0.9rem] text-ink-3">{role}</div>
                <p className="mt-5 text-[1rem] leading-relaxed text-ink-2">
                  {bio}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
