import type { Metadata } from "next";
import { BookHero } from "@/components/book/book-hero";
import { BeforeYouBook } from "@/components/book/before-you-book";
import { BookingWidget } from "@/components/book/booking-widget";
import { TroubleCta } from "@/components/book/trouble-cta";

export const metadata: Metadata = {
  title: "Book an Appointment | AusCare Psychology Berwick",
  description:
    "Book your appointment with a psychologist at AusCare in Berwick, in person or by telehealth. Simple online booking, with Medicare and NDIS options.",
};

export default function BookPage() {
  return (
    <>
      <BookHero />
      <BeforeYouBook />
      <BookingWidget />
      <TroubleCta />
    </>
  );
}
