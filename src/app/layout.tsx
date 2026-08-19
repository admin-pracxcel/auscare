import type { Metadata } from "next";
import { Inter, Fraunces } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MobileActionBar } from "@/components/layout/mobile-action-bar";
import { RevealOnScroll } from "@/components/primitives/reveal-on-scroll";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  style: ["italic"],
  weight: ["300", "400"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://auscarepsychology.com.au"),
  title: {
    default: "Psychologist Berwick | AusCare Psychology",
    template: "%s | AusCare Psychology",
  },
  description:
    "Caring, evidence-based psychology in Berwick for anxiety, depression, trauma and assessments. Medicare rebates, NDIS welcome, telehealth across Victoria.",
  icons: { icon: "/favicon.png" },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    type: "website",
    siteName: "AusCare Psychology",
    locale: "en_AU",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${inter.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <RevealOnScroll />
      </body>
    </html>
  );
}
