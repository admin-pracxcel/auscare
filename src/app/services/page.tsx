import type { Metadata } from "next";
import { ServicesHero } from "@/components/services/services-hero";
import { TherapyServices } from "@/components/services/therapy-services";
import { AssessmentsFeature } from "@/components/services/assessments-feature";
import { FormatOptions } from "@/components/services/format-options";
import { FundingWays } from "@/components/services/funding-ways";
import { ServicesCta } from "@/components/services/services-cta";

export const metadata: Metadata = {
  title: "Psychology Services Berwick | AusCare Psychology",
  description:
    "Explore psychology services in Berwick, including anxiety, depression, trauma and EMDR, counselling, couples therapy, telehealth and psychological assessments.",
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <TherapyServices />
      <AssessmentsFeature />
      <FormatOptions />
      <FundingWays />
      <ServicesCta />
    </>
  );
}
