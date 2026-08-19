import type { Metadata } from "next";
import Link from "next/link";
import { Brain, Sparkles, Footprints } from "lucide-react";
import { AudienceHero } from "@/components/audience/audience-hero";
import { AudienceSigns } from "@/components/audience/audience-signs";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";
import { ServiceProcess } from "@/components/service/service-process";
import { ServiceFormat } from "@/components/service/service-format";
import { ServiceFunding } from "@/components/service/service-funding";
import { ServiceRelated } from "@/components/service/service-related";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Anxiety Psychologist Berwick | AusCare Psychology",
  description:
    "Practical, evidence-based help for anxiety, panic and worry with an anxiety psychologist in Berwick. Medicare rebates, in person or telehealth. Book today.",
};

export default function AnxietyTherapyPage() {
  return (
    <>
      <AudienceHero
        eyebrow="Anxiety Psychologist Berwick"
        title="Practical support for worry, panic and"
        emphasis="tension."
        body="An anxiety psychologist Berwick locals can see quickly makes a real difference, and we are here to help. Anxiety has a way of making ordinary things feel harder than they should. It can show up as worry that will not switch off, tightness in the chest, trouble sleeping, avoiding situations that used to feel fine, or sudden waves of panic. If any of that is familiar, you are far from alone, and there is a great deal that helps."
        image="/images/concern-anxiety.jpg"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />

      <AudienceSigns
        heading="Signs of anxiety we commonly help"
        emphasis="with."
        intro="Anxiety wears many faces, and you might recognise yourself in some of these."
        showBookButton
        items={[
          "Constant, hard-to-control worry",
          "Racing thoughts and trouble switching off",
          "Panic attacks that feel physical and frightening",
          "Social anxiety at work, at study or in groups",
          "Avoiding places, tasks or situations",
          "Restlessness, irritability or feeling on edge",
          "Trouble sleeping, or a racing mind at night",
          "Physical tension, a churning stomach or fatigue",
        ]}
      />

      <AudienceApproach
        heading="How we treat"
        emphasis="anxiety."
        intro="We use approaches with strong evidence behind them, chosen and paced to suit you."
        values={[
          {
            title: "Cognitive behavioural therapy",
            body: "We help you notice and shift the thinking patterns that fuel anxiety, and give you practical tools for the moments when worry spikes.",
            Icon: Brain,
            accent: "sky",
          },
          {
            title: "Acceptance and commitment therapy",
            body: "We help you loosen the grip of anxious thoughts and reconnect with what matters, rather than spending all your energy fighting how you feel.",
            Icon: Sparkles,
            accent: "dawn",
          },
          {
            title: "Gradual, gentle exposure",
            body: "Where avoidance has narrowed your world, we help you widen it again step by step, always at a pace you agree to.",
            Icon: Footprints,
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
            title: "Understanding your story",
            body: "The first session is mostly about what has been happening and what you are hoping for, with no pressure to share more than you are comfortable with.",
          },
          {
            title: "A shared plan",
            body: "You and your psychologist agree on where to begin and what progress would look like for you.",
          },
          {
            title: "Building skills",
            body: "Session by session, you develop practical tools and put them to work between visits.",
          },
        ]}
      />

      <ServiceFunding
        heading="Funding your anxiety"
        emphasis="sessions."
        body="A Mental Health Care Plan from your GP may make you eligible for a Medicare rebate on a set number of sessions. NDIS support is available where psychology is included in your plan, and private appointments are available without a referral."
      />

      <ServiceFormat
        heading="In person or by"
        emphasis="telehealth."
        body="You can see us at our Berwick clinic, or connect by secure telehealth from anywhere in Victoria, whichever feels easier. Many people mix the two depending on their week."
        showBookButton
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Common questions about anxiety"
        emphasis="therapy."
        items={[
          {
            q: "Do I need a referral to see a psychologist for anxiety?",
            a: (
              <>
                No. You can book privately. A Mental Health Care Plan is only
                needed if you want to claim a Medicare rebate.
              </>
            ),
          },
          {
            q: "How many sessions will I need?",
            a: (
              <>
                It varies from person to person, and your psychologist will
                talk this through with you early on. Some people notice a
                shift in a handful of sessions, while others prefer
                longer-term support. You are never locked in.
              </>
            ),
          },
          {
            q: "Can you help with panic attacks?",
            a: (
              <>
                Yes. Panic responds well to focused psychological work that
                helps you understand the physical sensations and reduces the
                fear that drives them.
              </>
            ),
          },
          {
            q: "Can you help my teenager with anxiety?",
            a: (
              <>
                Yes, we see young people too. Our{" "}
                <Link
                  href="/teenage-psychologist-berwick/"
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  page for teenagers
                </Link>{" "}
                explains how we work with them.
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
            label: "Depression counselling",
            body: "Anxiety and low mood often travel together.",
            href: "/services/depression-counselling/",
          },
          {
            label: "Counselling",
            body: "For life stress that is not quite anxiety.",
            href: "/services/counselling/",
          },
          {
            label: "Telehealth psychology",
            body: "The same care, from home.",
            href: "/services/telehealth-psychology/",
          },
        ]}
      />

      <AudienceCta
        heading="You do not have to keep managing this"
        emphasis="alone."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
