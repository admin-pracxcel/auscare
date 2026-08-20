import Link from "next/link";
import { Container } from "@/components/primitives/container";
import { Button } from "@/components/primitives/button";
import { Horizon } from "@/components/primitives/horizon";
import {
  MapPin,
  Clock,
  Car,
  MonitorSmartphone,
  ArrowUpRight,
} from "lucide-react";
import type { Cta } from "@/components/audience/audience-hero";
import { site } from "@/lib/site";

type PrimaryProps = {
  variant?: "primary";
  nearbyCount: number;
  travelNote?: never;
  telehealthNote?: never;
};

type SatelliteProps = {
  variant: "satellite";
  nearbyCount?: never;
  travelNote: string;
  telehealthNote?: string;
};

type BaseProps = {
  eyebrow: string;
  title: string;
  emphasis: string;
  body: string;
  ctas: Cta[];
  suburb: string;
  region: string;
};

export type LocationHeroProps = BaseProps & (PrimaryProps | SatelliteProps);

export function LocationHero(props: LocationHeroProps) {
  const { eyebrow, title, emphasis, body, ctas, suburb, region } = props;

  const isSatellite = props.variant === "satellite";
  const kicker = isSatellite
    ? "Served from our Berwick clinic"
    : "AusCare Psychology clinic";

  return (
    <section className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full opacity-60"
        style={{
          background:
            "radial-gradient(closest-side, rgba(255,147,87,0.16), rgba(255,147,87,0) 70%)",
        }}
      />

      <Container
        size="wide"
        className="relative pt-16 pb-16 md:pt-24 md:pb-20 lg:pt-28 lg:pb-24"
      >
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16 lg:items-center">
          <div className="lg:col-span-7 lg:pr-6">
            <h1 className="reveal">
              <span className="block text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                {eyebrow}
              </span>
              <span className="mt-6 block display-2xl text-ink text-balance">
                {title}{" "}
                <span className="serif-italic text-sky-deep">{emphasis}</span>
              </span>
            </h1>

            <Horizon tone="dawn" className="reveal mt-10" width="6rem" />

            <p className="reveal mt-6 max-w-xl text-[1.05rem] leading-relaxed text-ink-2">
              {body}
            </p>

            <div className="reveal mt-10 flex flex-col sm:flex-row gap-3">
              {ctas.map((cta, i) => (
                <Button
                  key={cta.href + i}
                  href={cta.href}
                  size="lg"
                  variant={cta.variant ?? (i === 0 ? "primary" : "secondary")}
                  showArrow={i === 0}
                >
                  {cta.label}
                </Button>
              ))}
            </div>
          </div>

          <div className="reveal lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] border border-rule/60 bg-paper shadow-[0_30px_80px_-40px_rgba(10,29,58,0.25)]">
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.12] text-sky-deep"
                style={{
                  backgroundImage:
                    "radial-gradient(currentColor 1px, transparent 1px)",
                  backgroundSize: "18px 18px",
                }}
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -left-24 -bottom-24 h-64 w-64 rounded-full"
                style={{
                  background:
                    "radial-gradient(closest-side, rgba(255,147,87,0.22), rgba(255,147,87,0) 70%)",
                }}
              />

              <div className="relative p-8 md:p-10">
                <div className="flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                  <span
                    aria-hidden
                    className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-dawn-soft text-dawn"
                  >
                    <MapPin className="h-3 w-3" strokeWidth={2} />
                  </span>
                  {kicker}
                </div>

                <div className="mt-6">
                  <div className="display-lg text-ink leading-none">
                    <span className="serif-italic text-sky-deep">{suburb}</span>
                  </div>
                  <div className="mt-2 text-[0.95rem] text-ink-3">{region}</div>
                </div>

                <Horizon tone="dawn" className="my-7 w-14" />

                {isSatellite ? (
                  <SatelliteInfo
                    travelNote={props.travelNote}
                    telehealthNote={
                      props.telehealthNote ?? "Telehealth across Victoria"
                    }
                  />
                ) : (
                  <PrimaryInfo />
                )}

                <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-rule/70 bg-mist/60 px-4 py-3">
                  {isSatellite ? (
                    <div className="text-[0.85rem] text-ink-2">
                      <span className="font-medium text-ink">Bookings</span>{" "}
                      open now
                    </div>
                  ) : (
                    <div className="text-[0.85rem] text-ink-2">
                      <span className="font-medium text-ink">
                        {props.nearbyCount}+
                      </span>{" "}
                      nearby suburbs served
                    </div>
                  )}
                  <Link
                    href={isSatellite ? site.bookingUrl : "/contact/"}
                    className="group inline-flex items-center gap-1 text-[0.85rem] font-medium text-ink hover:text-sky-deep transition-colors"
                  >
                    {isSatellite ? "Book online" : "Get directions"}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function PrimaryInfo() {
  return (
    <ul className="space-y-4 text-[0.98rem] text-ink-2">
      <li className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-soft text-sky-deep">
          <MapPin className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <span>{site.addressLines.join(", ")}</span>
      </li>
      <li className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-dawn-soft text-dawn">
          <Clock className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <span>{site.hours}</span>
      </li>
    </ul>
  );
}

function SatelliteInfo({
  travelNote,
  telehealthNote,
}: {
  travelNote: string;
  telehealthNote: string;
}) {
  return (
    <ul className="space-y-4 text-[0.98rem] text-ink-2">
      <li className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-soft text-sky-deep">
          <Car className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <span>{travelNote}</span>
      </li>
      <li className="flex items-start gap-3">
        <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-dawn-soft text-dawn">
          <MonitorSmartphone className="h-4 w-4" strokeWidth={1.6} />
        </span>
        <span>{telehealthNote}</span>
      </li>
    </ul>
  );
}
