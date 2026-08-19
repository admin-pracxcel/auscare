import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy/policy-page";

export const metadata: Metadata = {
  title: "Feedback and Complaints | AusCare Psychology",
  description:
    "We take your experience seriously and welcome feedback of every kind. Learn how to raise a complaint, what to expect, and the external bodies you may contact.",
};

export default function ComplaintsPage() {
  return (
    <PolicyPage
      eyebrow="Compliance"
      title="Feedback and"
      emphasis="Complaints."
      intro="We take your experience seriously and welcome feedback of every kind. If something has not met your expectations, you can raise it with us directly and we will listen and respond respectfully. This page sets out how to make a complaint, what to expect, and the external bodies you may also contact, including AHPRA."
      slug="/complaints/"
    />
  );
}
