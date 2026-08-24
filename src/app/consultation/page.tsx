import type { Metadata } from "next";
import { LandingHero } from "@/components/consultation/LandingHero";
import { Reassurance } from "@/components/consultation/Reassurance";
import { ProcessSteps } from "@/components/consultation/ProcessSteps";
import { WhoThisIsFor } from "@/components/consultation/WhoThisIsFor";
import { LandingFaq } from "@/components/consultation/LandingFaq";
import { LandingFinalCta } from "@/components/consultation/LandingFinalCta";

export const metadata: Metadata = {
  title: "Free Skin Confidence Consultation | Veya Aesthetic Clinic",
  description:
    "Not sure what your skin needs? Book a free, no-pressure Skin Confidence Consultation with Veya Aesthetic Clinic before deciding on any treatment.",
  alternates: { canonical: "/consultation" },
  robots: { index: true, follow: true },
};

export default function ConsultationPage() {
  return (
    <>
      <LandingHero />
      <Reassurance />
      <ProcessSteps />
      <WhoThisIsFor />
      <LandingFaq />
      <LandingFinalCta />
    </>
  );
}
