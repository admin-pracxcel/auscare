import type { Metadata } from "next";
import { Scale, MessagesSquare, RefreshCcw } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceFunding } from "@/components/service/service-funding";

export const metadata: Metadata = {
  title: "Couples Counselling Berwick | AusCare Psychology",
  description:
    "Supportive couples counselling in Berwick to improve communication, rebuild connection and navigate conflict together. In person or telehealth. Enquire today.",
};

export default function CouplesCounsellingPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Couples Counselling Berwick"
        title="Reconnect and communicate"
        emphasis="better."
        body="Couples counselling Berwick partners can attend together gives you both a calm, balanced space to be heard and to understand each other again. Every relationship goes through stretches that feel harder than others. Communication can start to break down, the same arguments can keep circling, or the closeness that once felt easy can quietly fade under the weight of work, parenting and everyday life. You do not need to be in crisis to benefit, and many couples come simply to reconnect."
        image="/images/concern-couples.jpg"
        ctas={[
          { label: "Enquire about couples counselling", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="What couples come to us"
        emphasis="for."
        showBookButton
        items={[
          "Communication that has become tense or distant",
          "Recurring conflict",
          "Trust that has been shaken",
          "Differences over parenting or finances",
          "A sense of drifting apart",
          "Wanting to strengthen an already good relationship",
        ]}
      />

      <AudienceApproach
        heading="How the sessions"
        emphasis="work."
        values={[
          {
            title: "Even-handed",
            body: "Your psychologist is there for the relationship, not for either side.",
            Icon: Scale,
            accent: "sky",
          },
          {
            title: "Understanding underneath the friction",
            body: "We help you both hear what each of you is really asking for beneath the surface.",
            Icon: MessagesSquare,
            accent: "dawn",
          },
          {
            title: "New patterns",
            body: "You practise ways of talking and listening that actually land, so change lasts beyond the room.",
            Icon: RefreshCcw,
            accent: "ink",
          },
        ]}
      />

      <ServiceFunding
        tone="mist"
        heading="Funding and"
        emphasis="format."
        body="Couples counselling is generally accessed privately, because Medicare rebates apply to individual mental health treatment rather than relationship counselling. Sessions are available in Berwick and by telehealth, and we will talk you through the options when you enquire."
      />

      <AudienceCta
        heading="Ready to work on things"
        emphasis="together?"
        ctas={[
          { label: "Enquire about couples counselling", href: "/contact/" },
        ]}
      />
    </>
  );
}
