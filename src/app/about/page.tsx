import type { Metadata } from "next";
import { AboutHero } from "@/components/about/about-hero";
import { WhyWeOpened } from "@/components/about/why-we-opened";
import { OurApproach } from "@/components/about/our-approach";
import { WhatWeValue } from "@/components/about/what-we-value";
import { InclusivityBand } from "@/components/home/inclusivity-band";
import { WhoWeHelp } from "@/components/about/who-we-help";
import { SupportWithinReach } from "@/components/about/support-within-reach";
import { MeetTeamCta } from "@/components/about/meet-team-cta";

export const metadata: Metadata = {
  title: "Psychology Clinic Berwick | About AusCare Psychology",
  description:
    "AusCare Psychology is a welcoming, evidence-based psychology clinic in Berwick supporting adults and young people across Casey. Learn about our approach and values.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <WhyWeOpened />
      <OurApproach />
      <WhatWeValue />
      <InclusivityBand />
      <WhoWeHelp />
      <SupportWithinReach />
      <MeetTeamCta />
    </>
  );
}
