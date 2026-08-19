import type { Metadata } from "next";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFunding } from "@/components/service/service-funding";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Telehealth Psychologist | Online Sessions Across Victoria | AusCare",
  description:
    "See a registered telehealth psychologist by secure video from anywhere in Victoria. The same evidence-based care as in person, with Medicare rebates. Book today.",
};

export default function TelehealthPsychologyPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Telehealth Psychologist"
        title="Support from wherever you are in"
        emphasis="Victoria."
        body="A telehealth psychologist gives you the same evidence-based care as an in-person session, from wherever you are. Getting to a clinic is not always easy, whether that is because of work, family, distance, health, or simply a preference for talking from your own space. Through secure video sessions you can see a registered psychologist from anywhere in Victoria, and many people find that opening up from the comfort of home actually makes the work feel easier."
        image="/images/telehealth.webp"
        ctas={[
          { label: "Book a telehealth session", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />

      <ServiceProcess
        heading="How telehealth sessions"
        emphasis="work."
        showBookButton
        steps={[
          {
            title: "Book and receive your link",
            body: "We send you a secure link when you book.",
          },
          {
            title: "Join by video",
            body: "At your appointment time you click the link and your psychologist meets you, just as they would in the consulting room.",
          },
          {
            title: "A simple backup",
            body: "If the connection ever drops, we pick up by phone so your session is not lost.",
          },
        ]}
      />

      <AudienceSigns
        tone="paper"
        borderTop
        heading="What telehealth is well suited"
        emphasis="to."
        intro="All you need is a private space, a reliable internet connection, and a phone, tablet or computer."
        showBookButton
        items={[
          "Anxiety and stress",
          "Depression and low mood",
          "Ongoing counselling",
          "Living outside Berwick, or travelling often",
          "A busy schedule",
          "Feeling more at ease at home",
        ]}
      />

      <ServiceFunding
        tone="mist"
        heading="Funding your telehealth"
        emphasis="sessions."
        body="The same funding options apply as for in-person care. A Mental Health Care Plan may make you eligible for Medicare rebates on telehealth psychology. NDIS support is available for participants whose plan includes psychology, and private appointments are available without a referral."
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Common"
        emphasis="questions."
        items={[
          {
            q: "Is telehealth as effective as seeing someone in person?",
            a: (
              <>
                For most concerns, research shows telehealth psychology is
                just as effective as face-to-face sessions. What matters
                most is the relationship with your psychologist, and that
                carries across the screen.
              </>
            ),
          },
          {
            q: "Do I need any special software?",
            a: (
              <>
                No. You just need the secure link we send you and a
                private, quiet space.
              </>
            ),
          },
          {
            q: "Can I switch between telehealth and in person?",
            a: <>Yes, whenever it suits you.</>,
          },
        ]}
      />

      <AudienceCta
        heading="Support that fits around"
        emphasis="your life."
        ctas={[
          { label: "Book a telehealth session", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
