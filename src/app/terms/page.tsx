import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy/policy-page";

export const metadata: Metadata = {
  title: "Website Terms of Use | AusCare Psychology",
  description:
    "Terms of use for the AusCare Psychology website, including the limits of the general information provided here.",
};

export default function TermsPage() {
  return (
    <PolicyPage
      eyebrow="Compliance"
      title="Website Terms of"
      emphasis="Use."
      intro="These terms cover the use of the AusCare Psychology website, including the limits of the general information provided here, which is not a substitute for personalised professional advice."
      slug="/terms/"
    />
  );
}
