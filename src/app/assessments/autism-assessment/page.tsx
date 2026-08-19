import type { Metadata } from "next";
import { Compass, CheckCircle2, HeartHandshake } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFunding } from "@/components/service/service-funding";
import { ServiceRelated } from "@/components/service/service-related";
import { FaqGroup } from "@/components/faqs/faq-group";

export const metadata: Metadata = {
  title: "Autism Assessment Melbourne & Berwick | AusCare Psychology",
  description:
    "Respectful, thorough autism assessments in Berwick and across Melbourne for children, teens and adults. Clear process and a practical written report. Enquire today.",
};

export default function AutismAssessmentPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Autism Assessment Melbourne and Berwick"
        title="Respectful, thorough,"
        emphasis="clear."
        body="An autism assessment Melbourne and Berwick families can trust can be a genuine turning point. Understanding whether you or your child is autistic can explain experiences that never quite added up, unlock support at school, work or through the NDIS, and, for many people, bring a real sense of relief and self-understanding. Our psychologists offer careful, respectful autism assessments at our Berwick clinic, taking the time to get it right and to make the process as comfortable as possible."
        image="/images/team-plate-1.jpg"
        ctas={[
          {
            label: "Enquire about an autism assessment",
            href: "/contact/",
          },
          { label: "Ask a question", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="Signs an autism assessment may"
        emphasis="help."
        intro="Autism is a difference in how a person experiences and interacts with the world, and it presents in many ways. You might recognise some of these."
        showBookButton
        items={[
          "Differences in social communication",
          "A strong preference for routine and predictability",
          "Deep and focused interests",
          "Sensitivity to sound, light, texture or other input",
          "A sense of feeling different for as long as you can remember",
          "In children, differences in play, communication or social interaction",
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
            body: "About your history and reasons for seeking assessment.",
          },
          {
            title: "Structured, evidence-based tools",
            body: "Chosen for the person and their age.",
          },
          {
            title: "Information from those who know you well",
            body: "Where it helps to build an accurate picture.",
          },
          {
            title: "Feedback and report",
            body: "A detailed feedback session, with a clear written report.",
          },
        ]}
        followup="We approach every assessment with respect for neurodiversity, mindful that this is a deeply personal process."
      />

      <AudienceApproach
        heading="After your"
        emphasis="assessment."
        values={[
          {
            title: "Understanding and direction",
            body: "Whatever the outcome, you leave with genuine clarity.",
            Icon: Compass,
            accent: "sky",
          },
          {
            title: "If autism is identified",
            body: "Your report includes practical recommendations and information about supports you may be able to access, including through the NDIS.",
            Icon: CheckCircle2,
            accent: "dawn",
          },
          {
            title: "Ongoing support",
            body: "Our psychologists can also continue to support you or your child with therapy where that would help.",
            Icon: HeartHandshake,
            accent: "ink",
          },
        ]}
      />

      <ServiceFunding
        tone="mist"
        heading="Fees and"
        emphasis="funding."
        body="We explain the full cost before you begin, and we help you understand what funding may apply, including NDIS support where eligible."
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Common"
        emphasis="questions."
        items={[
          {
            q: "Can adults be assessed for autism?",
            a: (
              <>
                Yes. Adult autism assessment is increasingly common and
                valuable, and our psychologists are experienced in
                recognising how autism can present in adults who have spent
                years adapting.
              </>
            ),
          },
          {
            q: "Will the assessment help with NDIS access?",
            a: (
              <>
                A formal assessment and report can be an important part of
                an NDIS application, and we make sure your report is clear
                and thorough. Eligibility for the NDIS is decided by the
                scheme itself.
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
            label: "ADHD assessment",
            body: "Attention, focus, impulsivity and organisation.",
            href: "/assessments/adhd-assessment/",
          },
          {
            label: "Cognitive assessment",
            body: "Intellectual and learning abilities.",
            href: "/assessments/cognitive-assessment/",
          },
        ]}
      />

      <AudienceCta
        heading="A clearer understanding starts"
        emphasis="here."
        ctas={[
          {
            label: "Enquire about an autism assessment",
            href: "/contact/",
          },
        ]}
      />
    </>
  );
}
