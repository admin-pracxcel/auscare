export const site = {
  name: "AusCare Psychology",
  short: "AusCare",
  domain: "auscarepsychology.com.au",
  tagline: "Caring, evidence-based psychology in Berwick.",
  hours: "Monday – Friday, 8am – 6pm",
  serviceArea: "Berwick · City of Casey · Telehealth across Victoria",
  // Placeholders — swap when the client confirms
  phoneDisplay: "(03) 0000 0000",
  phoneHref: "tel:+61300000000",
  email: "info@auscarepsychology.com.au",
  addressLines: ["Berwick VIC 3806"],
  bookingUrl: "/book/",
  acknowledgement:
    "AusCare Psychology acknowledges the Traditional Owners of the land on which we work, the Bunurong people of the Kulin Nation, and pays our respects to Elders past and present.",
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: readonly NavItem[];
};

export const primaryNav: readonly NavItem[] = [
  {
    label: "About",
    href: "/about/",
    children: [
      { label: "About the clinic", href: "/about/" },
      { label: "Psychologists", href: "/psychologists/" },
      {
        label: "Who we help",
        href: "/who-we-help/",
        children: [
          { label: "Adults", href: "/adult-psychology-berwick/" },
          { label: "Teenagers", href: "/teenage-psychologist-berwick/" },
          { label: "Children", href: "/child-psychologist-berwick/" },
        ],
      },
      { label: "FAQs", href: "/faqs/" },
      { label: "Resources", href: "/resources/" },
      { label: "For GPs & referrers", href: "/for-gps/" },
    ],
  },
  {
    label: "Services",
    href: "/services/",
    children: [
      { label: "All services", href: "/services/" },
      { label: "Anxiety therapy", href: "/services/anxiety-therapy/" },
      { label: "Depression counselling", href: "/services/depression-counselling/" },
      { label: "Trauma therapy & EMDR", href: "/services/trauma-therapy/" },
      { label: "Counselling", href: "/services/counselling/" },
      { label: "Couples counselling", href: "/services/couples-counselling/" },
      { label: "Telehealth", href: "/services/telehealth-psychology/" },
    ],
  },
  {
    label: "Assessments",
    href: "/assessments/",
    children: [
      { label: "All assessments", href: "/assessments/" },
      { label: "ADHD assessment", href: "/assessments/adhd-assessment/" },
      { label: "Autism assessment", href: "/assessments/autism-assessment/" },
      { label: "Cognitive assessment", href: "/assessments/cognitive-assessment/" },
    ],
  },
  {
    label: "Fees & Rebates",
    href: "/medicare-ndis-rebates/",
    children: [
      { label: "Fees & rebates", href: "/medicare-ndis-rebates/" },
      { label: "Mental Health Care Plan", href: "/medicare-mental-health-care-plan/" },
      { label: "NDIS psychology", href: "/ndis-psychology/" },
    ],
  },
  { label: "Contact", href: "/contact/" },
];
