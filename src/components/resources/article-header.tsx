import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { ArrowLeft } from "lucide-react";

export function ArticleHeader({
  title,
  image,
}: {
  title: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-ink text-paper">
      <div className="relative min-h-[68vh] md:min-h-[72vh]">
        <Image
          src={image}
          alt=""
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(10,29,58,0.85) 0%, rgba(10,29,58,0.55) 45%, rgba(10,29,58,0.35) 100%)",
          }}
        />

        <Container
          size="wide"
          className="relative flex min-h-[68vh] md:min-h-[72vh] flex-col justify-between pt-8 pb-14 md:pt-12 md:pb-20"
        >
          <div>
            <Link
              href="/resources/"
              className="group inline-flex items-center gap-2 rounded-full border border-paper/25 bg-paper/10 px-4 py-2 text-[0.85rem] font-medium text-paper backdrop-blur-sm transition-colors hover:border-paper/60 hover:bg-paper/20"
            >
              <ArrowLeft
                className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-0.5"
                strokeWidth={1.75}
                aria-hidden
              />
              Back to resources
            </Link>
          </div>

          <div className="max-w-4xl">
            <h1 className="display-xl text-paper text-balance">{title}</h1>
          </div>
        </Container>
      </div>
    </section>
  );
}
