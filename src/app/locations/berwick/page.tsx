import type { Metadata } from "next";
import Link from "next/link";
import {
  Waves,
  CloudRain,
  Sparkles,
  MessageCircle,
  Puzzle,
  MonitorSmartphone,
} from "lucide-react";
import { LocationHero } from "@/components/location/location-hero";
import { LocationPromise } from "@/components/location/location-promise";
import { LocationVisit } from "@/components/location/location-visit";
import { LocationConcerns } from "@/components/location/location-concerns";
import { LocationLifestages } from "@/components/location/location-lifestages";
import { LocationFormat } from "@/components/location/location-format";
import { LocationNearby } from "@/components/location/location-nearby";
import { AudienceFunding } from "@/components/audience/audience-funding";
import { AudienceCta } from "@/components/audience/audience-cta";
import { FaqGroup } from "@/components/faqs/faq-group";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Psychologist Berwick | AusCare Psychology Clinic",
  description:
    "AusCare Psychology is a welcoming psychology clinic in Berwick for adults, teens and children. Anxiety, depression, trauma and assessments. Medicare and NDIS, telehealth too.",
};

export default function BerwickLocationPage() {
  return (
    <>
      <LocationHero
        eyebrow="Psychologist Berwick"
        title="Your local"
        emphasis="AusCare clinic."
        body="AusCare Psychology is the psychologist Berwick locals can visit close to home, and we are proud to call Berwick home. Sitting in the heart of the City of Casey, one of the fastest growing communities in Melbourne, our clinic gives local families, professionals and young people easy access to quality psychological care, without the long waits or the drive into the city. Whether you have lived in Berwick for years or your family is one of the many that has recently moved into the area, we are a warm and genuinely local place to start."
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Get directions", href: "/contact/" },
        ]}
        suburb="Berwick"
        region="City of Casey · VIC 3806"
        nearbyCount={5}
      />

      <LocationPromise
        heading="A local clinic, not a"
        emphasis="call centre."
        body="Berwick has grown quickly, and good psychology appointments have not always kept pace with the community's needs. We opened to change that — with genuine local availability and continuity of care."
      />

      <LocationVisit tone="paper" borderTop />

      <LocationConcerns
        heading="How we help the Berwick"
        emphasis="community."
        intro="At our Berwick clinic we support adults and young people across the full range of everyday and more complex concerns. Whatever has brought you in, there is a place to start."
        concerns={[
          {
            title: "Anxiety therapy",
            body: "For worry, panic and constant tension.",
            Icon: Waves,
            accent: "sky",
            href: "/services/anxiety-therapy/",
          },
          {
            title: "Depression counselling",
            body: "For low mood and loss of motivation.",
            Icon: CloudRain,
            accent: "dawn",
            href: "/services/depression-counselling/",
          },
          {
            title: "Trauma therapy and EMDR",
            body: "For the effects of difficult experiences.",
            Icon: Sparkles,
            accent: "ink",
            href: "/services/trauma-therapy/",
          },
          {
            title: "Counselling",
            body: "For stress, grief, relationships and life change.",
            Icon: MessageCircle,
            accent: "sky",
            href: "/services/counselling/",
          },
          {
            title: "ADHD, autism and cognitive assessments",
            body: "For clarity on attention, learning and development.",
            Icon: Puzzle,
            accent: "dawn",
            href: "/assessments/",
          },
          {
            title: "Telehealth psychology",
            body: "When coming in is not convenient.",
            Icon: MonitorSmartphone,
            accent: "ink",
            href: "/services/telehealth-psychology/",
          },
        ]}
        tone="mist"
        borderTop={false}
      />

      <LocationLifestages
        heading="Support for every stage of life in"
        emphasis="Berwick."
        intro="Good support looks a little different at each age, so we match our care to the person. Berwick is a young, family-focused community, and we have built the practice with that in mind."
        stages={[
          {
            title: "Adults",
            body: "Anxiety, depression, trauma, stress and the pressures of everyday adult life.",
            image: "/images/adult.webp",
            href: "/adult-psychology-berwick/",
          },
          {
            title: "Teenagers",
            body: "Calm, relatable support for school, mood, friendships and identity.",
            image: "/images/teenager.webp",
            href: "/teenage-psychologist-berwick/",
          },
          {
            title: "Children and families",
            body: "Gentle, family-inclusive care for younger minds.",
            image: "/images/children.webp",
            href: "/child-psychologist-berwick/",
          },
        ]}
        tone="paper"
        borderTop
      />

      <LocationFormat
        heading="In person in Berwick, or by"
        emphasis="telehealth across Victoria."
        inPersonBody="Being local means you can pop in for face-to-face sessions in a calm, private consulting room."
        telehealthBody="On the weeks when getting out is harder, telehealth is there. You can switch between the two whenever it suits your life."
        tone="mist"
        borderTop={false}
      />

      <LocationNearby
        heading="Serving Berwick and the"
        emphasis="surrounding suburbs."
        intro="As well as Berwick itself, we welcome clients from the neighbouring suburbs of the City of Casey and the surrounding growth corridor."
        areas={[
          { name: "Narre Warren", caption: "City of Casey" },
          { name: "Cranbourne", caption: "City of Casey" },
          { name: "Clyde North", caption: "City of Casey" },
          { name: "Hampton Park", caption: "City of Casey" },
          { name: "Beaconsfield", caption: "Cardinia Shire" },
        ]}
        tone="paper"
        borderTop
      />

      <AudienceFunding
        heading="Funding your care in"
        emphasis="Berwick."
        variant={{
          kind: "bullets",
          items: [
            "Medicare — with a Mental Health Care Plan from your GP, you may be eligible for a rebate on a set number of sessions each calendar year.",
            "NDIS — we welcome NDIS participants and work to the goals in your plan.",
            "Private — no referral needed, with complete flexibility. Our Fees and Rebates page explains the options.",
          ],
        }}
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Common questions from"
        emphasis="Berwick locals."
        items={[
          {
            q: "Where exactly is your Berwick clinic?",
            a: (
              <>
                We are located in Berwick, VIC 3806, within easy reach of the
                surrounding Casey suburbs. Exact street and nearest landmark
                will be confirmed once the lease is finalised.
              </>
            ),
          },
          {
            q: "How quickly can I get an appointment in Berwick?",
            a: (
              <>
                As a new clinic with genuine availability, we can usually
                offer you an appointment without a long wait, which is often
                not the case at longer-established local clinics.
              </>
            ),
          },
          {
            q: "Do I need a referral to see a psychologist in Berwick?",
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
                needed if you want to claim a Medicare rebate.
              </>
            ),
          },
          {
            q: "Do you see children and teenagers, not just adults?",
            a: (
              <>
                Yes. We work with adults, teenagers and children, and we
                will match you with the right psychologist for your family.
              </>
            ),
          },
        ]}
      />

      <AudienceCta
        heading="Local, welcoming and"
        emphasis="available now."
        intro="If you have been looking for a psychologist in Berwick, we would be glad to help. Book online in a couple of minutes, or send a short enquiry and we will call you back."
        tone="mist"
        ctas={[
          { label: "Book an appointment", href: site.bookingUrl },
          { label: "Enquire about availability", href: "/contact/" },
        ]}
      />
    </>
  );
}
