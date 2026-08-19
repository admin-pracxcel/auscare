import { Container } from "@/components/primitives/container";
import { Section } from "@/components/primitives/section";
import { Phone, Mail, MapPin, Clock, type LucideIcon } from "lucide-react";
import { site } from "@/lib/site";

type ContactRow = {
  label: string;
  value: string;
  href?: string;
  Icon: LucideIcon;
  accent: "sky" | "dawn" | "ink" | "mist";
};

const badgeStyles = {
  sky: "bg-sky-soft text-sky-deep",
  dawn: "bg-dawn-soft text-dawn",
  ink: "bg-ink text-paper",
  mist: "bg-mist text-ink-2",
};

export function ContactWays() {
  const rows: ContactRow[] = [
    {
      label: "Phone",
      value: site.phoneDisplay,
      href: site.phoneHref,
      Icon: Phone,
      accent: "sky",
    },
    {
      label: "Email",
      value: site.email,
      href: `mailto:${site.email}`,
      Icon: Mail,
      accent: "dawn",
    },
    {
      label: "Address",
      value: site.addressLines.join(", "),
      Icon: MapPin,
      accent: "ink",
    },
    {
      label: "Hours",
      value: site.hours,
      Icon: Clock,
      accent: "mist",
    },
  ];

  return (
    <Section tone="mist" className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="reveal lg:col-span-5">
            <h2 className="display-lg text-ink text-balance">
              Ways to get in{" "}
              <span className="serif-italic text-sky-deep">touch.</span>
            </h2>
            <p className="mt-6 text-[1.02rem] leading-relaxed text-ink-2 max-w-md">
              The quickest way to secure a time is to book online. If you
              would prefer to talk first, call us during clinic hours, or
              send an enquiry through the form and we will get back to you
              promptly.
            </p>
          </div>

          <ul className="reveal lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {rows.map(({ label, value, href, Icon, accent }) => {
              const inner = (
                <>
                  <span
                    className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${badgeStyles[accent]}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.6} aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.7rem] font-medium uppercase tracking-[0.2em] text-ink-3">
                      {label}
                    </span>
                    <span className="mt-1 block text-[1rem] leading-snug text-ink break-words">
                      {value}
                    </span>
                  </span>
                </>
              );
              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      className="group flex items-start gap-4 rounded-2xl border border-rule/70 bg-paper p-5 md:p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-18px_rgba(10,29,58,0.30)]"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-start gap-4 rounded-2xl border border-rule/70 bg-paper p-5 md:p-6">
                      {inner}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
