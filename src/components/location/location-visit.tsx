import Image from "next/image";
import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Horizon } from "@/components/primitives/horizon";
import { MapPin, Clock, Car, TrainFront, type LucideIcon } from "lucide-react";
import { site } from "@/lib/site";

type Row = {
  label: string;
  value: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink" | "mist";
};

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
  mist: "bg-mist text-ink-2",
};

export function LocationVisit({
  image = "/images/interlude-warmth.jpg",
  parking = "Parking and access details coming soon.",
  transport = "Public transport information coming soon.",
  tone = "mist",
  borderTop = false,
}: {
  image?: string;
  parking?: string;
  transport?: string;
  tone?: "paper" | "mist";
  borderTop?: boolean;
}) {
  const rows: Row[] = [
    {
      label: "Address",
      value: site.addressLines.join(", "),
      Icon: MapPin,
      accent: "sky",
    },
    {
      label: "Hours",
      value: site.hours,
      Icon: Clock,
      accent: "dawn",
    },
    {
      label: "Parking and access",
      value: parking,
      Icon: Car,
      accent: "ink",
    },
    {
      label: "Public transport",
      value: transport,
      Icon: TrainFront,
      accent: "mist",
    },
  ];

  return (
    <Section
      tone={tone}
      className={`py-24 md:py-32 ${borderTop ? "border-t border-rule/60" : ""}`}
    >
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 lg:items-stretch">
          <div className="reveal lg:col-span-5">
            <div className="relative h-full min-h-[360px] overflow-hidden rounded-[24px] border border-rule/60">
              <Image
                src={image}
                alt=""
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-1/2"
                style={{
                  background:
                    "linear-gradient(to top, rgba(10,29,58,0.55), rgba(10,29,58,0) 70%)",
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-paper">
                <div className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-paper/80">
                  Our rooms
                </div>
                <div className="mt-2 font-serif text-[1.4rem] md:text-[1.55rem] leading-tight text-paper">
                  Calm, private, made to help you talk.
                </div>
              </div>
            </div>
          </div>

          <div className="reveal lg:col-span-7">
            <h2 className="display-lg text-ink text-balance">
              Visiting our{" "}
              <span className="serif-italic text-sky-deep">Berwick clinic.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[1rem] leading-relaxed text-ink-2">
              The space you are in makes a difference to how easy it is to
              talk, so we have designed our rooms to feel calm and private
              from the moment you arrive.
            </p>

            <Horizon tone="dawn" className="mt-8 w-14" />

            <ul className="mt-8 divide-y divide-rule/70 rounded-2xl border border-rule/70 bg-paper">
              {rows.map(({ label, value, Icon, accent }) => (
                <li
                  key={label}
                  className="flex items-start gap-4 px-5 py-5 md:px-6"
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                      {label}
                    </span>
                    <span className="mt-1 block text-[0.98rem] leading-snug text-ink break-words">
                      {value}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </Section>
  );
}
