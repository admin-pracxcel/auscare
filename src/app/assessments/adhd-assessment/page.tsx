import type { Metadata } from "next";
import { CheckCircle2, Compass } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFunding } from "@/components/service/service-funding";
import { ServiceRelated } from "@/components/service/service-related";
import { FaqGroup } from "@/components/faqs/faq-group";
import { AssessmentSignsGrouped } from "@/components/assessment/assessment-signs-grouped";
import { AssessmentAudience } from "@/components/assessment/assessment-audience";

export const metadata: Metadata = {
  title: "ADHD Assessment Melbourne & Berwick | AusCare Psychology",
  description:
    "Comprehensive ADHD assessments for children, teens and adults in Berwick and across Melbourne. Clear process, caring psychologists and a practical written report. Enquire today.",
};

export default function AdhdAssessmentPage() {
  return (
    <>
      <AudienceHero
        eyebrow="ADHD Assessment Melbourne and Berwick"
        title="Clarity for children, teens and"
        emphasis="adults."
        body="A comprehensive ADHD assessment Melbourne and Berwick families can access locally brings real clarity. Living with undiagnosed ADHD can feel like working twice as hard for half the result. You might have spent years labelled as disorganised, forgetful or easily distracted, or watched your child struggle to sit still and follow through, without ever having a name for what is really going on. A thorough assessment tells you whether ADHD is present, rules out other explanations, and gives you a clear, practical path forward."
        image="/images/concern-adhd.jpg"
        ctas={[
          {
            label: "Enquire about an ADHD assessment",
            href: "/contact/",
          },
          { label: "Ask a question", href: "/contact/" },
        ]}
      />

      <AssessmentSignsGrouped
        heading="Signs an ADHD assessment may"
        emphasis="help."
        intro="ADHD shows up differently across ages and people, which is part of why it is so often missed."
        showBookButton
        groups={[
          {
            title: "In adults, this can look like",
            items: [
              "Trouble starting or finishing tasks",
              "Chronic lateness, or losing track of time",
              "Restlessness, or easily feeling bored",
              "Impulsive decisions",
              "A lifelong sense of underachieving despite genuine effort",
            ],
          },
          {
            title: "In children and teenagers, this can look like",
            items: [
              "Inattention at school",
              "Fidgeting and trouble sitting still",
              "Forgetfulness",
              "Big emotions",
              "Difficulty following instructions",
            ],
          },
        ]}
      />

      <ServiceProcess
        tone="paper"
        borderTop
        heading="What the assessment"
        emphasis="involves."
        showBookButton
        steps={[
          {
            title: "Initial conversation",
            body: "We take the time to understand your history and concerns.",
          },
          {
            title: "Structured questionnaires",
            body: "Completed by you and, where relevant, by a parent, partner or teacher.",
          },
          {
            title: "Assessment session or sessions",
            body: "One or more sessions with your psychologist.",
          },
          {
            title: "Report and feedback",
            body: "We bring it all together in a written report, then sit down with you to explain what it means in practical terms.",
          },
        ]}
      />

      <AssessmentAudience
        heading="Who the assessment is"
        emphasis="for."
        intro="ADHD assessments at AusCare are available across ages."
        audiences={["Children", "Adolescents", "Adults"]}
      />

      <AudienceApproach
        heading="After your"
        emphasis="assessment."
        values={[
          {
            title: "If ADHD is identified",
            body: "Your report includes clear, practical recommendations, which may cover strategies for focus and organisation, support at school or work, and, where appropriate, a referral to a GP or psychiatrist to discuss medication.",
            Icon: CheckCircle2,
            accent: "sky",
          },
          {
            title: "If ADHD is not the answer",
            body: "The assessment still gives you valuable direction, and our psychologists can help you understand what else might be going on and how to address it.",
            Icon: Compass,
            accent: "dawn",
          },
        ]}
      />

      <ServiceFunding
        tone="mist"
        heading="Fees and funding for ADHD"
        emphasis="assessments."
        body="Assessments are a specialised service, and we always tell you the full cost before you begin. Rebates for assessments differ from those for therapy, so it is worth checking your eligibility. Some clients access support through the NDIS, and private health extras may contribute depending on your cover."
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Common questions about ADHD"
        emphasis="assessments."
        items={[
          {
            q: "Do I need a referral for an ADHD assessment?",
            a: (
              <>
                No referral is needed to book an assessment with a
                psychologist. If you would like to discuss medication
                afterwards, that part involves a GP or psychiatrist, and
                your report will support that conversation.
              </>
            ),
          },
          {
            q: "How long does the assessment take?",
            a: (
              <>
                The process usually spans a few appointments across a couple
                of weeks, followed by your written report and a feedback
                session.
              </>
            ),
          },
          {
            q: "Can adults be assessed for ADHD?",
            a: (
              <>
                Yes. Many people are assessed as adults, often after
                recognising the signs in themselves once a child, partner
                or friend is diagnosed. Adult assessment is a common and
                valuable path to understanding.
              </>
            ),
          },
          {
            q: "Will I get a formal diagnosis and report?",
            a: (
              <>
                Yes. You receive a comprehensive written report that sets
                out the findings and practical recommendations, which you
                can share with your GP, school or workplace as you choose.
              </>
            ),
          },
        ]}
      />

      <ServiceRelated
        heading="You might also"
        emphasis="look at."
        items={[
          {
            label: "Autism assessment",
            body: "A careful, respectful assessment for social communication, patterns and sensory experiences.",
            href: "/assessments/autism-assessment/",
          },
          {
            label: "Cognitive assessment",
            body: "Understanding intellectual and learning abilities.",
            href: "/assessments/cognitive-assessment/",
          },
          {
            label: "Anxiety therapy",
            body: "Anxiety and ADHD can overlap.",
            href: "/services/anxiety-therapy/",
          },
        ]}
      />

      <AudienceCta
        heading="Clarity can change"
        emphasis="everything."
        ctas={[
          {
            label: "Enquire about an ADHD assessment",
            href: "/contact/",
          },
        ]}
      />
    </>
  );
}
