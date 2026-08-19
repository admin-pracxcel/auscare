import type { Metadata } from "next";
import { FeesHero } from "@/components/fees/fees-hero";
import { FundingOptions } from "@/components/fees/funding-options";
import { HowToClaim } from "@/components/fees/how-to-claim";
import { CostsBlock } from "@/components/fees/costs-block";
import { FeesFaq } from "@/components/fees/fees-faq";
import { FeesCta } from "@/components/fees/fees-cta";

export const metadata: Metadata = {
  title: "Medicare Psychologist Berwick | Fees, Rebates & NDIS | AusCare",
  description:
    "Understand your options for funding psychology at AusCare in Berwick, including Medicare rebates with a Mental Health Care Plan, NDIS and private appointments.",
};

export default function FeesPage() {
  return (
    <>
      <FeesHero />
      <FundingOptions />
      <HowToClaim />
      <CostsBlock />
      <FeesFaq />
      <FeesCta />
    </>
  );
}
