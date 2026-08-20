import type { Metadata } from "next";
import { Zap, Send, Layers, HeartHandshake, ClipboardList } from "lucide-react";
import { ForGpsHero } from "@/components/for-gps/for-gps-hero";
import { LocationPromise } from "@/components/location/location-promise";
import { ServiceProcess } from "@/components/service/service-process";
import { AudienceApproach } from "@/components/audience/audience-approach";
import { AudienceCta } from "@/components/audience/audience-cta";

export const metadata: Metadata = {
  title: "For GPs & Referrers | AusCare Psychology Berwick",
  description:
    "Information for GPs and allied health professionals referring patients to AusCare Psychology in Berwick, including how to refer and our areas of care.",
};

export default function ForGpsPage() {
  return (
    <>
      <ForGpsHero
        eyebrow="For GPs & referrers"
        title="Information for GPs and"
        emphasis="referring professionals."
        body="Thank you for considering AusCare Psychology for your patients. We are a Berwick-based psychology practice supporting adults and young people across the City of Casey, and we work in genuine partnership with referring GPs and allied health colleagues to make sure patients receive timely, coordinated care."
        ctas={[
          { label: "Request referral form", href: "/contact/#enquiry-form" },
          { label: "Contact us to discuss a patient", href: "/contact/" },
        ]}
      />

      <LocationPromise
        heading="Why refer to"
        emphasis="AusCare."
        body="We have opened AusCare with GPs and allied health colleagues in mind — timely, transparent and clinically broad, so referrals land on solid ground."
        pillars={[
          {
            title: "Prompt availability",
            body: "Timely appointments for patients who are ready to engage.",
            Icon: Zap,
            accent: "sky",
          },
          {
            title: "Clear communication",
            body: "Updates back to you within the bounds of consent and privacy.",
            Icon: Send,
            accent: "dawn",
          },
          {
            title: "Breadth of care",
            body: "Evidence-based therapy across the common presentations, along with psychological assessments, in person and by telehealth.",
            Icon: Layers,
            accent: "ink",
          },
        ]}
      />

      <ServiceProcess
        heading="How to"
        emphasis="refer."
        steps={[
          {
            title: "Prepare a Mental Health Care Plan and referral",
            body: "For patients seeking Medicare rebates, prepare an MHCP and matching referral in the usual way.",
          },
          {
            title: "Address the referral",
            body: "Address it to AusCare Psychology, or to a named psychologist once our team pages are live.",
          },
          {
            title: "Send it securely",
            body: "We will confirm our secure referral channel shortly — email, fax or an online form — along with the referral form. In the meantime, contact us and we will make it easy.",
          },
        ]}
        tone="paper"
        borderTop
      />

      <AudienceApproach
        heading="Our areas of"
        emphasis="care."
        intro="Between our psychologists we cover the presentations most often referred by primary care in the southeast. The full team and their specific areas of focus are on our Psychologists page."
        values={[
          {
            title: "Therapy",
            body: "Anxiety, depression, trauma and EMDR, stress, grief and relationship difficulties.",
            Icon: HeartHandshake,
            accent: "sky",
          },
          {
            title: "Psychological assessments",
            body: "ADHD, autism and cognitive assessments for children, teenagers and adults.",
            Icon: ClipboardList,
            accent: "dawn",
          },
        ]}
        tone="mist"
        borderTop={false}
      />

      <AudienceCta
        heading="Refer with"
        emphasis="confidence."
        intro="Send through a referral, or get in touch first if you would like to discuss a patient before you do."
        ctas={[
          { label: "Request referral form", href: "/contact/#enquiry-form" },
          { label: "Contact us", href: "/contact/" },
        ]}
      />
    </>
  );
}
