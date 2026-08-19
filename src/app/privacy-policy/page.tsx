import type { Metadata } from "next";
import { PolicyPage } from "@/components/policy/policy-page";

export const metadata: Metadata = {
  title: "Privacy Policy | AusCare Psychology",
  description:
    "AusCare Psychology is committed to protecting your privacy and handling your personal and health information in line with the Privacy Act 1988 and the Australian Privacy Principles.",
};

export default function PrivacyPage() {
  return (
    <PolicyPage
      eyebrow="Compliance"
      title="Privacy"
      emphasis="Policy."
      intro="AusCare Psychology is committed to protecting your privacy and handling your personal and health information in line with the Privacy Act 1988 and the Australian Privacy Principles. This page explains what information we collect, why we collect it, how we store and protect it, and how you can access it or raise a concern."
      slug="/privacy-policy/"
    />
  );
}
