import type { Metadata } from "next";
import { MapPin, MonitorSmartphone } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceFunding } from "@/components/audience/audience-funding";
import { AudienceCta } from "@/components/audience/audience-cta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Psychologist for Adults Berwick | AusCare Psychology",
  description:
    "Evidence-based psychology for adults in Berwick across anxiety, depression, trauma, stress and relationships. In person or telehealth, with Medicare rebates. Book today.",
};

export default function AdultPsychologyPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Psychologist for Adults Berwick"
        title="Support for"
        emphasis="real life."
        body="A psychologist for adults Berwick locals can see for anxiety, low mood, trauma or stress makes a real difference. Adult life carries a lot, and sometimes it becomes more than we can carry well on our own. Whether you are dealing with anxiety that has quietly taken over, a low mood that will not shift, the effects of a difficult past, relationship strain, work stress or a major life change, talking to a psychologist gives you both understanding and a way forward."
        image="/images/adult.webp"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="What we help adults"
        emphasis="with."
        items={[
          "Anxiety",
          "Depression",
          "Trauma and EMDR",
          "Counselling for stress, grief and change",
          "Assessments for attention and learning",
        ]}
        followup="Wherever you are starting from, your psychologist will tailor the work to what matters most to you."
      />

      <AudienceApproach
        heading="Support that fits"
        emphasis="your life."
        values={[
          {
            title: "In person in Berwick",
            body: "The routine and privacy of the consulting room.",
            Icon: MapPin,
            accent: "sky",
          },
          {
            title: "Telehealth across Victoria",
            body: "Secure video sessions from wherever you are, so you can move between the two as your schedule changes.",
            Icon: MonitorSmartphone,
            accent: "dawn",
          },
        ]}
      />

      <AudienceFunding
        heading="How to fund"
        emphasis="your sessions."
        variant={{
          kind: "bullets",
          items: [
            "Medicare, with a Mental Health Care Plan from your GP.",
            "NDIS, for participants whose plan includes psychology.",
            "Private, with no referral needed. Our Fees and Rebates page explains the options.",
          ],
        }}
      />

      <AudienceCta
        heading="Support for whatever adult life is"
        emphasis="bringing."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
