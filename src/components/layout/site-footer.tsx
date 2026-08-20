import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "@/components/primitives/logo";
import { Container } from "@/components/primitives/container";
import { Horizon } from "@/components/primitives/horizon";

const columns = [
  {
    heading: "Services",
    links: [
      { label: "All services", href: "/services/" },
      { label: "Anxiety therapy", href: "/services/anxiety-therapy/" },
      { label: "Depression counselling", href: "/services/depression-counselling/" },
      { label: "Trauma therapy & EMDR", href: "/services/trauma-therapy/" },
      { label: "Counselling", href: "/services/counselling/" },
      { label: "Couples counselling", href: "/services/couples-counselling/" },
      { label: "Telehealth psychology", href: "/services/telehealth-psychology/" },
    ],
  },
  {
    heading: "Assessments",
    links: [
      { label: "All assessments", href: "/assessments/" },
      { label: "ADHD assessment", href: "/assessments/adhd-assessment/" },
      { label: "Autism assessment", href: "/assessments/autism-assessment/" },
      { label: "Cognitive assessment", href: "/assessments/cognitive-assessment/" },
    ],
  },
  {
    heading: "Who we help",
    links: [
      { label: "Overview", href: "/who-we-help/" },
      { label: "Adults", href: "/adult-psychology-berwick/" },
      { label: "Teenagers", href: "/teenage-psychologist-berwick/" },
      { label: "Children", href: "/child-psychologist-berwick/" },
    ],
  },
  {
    heading: "Practice",
    links: [
      { label: "About", href: "/about/" },
      { label: "Psychologists", href: "/psychologists/" },
      { label: "Fees & rebates", href: "/medicare-ndis-rebates/" },
      { label: "Mental Health Care Plan", href: "/medicare-mental-health-care-plan/" },
      { label: "NDIS psychology", href: "/ndis-psychology/" },
      { label: "FAQs", href: "/faqs/" },
      { label: "Resources", href: "/resources/" },
      { label: "For GPs & referrers", href: "/for-gps/" },
      { label: "Contact", href: "/contact/" },
      { label: "Privacy", href: "/privacy-policy/" },
      { label: "Complaints", href: "/complaints/" },
      { label: "Terms", href: "/terms/" },
    ],
  },
];

const locations = [
  { label: "Berwick clinic", href: "/locations/berwick/" },
  { label: "Cranbourne", href: "/locations/cranbourne/" },
  { label: "Narre Warren", href: "/locations/narre-warren/" },
];

export function SiteFooter() {
  return (
    <footer className="bg-ink text-paper">
      <Container size="wide" className="pt-20 pb-8">
        {/* Top band */}
        <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
          <div>
            <Logo variant="light" className="mb-6" />
            <p className="max-w-sm text-[0.95rem] leading-relaxed text-paper/70">
              AusCare Psychology is a welcoming psychology clinic in Berwick,
              supporting adults and young people across the City of Casey
              with evidence-based care. We offer appointments in person and
              by telehealth across Victoria, with Medicare, NDIS and private
              options.
            </p>
            <div className="mt-8 space-y-1.5 text-[0.9rem] text-paper/75">
              {site.addressLines.map((line) => (
                <div key={line}>{line}</div>
              ))}
              <div className="pt-2">
                <a
                  href={site.phoneHref}
                  className="text-paper hover:text-dawn transition-colors"
                >
                  {site.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={`mailto:${site.email}`}
                  className="text-paper hover:text-dawn transition-colors"
                >
                  {site.email}
                </a>
              </div>
              <div className="pt-1 text-paper/60">{site.hours}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            {columns.map((col) => (
              <div key={col.heading}>
                <h4 className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-paper/50">
                  {col.heading}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link
                        href={l.href}
                        className="text-[0.92rem] text-paper/80 hover:text-paper transition-colors"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>

                {col.heading === "Who we help" && (
                  <div className="mt-10">
                    <h4 className="mb-5 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-paper/50">
                      Locations
                    </h4>
                    <ul className="space-y-3">
                      {locations.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            className="text-[0.92rem] text-paper/80 hover:text-paper transition-colors"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <Horizon tone="paper" className="mt-16 mb-10 w-full" />

        {/* Acknowledgement of Country */}
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:gap-10">
          <div className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-dawn">
            Acknowledgement of Country
          </div>
          <p className="max-w-2xl text-[0.9rem] leading-relaxed text-paper/75">
            {site.acknowledgement}
          </p>
        </div>

        <Horizon tone="paper" className="mt-10 mb-6 w-full" />

        {/* Compliance row */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="text-[0.8rem] text-paper/55">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="text-[0.78rem] text-paper/50">
            Web Design & Digital Marketing by{" "}
            <a
              href="https://pracxcel.com.au"
              target="_blank"
              rel="nofollow noopener noreferrer"
              className="text-paper/70 hover:text-dawn transition-colors"
            >
              Pracxcel
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
}
