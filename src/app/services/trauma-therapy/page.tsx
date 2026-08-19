import type { Metadata } from "next";
import Link from "next/link";
import { Shield, Waves, Compass } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFunding } from "@/components/service/service-funding";
import { ServiceRelated } from "@/components/service/service-related";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Trauma Psychologist Berwick | Trauma Therapy & EMDR | AusCare",
  description:
    "Gentle, evidence-based trauma therapy and EMDR with a trauma psychologist in Berwick. A safe, steady space to work through difficult experiences. Book today.",
};

export default function TraumaTherapyPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Trauma Psychologist Berwick"
        title="Gentle trauma therapy"
        emphasis="and EMDR."
        body="A trauma psychologist Berwick residents can turn to should help you feel safe first and foremost. Difficult experiences can leave a lasting mark, even long after the event itself has passed. Trauma can show up as flashbacks or intrusive memories, feeling constantly on edge, trouble sleeping, or a sense of numbness and disconnection from the people around you. Whatever the source, we offer a safe, steady place to work through it, at a pace that always feels manageable for you."
        image="/images/concern-trauma.jpg"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="Common signs of a trauma"
        emphasis="response."
        intro="When something overwhelms our capacity to cope, the mind and body can stay on alert long afterwards, as though the danger has not fully ended. That is a very human protective response, not a weakness. You might notice some of these."
        showBookButton
        items={[
          "Flashbacks or intrusive memories",
          "Feeling constantly on edge, or easily startled",
          "Trouble sleeping, or nightmares",
          "Avoiding reminders of what happened",
          "Numbness or feeling disconnected",
          "Irritability or difficulty concentrating",
          "A changed sense of safety in the world",
        ]}
      />

      <AudienceApproach
        heading="How we work with"
        emphasis="trauma."
        values={[
          {
            title: "Safety and stability first",
            body: "We help you feel safe and steady, building the sense of stability that makes deeper work possible, before anything else.",
            Icon: Shield,
            accent: "sky",
          },
          {
            title: "EMDR",
            body: "Eye Movement Desensitisation and Reprocessing is a well-established, evidence-based approach that helps the brain reprocess distressing memories so they lose their intensity and their grip.",
            Icon: Waves,
            accent: "dawn",
          },
          {
            title: "Trauma-focused skills",
            body: "We share practical tools for managing overwhelming feelings, always at your pace, so you feel more in control day to day.",
            Icon: Compass,
            accent: "ink",
          },
        ]}
      />

      <ServiceProcess
        heading="A pace that feels"
        emphasis="safe."
        showBookButton
        steps={[
          {
            title: "Groundwork",
            body: "We help you feel safe and steady, and explain how the work will go.",
          },
          {
            title: "Processing, when you are ready",
            body: "Only when you feel prepared do we move toward the experiences themselves.",
          },
          {
            title: "Integration",
            body: "We consolidate the gains so you feel more settled in daily life.",
          },
        ]}
      />

      <ServiceFunding
        heading="Funding and"
        emphasis="access."
        body="A Mental Health Care Plan from your GP may make you eligible for a Medicare rebate. NDIS support is available where eligible, and private appointments are available without a referral."
      />

      <FaqGroup
        tone="mist"
        heading="Common"
        emphasis="questions."
        items={[
          {
            q: "Will I have to talk about everything in detail?",
            a: (
              <>
                No. Effective trauma therapy does not require you to relive
                every detail. Your psychologist will explain how the
                approach works and will always respect your limits.
              </>
            ),
          },
          {
            q: "Is it normal to feel nervous about starting?",
            a: (
              <>
                Completely. Feeling cautious about opening up difficult
                material is understandable, and a good part of early
                sessions is simply building trust and safety.
              </>
            ),
          },
          {
            q: "How does EMDR work?",
            a: (
              <>
                Your psychologist will explain it fully before you begin,
                and you stay in control the whole way through.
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
            body: "For the on-edge feelings that trauma can bring.",
            href: "/services/anxiety-therapy/",
          },
          {
            label: "Counselling",
            body: "For grief and difficult life events.",
            href: "/services/counselling/",
          },
          {
            label: "Telehealth psychology",
            body: "For the parts of the work that suit it.",
            href: "/services/telehealth-psychology/",
          },
        ]}
      />

      <AudienceCta
        heading="Healing is possible, and you do not have to do it"
        emphasis="alone."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
