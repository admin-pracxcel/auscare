import type { Metadata } from "next";
import { ProfileHero } from "@/components/psychologist-profile/profile-hero";
import { HowTheyWork } from "@/components/psychologist-profile/how-they-work";
import { AreasOfFocus } from "@/components/psychologist-profile/areas-of-focus";
import { Qualifications } from "@/components/psychologist-profile/qualifications";
import { AvailabilityFunding } from "@/components/psychologist-profile/availability-funding";
import { ProfileCta } from "@/components/psychologist-profile/profile-cta";

const profile = {
  firstName: "Firstname",
  fullName: "Firstname Lastname",
  title: "Psychologist",
  image: "/images/team-plate-1.jpg",
  intro:
    "Firstname is a registered psychologist at AusCare Psychology in Berwick who works with adults and adolescents experiencing anxiety, stress and trauma. Firstname takes a warm, practical and collaborative approach, helping you understand what is happening and build skills that make a real difference in daily life. Firstname sees clients in person in Berwick and by telehealth across Victoria.",
  quickFacts: [
    "Adults & adolescents",
    "In person & telehealth",
    "English",
    "AHPRA registered",
  ],
  how: "Firstname practises evidence-based psychology, drawing on cognitive behavioural therapy, acceptance and commitment therapy, and trauma-focused approaches such as EMDR. Sessions are collaborative, unhurried and shaped around what you are hoping for, with practical tools you can use between visits.",
  areas: [
    { label: "Anxiety therapy", href: "/services/anxiety-therapy/" },
    { label: "Depression counselling", href: "/services/depression-counselling/" },
    { label: "Trauma therapy & EMDR", href: "/services/trauma-therapy/" },
    { label: "Counselling", href: "/services/counselling/" },
    { label: "ADHD assessment", href: "/assessments/adhd-assessment/" },
  ],
  qualifications: {
    qualifications: "Master of Psychology · Bachelor of Psychology (Hons)",
    registration: "PSY0001234567 · Registered with the Psychology Board of Australia",
    memberships: "Member of the Australian Psychological Society (APS)",
  },
  availability:
    "Monday through Friday, for in-person appointments at our Berwick clinic and telehealth appointments across Victoria",
};

export const metadata: Metadata = {
  title: `${profile.fullName}, ${profile.title} in Berwick | AusCare Psychology`,
  description: `${profile.fullName} is a registered psychologist at AusCare in Berwick, working with adults and adolescents. In person and telehealth. Book an appointment today.`,
};

export default function ProfilePage() {
  return (
    <>
      <ProfileHero
        firstName={profile.firstName}
        fullName={profile.fullName}
        title={profile.title}
        image={profile.image}
        intro={profile.intro}
        quickFacts={[...profile.quickFacts]}
      />
      <HowTheyWork firstName={profile.firstName} body={profile.how} />
      <AreasOfFocus areas={profile.areas} />
      <Qualifications rows={profile.qualifications} />
      <AvailabilityFunding
        firstName={profile.firstName}
        availability={profile.availability}
      />
      <ProfileCta firstName={profile.firstName} />
    </>
  );
}
