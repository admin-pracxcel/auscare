import type { Metadata } from "next";
import { PsychologistsHero } from "@/components/psychologists/psychologists-hero";
import { OurPsychologists } from "@/components/psychologists/our-psychologists";
import { NotSureWho } from "@/components/psychologists/not-sure-who";
import { RegisteredExperienced } from "@/components/psychologists/registered-experienced";
import { FindCta } from "@/components/psychologists/find-cta";

export const metadata: Metadata = {
  title: "Psychologists Berwick | Meet Our Team | AusCare Psychology",
  description:
    "Meet the registered psychologists at AusCare Psychology in Berwick. See each clinician's areas of focus and book with the person who suits what you are working through.",
};

export default function PsychologistsPage() {
  return (
    <>
      <PsychologistsHero />
      <OurPsychologists />
      <NotSureWho />
      <RegisteredExperienced />
      <FindCta />
    </>
  );
}
