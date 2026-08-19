import { Hero } from "@/components/home/hero";
import { WhereToStart } from "@/components/home/where-to-start";
import { AssessmentsHighlight } from "@/components/home/assessments-highlight";
import { HowItWorks } from "@/components/home/how-it-works";
import { WhatToExpect } from "@/components/home/what-to-expect";
import { WhyChoose } from "@/components/home/why-choose";
import { FundingSnapshot } from "@/components/home/funding-snapshot";
import { TelehealthBand } from "@/components/home/telehealth-band";
import { TeamTeaser } from "@/components/home/team-teaser";
import { InclusivityBand } from "@/components/home/inclusivity-band";
import { CredibilityBand } from "@/components/home/credibility-band";
import { HomeFaq } from "@/components/home/home-faq";
import { CtaBand } from "@/components/home/cta-band";

export default function Home() {
  return (
    <>
      <Hero />
      <WhereToStart />
      <AssessmentsHighlight />
      <HowItWorks />
      <WhatToExpect />
      <WhyChoose />
      <FundingSnapshot />
      <TelehealthBand />
      <TeamTeaser />
      <InclusivityBand />
      <CredibilityBand />
      <HomeFaq />
      <CtaBand />
    </>
  );
}
