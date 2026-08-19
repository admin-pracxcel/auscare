import type { Metadata } from "next";
import { HeartHandshake, Sparkles, Users } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceFunding } from "@/components/audience/audience-funding";
import { AudienceCta } from "@/components/audience/audience-cta";

export const metadata: Metadata = {
  title: "Child Psychologist Berwick | AusCare Psychology",
  description:
    "Warm, supportive psychology for children in Berwick, helping with worries, big feelings, behaviour and development. Family-centred care. Enquire today.",
};

export default function ChildPsychologistPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Child Psychologist Berwick"
        title="Gentle support for"
        emphasis="young minds."
        body="Finding a child psychologist Berwick families can reach, especially for younger children, is not always easy. When your child is struggling, it can weigh on the whole family. Big feelings, worries that will not settle, changes in behaviour, or difficulties at school can be hard to understand and harder to know how to help with. A child psychologist offers a warm, safe space where children can express themselves in ways that suit their age, and where you as a parent are supported and involved every step of the way."
        image="/images/children.webp"
        ctas={[
          { label: "Enquire about support for your child", href: "/contact/" },
          { label: "Ask a question", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="How we can help"
        emphasis="your child."
        intro="Children come to us for many reasons, including these."
        items={[
          "Anxiety and worries",
          "Difficulty managing big emotions",
          "Changes after a family upheaval, such as separation or loss",
          "Friendship and social difficulties",
          "Sleep struggles",
          "Behaviour that has become hard to manage at home or school",
        ]}
        followup="We also provide assessments where questions about attention, learning or development are part of the picture. Our psychologists meet children where they are, building trust first and working at a pace that feels safe."
      />

      <AudienceApproach
        heading="Working alongside"
        emphasis="parents."
        values={[
          {
            title: "You stay involved",
            body: "We give you practical strategies to use at home.",
            Icon: HeartHandshake,
            accent: "sky",
          },
          {
            title: "Play-informed and age-appropriate",
            body: "Children express themselves in ways that suit them, often through play as well as conversation.",
            Icon: Sparkles,
            accent: "dawn",
          },
          {
            title: "Joined up",
            body: "We work in partnership with you and, where helpful, with your child's school.",
            Icon: Users,
            accent: "ink",
          },
        ]}
      />

      <AudienceFunding
        heading="How to fund"
        emphasis="your sessions."
        variant={{
          kind: "paragraph",
          body: "Children may be eligible for Medicare rebates through a Mental Health Care Plan arranged with your GP, and NDIS support may apply for some families. Our Fees and Rebates page explains the options.",
        }}
      />

      <AudienceCta
        heading="Gentle help for your child, and"
        emphasis="support for you."
        ctas={[
          { label: "Enquire about support for your child", href: "/contact/" },
        ]}
      />
    </>
  );
}
