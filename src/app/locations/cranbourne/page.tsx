import type { Metadata } from "next";
import Link from "next/link";
import {
  Waves,
  CloudRain,
  Sparkles,
  MessageCircle,
  Puzzle,
  GraduationCap,
  Home,
  ShieldCheck,
  Shuffle,
} from "lucide-react";
import { LocationHero } from "@/components/location/location-hero";
import { LocationFormat } from "@/components/location/location-format";
import { LocationConcerns } from "@/components/location/location-concerns";
import { LocationLifestages } from "@/components/location/location-lifestages";
import { LocationPromise } from "@/components/location/location-promise";
import { AudienceFunding } from "@/components/audience/audience-funding";
import { AudienceCta } from "@/components/audience/audience-cta";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Psychologist Cranbourne | AusCare Psychology",
  description:
    "Looking for a psychologist in Cranbourne? AusCare Psychology is close by in Berwick, with telehealth across Victoria. Anxiety, depression, ADHD assessments. Medicare and NDIS.",
};

export default function CranbourneLocationPage() {
  return (
    <>
      <LocationHero
        eyebrow="Psychologist Cranbourne"
        title="Caring support"
        emphasis="close to home."
        body="If you are looking for a psychologist Cranbourne locals can reach easily, AusCare Psychology is close by in neighbouring Berwick, with telehealth available across Victoria if you would rather meet from home. Cranbourne is one of Casey's largest and fastest growing suburbs, and the demand for quality mental health care here is real. We are glad to be genuinely within reach, whether you prefer to come in or to connect by secure video."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
        suburb="Cranbourne"
        region="City of Casey · Melbourne"
        variant="satellite"
        travelNote="Short drive from Cranbourne"
      />

      <LocationFormat
        heading="A short trip from Cranbourne, or"
        emphasis="no trip at all."
        intro="Our Berwick clinic is a straightforward drive from Cranbourne along the main arterial roads, so a face-to-face session need not eat up your day. And when a busy week, work or young children make travel hard, our telehealth sessions remove the trip altogether while giving you exactly the same evidence-based care."
        inPersonBody="A straightforward drive along the main arterial roads to our Berwick clinic — a face-to-face session need not eat up your day."
        telehealthBody="Telehealth removes the trip altogether on the busy weeks, while giving you exactly the same evidence-based care."
        tone="mist"
        borderTop={false}
      />

      <LocationConcerns
        heading="How we help Cranbourne"
        emphasis="locals."
        intro="We work with adults and young people from Cranbourne, Cranbourne North, Cranbourne West, Cranbourne East and the surrounding new estates, across the concerns that most often bring people in. Our psychologists work in a way that is respectful and inclusive of every background."
        concerns={[
          {
            title: "Anxiety and stress",
            body: "Including worry, panic and social anxiety.",
            Icon: Waves,
            accent: "sky",
            href: "/services/anxiety-therapy/",
          },
          {
            title: "Depression and low mood",
            body: "Compassionate support to help you feel like yourself again.",
            Icon: CloudRain,
            accent: "dawn",
            href: "/services/depression-counselling/",
          },
          {
            title: "Trauma and EMDR",
            body: "Gentle, paced support for the effects of difficult experiences.",
            Icon: Sparkles,
            accent: "ink",
            href: "/services/trauma-therapy/",
          },
          {
            title: "Counselling",
            body: "For relationships, grief and life change.",
            Icon: MessageCircle,
            accent: "sky",
            href: "/services/counselling/",
          },
          {
            title: "ADHD and autism assessments",
            body: "For children, teenagers and adults.",
            Icon: Puzzle,
            accent: "dawn",
            href: "/assessments/",
          },
          {
            title: "Cognitive assessments",
            body: "Understand strengths, challenges and how best to support them.",
            Icon: GraduationCap,
            accent: "ink",
            href: "/assessments/cognitive-assessment/",
          },
        ]}
        tone="paper"
        borderTop
      />

      <LocationLifestages
        heading="Support for Cranbourne"
        emphasis="families."
        intro="Families make up a big part of the Cranbourne community, so we support every stage of life. We match you with the psychologist whose experience best suits your situation."
        stages={[
          {
            title: "Adults",
            body: "Managing anxiety, low mood or stress — the pressures of everyday adult life.",
            image: "/images/adult.webp",
            href: "/adult-psychology-berwick/",
          },
          {
            title: "Teenagers",
            body: "Under pressure at school or socially, or navigating mood and identity.",
            image: "/images/teenager.webp",
            href: "/teenage-psychologist-berwick/",
          },
          {
            title: "Children and parents",
            body: "Gentle, family-inclusive care for younger minds.",
            image: "/images/children.webp",
            href: "/child-psychologist-berwick/",
          },
        ]}
        tone="mist"
        borderTop={false}
      />

      <LocationPromise
        heading="Prefer not to travel? Telehealth for"
        emphasis="Cranbourne."
        body="For many Cranbourne locals, telehealth is the easiest option. Through secure video you can see a registered psychologist from your own home — no drive, no waiting room — and the care is just as effective as meeting in person for most concerns."
        pillars={[
          {
            title: "From home, on your terms",
            body: "No drive, no waiting room, from your own space.",
            Icon: Home,
            accent: "sky",
          },
          {
            title: "Same evidence-based care",
            body: "Just as effective as meeting in person for most concerns.",
            Icon: ShieldCheck,
            accent: "dawn",
          },
          {
            title: "Mix and switch anytime",
            body: "Alternate between telehealth and in-person visits as it suits.",
            Icon: Shuffle,
            accent: "ink",
          },
        ]}
        tone="paper"
        borderTop
      />

      <AudienceFunding
        heading="Funding your"
        emphasis="sessions."
        variant={{
          kind: "bullets",
          items: [
            "Medicare, with a Mental Health Care Plan from your GP.",
            "NDIS, for participants whose plan includes psychology.",
            "Private, with no referral needed. Our Fees and Rebates page explains the options.",
          ],
        }}
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Common questions from Cranbourne"
        emphasis="locals."
        items={[
          {
            q: "Do you have a clinic in Cranbourne?",
            a: (
              <>
                Our clinic is in nearby Berwick, a short drive from
                Cranbourne, and we also offer telehealth across Victoria, so
                you can choose whichever is easier for you.
              </>
            ),
          },
          {
            q: "How far is the Berwick clinic from Cranbourne?",
            a: (
              <>
                It is a short and direct trip along the main roads. If you
                would rather not travel, telehealth means you do not have
                to.
              </>
            ),
          },
          {
            q: "Can I claim Medicare or use my NDIS plan?",
            a: (
              <>
                Yes to both. With a Mental Health Care Plan you may be
                eligible for Medicare rebates, and we welcome NDIS
                participants. Our{" "}
                <Link
                  href="/medicare-ndis-rebates/"
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  Fees and Rebates page
                </Link>{" "}
                has the detail.
              </>
            ),
          },
          {
            q: "Do you offer ADHD assessments for people in Cranbourne?",
            a: (
              <>
                Yes. We provide comprehensive ADHD and autism assessments
                for children, teenagers and adults, and Cranbourne clients
                are very welcome.
              </>
            ),
          },
        ]}
      />

      <AudienceCta
        heading="Close to Cranbourne and"
        emphasis="available now."
        intro="Whether you come to Berwick or meet us by telehealth, getting started is simple. Book online, or send a short enquiry and we will call you back."
        tone="mist"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
