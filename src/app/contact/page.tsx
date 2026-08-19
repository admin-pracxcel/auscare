import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/contact-hero";
import { ContactWays } from "@/components/contact/contact-ways";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactCta } from "@/components/contact/contact-cta";
import { CrisisStrip } from "@/components/service/crisis-strip";

export const metadata: Metadata = {
  title: "Contact Us | AusCare Psychology Berwick",
  description:
    "Get in touch with AusCare Psychology in Berwick. Book an appointment, ask about availability, or call us Monday to Friday, 8am to 6pm.",
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactWays />
      <ContactForm />
      <CrisisStrip
        heading="In an"
        emphasis="emergency."
        body="If you or someone else is in immediate danger, please call 000. If you need to talk to someone right now, Lifeline is available any time on 13 11 14. We provide scheduled appointments rather than crisis or emergency care."
      />
      <ContactCta />
    </>
  );
}
