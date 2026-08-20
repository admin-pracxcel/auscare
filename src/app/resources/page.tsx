import type { Metadata } from "next";
import { ResourcesHero } from "@/components/resources/resources-hero";
import { ResourcesList } from "@/components/resources/resources-list";
import { AudienceCta } from "@/components/audience/audience-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Psychology Resources & Articles | AusCare Psychology",
  description:
    "Practical, easy-to-read articles from our psychologists on anxiety, depression, ADHD, assessments and getting support. Written for real life in Berwick and beyond.",
};

export default function ResourcesPage() {
  return (
    <>
      <ResourcesHero />
      <ResourcesList />

      <AudienceCta
        heading="Prefer to talk"
        emphasis="it through?"
        intro="Reading only takes you so far. When you are ready to talk to a psychologist, we are here."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
