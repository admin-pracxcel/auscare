import type { Metadata } from "next";
import Link from "next/link";
import { Brain, Activity, Layers } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFunding } from "@/components/service/service-funding";
import { ServiceRelated } from "@/components/service/service-related";
import { CrisisStrip } from "@/components/service/crisis-strip";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Depression Psychologist Berwick | AusCare Psychology",
  description:
    "Compassionate, evidence-based support for depression and low mood with a depression psychologist in Berwick. Medicare rebates, in person or telehealth. Book today.",
};

export default function DepressionCounsellingPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Depression Psychologist Berwick"
        title="Compassionate, evidence-based"
        emphasis="support."
        body="Seeing a depression psychologist Berwick locals can trust can help you find your footing again. Depression is more than a bad week. It can feel like a heaviness that does not lift, a loss of interest in things you used to enjoy, or a quiet sense that you are just going through the motions. It is common, it is treatable, and reaching out is a genuine act of strength."
        image="/images/concern-depression.jpg"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="How depression can"
        emphasis="show up."
        intro="Depression looks different from one person to the next. You might notice some of these."
        showBookButton
        items={[
          "Persistent low mood or tearfulness",
          "Loss of interest or pleasure in things",
          "Fatigue and low motivation",
          "Irritability or a sense of numbness",
          "Changes in sleep or appetite",
          "Trouble concentrating",
          "Withdrawing from friends and family",
          "A flat or hopeless view of the future",
        ]}
      />

      <AudienceApproach
        heading="How we"
        emphasis="help."
        intro="Therapy for depression works by gently interrupting the cycle that keeps it going."
        values={[
          {
            title: "Cognitive behavioural therapy",
            body: "We help you understand the link between how you think, what you do and how you feel, and shift the patterns that hold you down.",
            Icon: Brain,
            accent: "sky",
          },
          {
            title: "Behavioural activation",
            body: "We help you reconnect with activity and meaning at a manageable pace, so momentum begins to rebuild.",
            Icon: Activity,
            accent: "dawn",
          },
          {
            title: "Deeper work when it helps",
            body: "Where depression is tangled up with past experiences or long-standing patterns, we can work at that level too.",
            Icon: Layers,
            accent: "ink",
          },
        ]}
      />

      <ServiceProcess
        heading="What to"
        emphasis="expect."
        showBookButton
        steps={[
          {
            title: "A gentle start",
            body: "We take time to understand your story, with no pressure.",
          },
          {
            title: "Small, achievable steps",
            body: "Together we find first steps that feel doable rather than overwhelming.",
          },
          {
            title: "Momentum",
            body: "Session by session, we build on what is working.",
          },
        ]}
      />

      <CrisisStrip
        heading="If you need support"
        emphasis="now."
        body="If your low mood is severe, if you are struggling to stay safe, or if you are having thoughts of harming yourself, please do not wait. Contact your GP, call Lifeline on 13 11 14, or in an emergency call 000. We are glad to support you, and we also want help to be available to you at any hour."
      />

      <ServiceFunding
        heading="Funding your"
        emphasis="sessions."
        body="A Mental Health Care Plan from your GP may make you eligible for a Medicare rebate. NDIS support is available for participants whose plan includes psychology, and private appointments are available without a referral."
      />

      <FaqGroup
        tone="mist"
        heading="Common"
        emphasis="questions."
        items={[
          {
            q: "Is what I am feeling actually depression?",
            a: (
              <>
                You do not need a diagnosis to start therapy. If your mood
                has been low or flat for a couple of weeks or more and it is
                affecting your life, that is reason enough to talk to
                someone.
              </>
            ),
          },
          {
            q: "Can therapy help if I am also taking medication?",
            a: (
              <>
                Yes. Many people find that psychology and medication work
                well together, and your psychologist is happy to work
                alongside your GP.
              </>
            ),
          },
          {
            q: "How soon can I be seen?",
            a: (
              <>
                As a new clinic, we can usually offer you an appointment
                without a long wait.
              </>
            ),
          },
        ]}
      />

      <ServiceRelated
        tone="paper"
        borderTop
        heading="You might also"
        emphasis="look at."
        items={[
          {
            label: "Anxiety therapy",
            body: "Low mood and anxiety often overlap.",
            href: "/services/anxiety-therapy/",
          },
          {
            label: "Counselling",
            body: "For grief, stress and life change.",
            href: "/services/counselling/",
          },
          {
            label: "Telehealth psychology",
            body: "Support from home.",
            href: "/services/telehealth-psychology/",
          },
        ]}
      />

      <AudienceCta
        heading="Things can feel lighter than they do"
        emphasis="right now."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
