import type { Metadata } from "next";
import { EarIcon, Compass, Clock } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceFunding } from "@/components/service/service-funding";
import { ServiceFormat } from "@/components/service/service-format";
import { ServiceRelated } from "@/components/service/service-related";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Counselling Berwick | AusCare Psychology",
  description:
    "A supportive, confidential space to talk through life stress, change and difficult times with a psychologist in Berwick. In person or telehealth. Book today.",
};

export default function CounsellingPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Counselling Berwick"
        title="A space to"
        emphasis="talk things through."
        body="Counselling Berwick locals can access without a referral gives you a confidential space to talk. Not everything that weighs on us fits neatly into a diagnosis, and you do not need one to benefit from talking to a psychologist. Sometimes life simply becomes a lot. A big change, ongoing stress, a loss, a straining relationship, or a run of hard months can all leave you feeling stretched thin. Counselling at AusCare gives you an unhurried space to make sense of what is going on, with someone whose job is to understand and to help."
        image="/images/concern-counselling.jpg"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="When counselling"
        emphasis="helps."
        intro="People come to us for support through many of life's harder passages, including these."
        showBookButton
        items={[
          "Work stress or burnout",
          "A relationship breakdown",
          "Grief and bereavement",
          "Family conflict",
          "A health scare or a big life change",
          "Feeling generally overwhelmed",
          "Low confidence or self-doubt",
          "Knowing something is not right, but not being sure what",
        ]}
      />

      <AudienceApproach
        heading="What to"
        emphasis="expect."
        values={[
          {
            title: "Led by you",
            body: "Your psychologist listens carefully and helps you see patterns you may be too close to notice.",
            Icon: EarIcon,
            accent: "sky",
          },
          {
            title: "Practical when you want it",
            body: "We offer ways forward when they would help, without ever pushing.",
            Icon: Compass,
            accent: "dawn",
          },
          {
            title: "As long or short as you need",
            body: "Some people come for a short season to get through a specific challenge, while others value having a regular space to think clearly.",
            Icon: Clock,
            accent: "ink",
          },
        ]}
      />

      <ServiceFunding
        tone="mist"
        heading="Funding your"
        emphasis="sessions."
        body="A Mental Health Care Plan from your GP may make you eligible for a Medicare rebate. NDIS support is available for participants whose plan includes psychology, and private appointments are available without a referral."
      />

      <ServiceFormat
        tone="paper"
        borderTop
        heading="In person or by"
        emphasis="telehealth."
        body="You can see us in person in Berwick or by secure telehealth from anywhere in Victoria, whichever suits you best."
        showBookButton
      />

      <ServiceRelated
        heading="You might also"
        emphasis="look at."
        items={[
          {
            label: "Anxiety therapy",
            body: "Focused support for worry, panic and constant tension.",
            href: "/services/anxiety-therapy/",
          },
          {
            label: "Depression counselling",
            body: "Compassionate care for low mood and heaviness.",
            href: "/services/depression-counselling/",
          },
          {
            label: "Couples counselling",
            body: "Working on the relationship together.",
            href: "/services/couples-counselling/",
          },
        ]}
      />

      <AudienceCta
        heading="If you could use a space to talk, we are"
        emphasis="here."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
