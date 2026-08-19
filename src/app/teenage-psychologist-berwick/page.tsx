import type { Metadata } from "next";
import { UserRound, MessagesSquare, Compass } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceFunding } from "@/components/audience/audience-funding";
import { AudienceCta } from "@/components/audience/audience-cta";

export const metadata: Metadata = {
  title: "Psychologist for Teenagers Berwick | AusCare Psychology",
  description:
    "A relatable psychologist for teenagers in Berwick, helping with anxiety, mood, school pressure and identity. In person or telehealth. Enquire today.",
};

export default function TeenagePsychologistPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Psychologist for Teenagers Berwick"
        title="Calm, relatable"
        emphasis="support."
        body="A psychologist for teenagers Berwick parents can trust offers a calm, non-judgemental space where young people feel genuinely heard. The teenage years bring real pressure, from school and exams to friendships, social media, identity and the ordinary but intense business of working out who you are. Sometimes that pressure tips into anxiety, low mood, withdrawal or conflict at home, and it can be hard for both teenagers and parents to know where to turn."
        image="/images/teenager.webp"
        ctas={[
          { label: "Enquire about support for your teen", href: "/contact/" },
          { label: "Ask a question", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="What we help teenagers"
        emphasis="with."
        items={[
          "Anxiety and stress",
          "Low or up-and-down mood",
          "School refusal or academic pressure",
          "Friendship and relationship difficulties",
          "Low self-esteem",
          "The effects of difficult experiences",
        ]}
        followup="We take young people seriously, we respect their privacy within safe limits, and we focus on building the trust that makes real conversation possible."
      />

      <AudienceApproach
        heading="Balancing independence and"
        emphasis="family support."
        values={[
          {
            title: "A space of their own",
            body: "Teenagers speak more freely when the room feels like theirs.",
            Icon: UserRound,
            accent: "sky",
          },
          {
            title: "Parents kept in the loop",
            body: "We offer you guidance on how to support them at home, within safe limits.",
            Icon: MessagesSquare,
            accent: "dawn",
          },
          {
            title: "Practical, not preachy",
            body: "The support is grounded and useful, never a lecture.",
            Icon: Compass,
            accent: "ink",
          },
        ]}
      />

      <AudienceFunding
        heading="Funding and"
        emphasis="format."
        variant={{
          kind: "paragraph",
          body: "Teens may be eligible for Medicare rebates through a Mental Health Care Plan, and sessions are available in person in Berwick or by telehealth, which many young people find comfortable. Our Fees and Rebates page explains the options.",
        }}
      />

      <AudienceCta
        heading="The right psychologist for"
        emphasis="your teen."
        ctas={[
          { label: "Enquire about support for your teen", href: "/contact/" },
        ]}
      />
    </>
  );
}
