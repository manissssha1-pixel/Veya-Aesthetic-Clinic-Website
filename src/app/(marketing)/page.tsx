import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Positioning } from "@/components/sections/Positioning";
import { ConsultationFirst } from "@/components/sections/ConsultationFirst";
import { Treatments } from "@/components/sections/Treatments";
import { EditorialBreak } from "@/components/sections/EditorialBreak";
import { WhyVeya } from "@/components/sections/WhyVeya";
import { Faq } from "@/components/sections/Faq";
import { FinalCta } from "@/components/sections/FinalCta";

export const metadata: Metadata = {
  title: "Veya Aesthetic Clinic | Thoughtful Aesthetic Care",
  description:
    "Consultation-first aesthetic care for fresher-looking skin. Individualized guidance, a conservative approach, and no pressure to decide before you're ready.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Positioning />
      <ConsultationFirst />
      <Treatments />
      <EditorialBreak />
      <WhyVeya />
      <Faq />
      <FinalCta />
    </>
  );
}
