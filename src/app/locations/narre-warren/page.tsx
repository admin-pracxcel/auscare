import type { Metadata } from "next";
import Link from "next/link";
import {
  Waves,
  CloudRain,
  Sparkles,
  MessageCircle,
  Puzzle,
  GraduationCap,
} from "lucide-react";
import { LocationHero } from "@/components/location/location-hero";
import { LocationFormat } from "@/components/location/location-format";
import { LocationConcerns } from "@/components/location/location-concerns";
import { LocationLifestages } from "@/components/location/location-lifestages";
import { ServiceFormat } from "@/components/service/service-format";
import { AudienceFunding } from "@/components/audience/audience-funding";
import { AudienceCta } from "@/components/audience/audience-cta";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Psychologist Narre Warren | AusCare Psychology",
  description:
    "A psychologist for Narre Warren, right next door in Berwick. Anxiety, depression, trauma and assessments for adults, teens and children. Telehealth, Medicare and NDIS welcome.",
};

export default function NarreWarrenLocationPage() {
  return (
    <>
      <LocationHero
        eyebrow="Psychologist Narre Warren"
        title="Warm support"
        emphasis="right next door."
        body="For those seeking a psychologist Narre Warren locals can reach quickly, AusCare Psychology is practically next door in Berwick, offering face-to-face appointments and telehealth across Victoria. Narre Warren sits right alongside Berwick, so for most of the suburb we are only a few minutes away, which makes fitting a session around work, school pick-ups or a busy family week genuinely easy."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
        suburb="Narre Warren"
        region="City of Casey · Melbourne"
        variant="satellite"
        travelNote="Minutes away in our Berwick clinic"
      />

      <LocationFormat
        heading="Just minutes from"
        emphasis="Narre Warren."
        intro="Because Narre Warren and Berwick share a border, getting to our clinic is quick and simple from across the suburb, including the Fountain Gate area and the surrounding estates. If coming in is ever inconvenient, telehealth lets you meet your psychologist by secure video from home, with the same quality of care."
        inPersonBody="Our Berwick clinic borders Narre Warren, so for most of the suburb we are only a few minutes away."
        telehealthBody="If coming in is ever inconvenient, meet your psychologist by secure video from home, with the same quality of care."
        tone="mist"
        borderTop={false}
      />

      <LocationConcerns
        heading="How we help Narre Warren"
        emphasis="locals."
        intro="We support adults and young people from Narre Warren, Narre Warren North and Narre Warren South across the concerns that most often bring people to a psychologist."
        concerns={[
          {
            title: "Anxiety",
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
            title: "Trauma therapy and EMDR",
            body: "Gentle, careful therapy for difficult experiences.",
            Icon: Sparkles,
            accent: "ink",
            href: "/services/trauma-therapy/",
          },
          {
            title: "Counselling",
            body: "For stress, grief, relationships and change.",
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
        heading="Support for Narre Warren"
        emphasis="families."
        intro="Narre Warren is a busy, family-heavy community, and we care for every stage of life. Whatever is going on, we will pair you with the right psychologist."
        stages={[
          {
            title: "Adults",
            body: "Anxiety, depression, trauma and stress — the pressures of everyday adult life.",
            image: "/images/adult.webp",
            href: "/adult-psychology-berwick/",
          },
          {
            title: "Teenagers",
            body: "Managing school, mood and identity, with calm and relatable support.",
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

      <ServiceFormat
        heading="In person or by"
        emphasis="telehealth."
        body="Being so close to Berwick, most Narre Warren locals find in-person visits easy. Telehealth is there as well for the weeks when it is simpler to meet from home, and you can move between the two however suits you."
        tone="paper"
        borderTop
        showBookButton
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
        heading="Common questions from Narre Warren"
        emphasis="locals."
        items={[
          {
            q: "How close is your clinic to Narre Warren?",
            a: (
              <>
                Very close. Our Berwick clinic borders Narre Warren, so for
                most of the suburb we are only a few minutes away.
              </>
            ),
          },
          {
            q: "Do I need a referral?",
            a: (
              <>
                No. You can{" "}
                <Link
                  href={site.bookingUrl}
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  book privately
                </Link>{" "}
                at any time. A Mental Health Care Plan from your GP is only
                needed if you would like to claim a Medicare rebate.
              </>
            ),
          },
          {
            q: "Do you see children and teenagers from Narre Warren?",
            a: (
              <>
                Yes. We work with children, teenagers and adults, and we
                will match your family with the right psychologist.
              </>
            ),
          },
          {
            q: "Can I have my sessions by telehealth instead?",
            a: (
              <>
                Absolutely. We offer secure video sessions across Victoria,
                and you can mix telehealth with in-person visits whenever
                you like.
              </>
            ),
          },
        ]}
      />

      <AudienceCta
        heading="Close to Narre Warren and"
        emphasis="here to help."
        intro="If you are looking for a psychologist near Narre Warren, we would love to help. Book online in a couple of minutes, or send a short enquiry and we will call you back."
        tone="mist"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
