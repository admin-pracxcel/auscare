import type { Metadata } from "next";
import { WhoWeHelpHero } from "@/components/who-we-help/who-we-help-hero";
import { AudienceCards } from "@/components/who-we-help/audience-cards";
import { WhoWeHelpCta } from "@/components/who-we-help/who-we-help-cta";

export const metadata: Metadata = {
  title: "Who We Help | Children, Teens & Adults | AusCare Psychology",
  description:
    "AusCare Psychology in Berwick supports children, teenagers and adults. Find the right psychologist for your stage of life and what you are working through.",
};

export default function WhoWeHelpPage() {
  return (
    <>
      <WhoWeHelpHero />
      <AudienceCards />
      <WhoWeHelpCta />
    </>
  );
}
