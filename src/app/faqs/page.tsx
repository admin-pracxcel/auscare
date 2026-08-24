import type { Metadata } from "next";
import Link from "next/link";
import { FaqsHero } from "@/components/faqs/faqs-hero";
import { FaqGroup } from "@/components/faqs/faq-group";
import { FaqsCta } from "@/components/faqs/faqs-cta";

export const metadata: Metadata = {
  title: "Frequently Asked Questions | AusCare Psychology Berwick",
  description:
    "Answers to common questions about seeing a psychologist at AusCare in Berwick, including referrals, Medicare rebates, telehealth, first appointments and confidentiality.",
};

export default function FaqsPage() {
  return (
    <>
      <FaqsHero />

      <FaqGroup
        tone="mist"
        heading="Getting"
        emphasis="started."
        items={[
          {
            q: "Do I need a referral to see a psychologist?",
            a: (
              <>
                No. You can book privately at any time without a referral. A
                referral and Mental Health Care Plan from your GP are only
                needed if you would like to claim a Medicare rebate.
              </>
            ),
          },
          {
            q: "How do I make my first appointment?",
            a: (
              <>
                You can book online in a couple of minutes, or send us an
                enquiry and we will call you back to arrange a suitable
                time. If you are not sure which service or psychologist
                fits, we will help you choose.
              </>
            ),
          },
          {
            q: "What happens in the first session?",
            a: (
              <>
                The first session is mostly about getting to know you and
                understanding what has brought you in. There is no pressure
                to share more than you are comfortable with, and by the end
                you and your psychologist will have a simple plan for where
                to begin.
              </>
            ),
          },
        ]}
      />

      <FaqGroup
        tone="paper"
        borderTop
        heading="Fees &"
        emphasis="rebates."
        items={[
          {
            q: "How much does it cost to see a psychologist?",
            a: (
              <>
                We keep our fees clear and confirm the exact cost with you
                before your first appointment. Our{" "}
                <Link
                  href="/medicare-ndis-rebates/"
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  Fees and Rebates page
                </Link>{" "}
                explains how Medicare, NDIS and private options work.
              </>
            ),
          },
          {
            q: "Can I get a Medicare rebate?",
            a: (
              <>
                Yes, if you have a Mental Health Care Plan from your GP.
                Our{" "}
                <Link
                  href="/medicare-mental-health-care-plan/"
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  guide to Mental Health Care Plans
                </Link>{" "}
                explains how to get one.
              </>
            ),
          },
          {
            q: "Do you see NDIS clients?",
            a: (
              <>
                Yes. We work with self-managed and plan-managed
                participants whose plans include psychology. We are not
                currently set up for agency-managed (NDIA-managed) plans.
                Our{" "}
                <Link
                  href="/ndis-psychology/"
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  NDIS psychology page
                </Link>{" "}
                explains how to get started.
              </>
            ),
          },
        ]}
      />

      <FaqGroup
        tone="mist"
        heading="Sessions &"
        emphasis="privacy."
        items={[
          {
            q: "Do you offer telehealth?",
            a: (
              <>
                Yes. We offer secure video sessions across Victoria for most
                services. Our{" "}
                <Link
                  href="/services/telehealth-psychology/"
                  className="text-sky-deep underline underline-offset-2 hover:text-ink"
                >
                  telehealth page
                </Link>{" "}
                explains how it works.
              </>
            ),
          },
          {
            q: "Is what I share confidential?",
            a: (
              <>
                Yes. What you discuss with your psychologist is private and
                protected, within the usual legal and ethical limits that
                exist to keep people safe. Your psychologist will explain
                these clearly at the start.
              </>
            ),
          },
          {
            q: "What are your opening hours?",
            a: <>We are open Monday to Friday, 8am to 6pm.</>,
          },
        ]}
      />

      <FaqsCta />
    </>
  );
}
