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

export const primaryNav = [
  { label: "About", href: "/about/" },
  { label: "Psychologists", href: "/psychologists/" },
  { label: "Services", href: "/services/" },
  { label: "Assessments", href: "/assessments/" },
  { label: "Fees & Rebates", href: "/medicare-ndis-rebates/" },
  { label: "Contact", href: "/contact/" },
] as const;

export const globalTrust = [
  "Registered psychologists",
  "Medicare rebates",
  "NDIS welcome",
  "Telehealth across Victoria",
  "Appointments available now",
] as const;
