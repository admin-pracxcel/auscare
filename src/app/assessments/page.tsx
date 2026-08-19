import type { Metadata } from "next";
import { AssessmentsHero } from "@/components/assessments/assessments-hero";
import { AssessmentsList } from "@/components/assessments/assessments-list";
import { WhyFamiliesChoose } from "@/components/assessments/why-families-choose";
import { ServiceProcess } from "@/components/service/service-process";
import { AssessmentFunding } from "@/components/assessments/assessment-funding";
import { AssessmentsCta } from "@/components/assessments/assessments-cta";

export const metadata: Metadata = {
  title: "Psychological Assessment Melbourne & Berwick | AusCare",
  description:
    "Structured psychological and cognitive assessments in Berwick, including ADHD, autism and cognitive assessments for children and adults. Clear process, caring support.",
};

export default function AssessmentsPage() {
  return (
    <>
      <AssessmentsHero />
      <AssessmentsList />
      <WhyFamiliesChoose />
      <ServiceProcess
        heading="How an assessment"
        emphasis="works."
        steps={[
          {
            title: "A short conversation",
            body: "We make sure you are booking the right assessment for what you want to understand.",
          },
          {
            title: "The assessment sessions",
            body: "Structured, evidence-based, and at a comfortable pace.",
          },
          {
            title: "Feedback and report",
            body: "We talk through the results and give you a practical written report you can use.",
          },
        ]}
      />
      <AssessmentFunding />
      <AssessmentsCta />
    </>
  );
}
