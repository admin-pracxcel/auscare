import type { Metadata } from "next";
import { MhcpHero } from "@/components/mhcp/mhcp-hero";
import { WhatIsMhcp } from "@/components/mhcp/what-is-mhcp";
import { MhcpSteps } from "@/components/mhcp/mhcp-steps";
import { MhcpFaq } from "@/components/mhcp/mhcp-faq";
import { MhcpCta } from "@/components/mhcp/mhcp-cta";

export const metadata: Metadata = {
  title: "How to Get a Mental Health Care Plan for Psychology | AusCare",
  description:
    "A simple guide to getting a Mental Health Care Plan from your GP so you can claim Medicare rebates on psychology sessions at AusCare in Berwick.",
};

export default function MhcpPage() {
  return (
    <>
      <MhcpHero />
      <WhatIsMhcp />
      <MhcpSteps />
      <MhcpFaq />
      <MhcpCta />
    </>
  );
}
