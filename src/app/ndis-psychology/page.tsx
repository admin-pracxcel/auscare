import type { Metadata } from "next";
import { NdisHero } from "@/components/ndis/ndis-hero";
import { HowWeSupport } from "@/components/ndis/how-we-support";
import { NdisGettingStarted } from "@/components/ndis/ndis-getting-started";
import { NdisAssessments } from "@/components/ndis/ndis-assessments";
import { NdisCta } from "@/components/ndis/ndis-cta";

export const metadata: Metadata = {
  title: "NDIS Psychologist Berwick | AusCare Psychology",
  description:
    "AusCare Psychology welcomes NDIS participants in Berwick and by telehealth. Learn how we support your goals and how to get started with your plan.",
};

export default function NdisPage() {
  return (
    <>
      <NdisHero />
      <HowWeSupport />
      <NdisGettingStarted />
      <NdisAssessments />
      <NdisCta />
    </>
  );
}
