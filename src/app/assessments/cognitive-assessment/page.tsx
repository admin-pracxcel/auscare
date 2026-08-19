import type { Metadata } from "next";
import { FileText, MessagesSquare } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFunding } from "@/components/service/service-funding";

export const metadata: Metadata = {
  title: "Cognitive Assessment Melbourne & Berwick | AusCare Psychology",
  description:
    "Cognitive and learning assessments in Berwick for children and adults. Understand intellectual strengths, learning needs and how best to support them. Enquire today.",
};

export default function CognitiveAssessmentPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Cognitive Assessment Melbourne and Berwick"
        title="Understand how you"
        emphasis="learn."
        body="A cognitive assessment Melbourne and Berwick families seek usually answers a clear question about learning. A cognitive assessment measures how a person thinks, learns and processes information, and it can answer important questions about strengths, challenges and support needs. Families often seek one to understand a child's learning at school, to support an application for additional help, or to make sense of a gap between effort and results. Adults may seek one for similar reasons, or as part of a broader assessment."
        image="/images/assessments-quiet.jpg"
        ctas={[
          {
            label: "Enquire about a cognitive assessment",
            href: "/contact/",
          },
          { label: "Ask a question", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="When a cognitive assessment"
        emphasis="helps."
        intro="You might consider a cognitive assessment in situations like these."
        showBookButton
        items={[
          "A child is finding aspects of learning difficult",
          "There is a question about giftedness or a specific learning difficulty",
          "A school has recommended one",
          "You want a clearer understanding of intellectual strengths to guide study or work",
          "There is a gap between effort and results that is hard to explain",
        ]}
      />

      <ServiceProcess
        tone="paper"
        borderTop
        heading="What is"
        emphasis="involved."
        showBookButton
        steps={[
          {
            title: "A short conversation",
            body: "To confirm the right assessment for your situation.",
          },
          {
            title: "Standardised assessment",
            body: "Using well-established tools that measure areas such as reasoning, memory, processing speed and comprehension.",
          },
          {
            title: "Feedback and report",
            body: "Results explained in plain language, with practical recommendations.",
          },
        ]}
      />

      <AudienceApproach
        heading="What you"
        emphasis="receive."
        values={[
          {
            title: "A clear written report",
            body: "Results and practical recommendations for home, school or work.",
            Icon: FileText,
            accent: "sky",
          },
          {
            title: "A feedback session",
            body: "So the findings translate into real, usable steps.",
            Icon: MessagesSquare,
            accent: "dawn",
          },
        ]}
      />

      <ServiceFunding
        tone="mist"
        heading="Fees and"
        emphasis="funding."
        body="We confirm the full cost before you begin and help you understand any funding that may apply."
      />

      <AudienceCta
        heading="Understand strengths and support"
        emphasis="needs."
        ctas={[
          {
            label: "Enquire about a cognitive assessment",
            href: "/contact/",
          },
        ]}
      />
    </>
  );
}
