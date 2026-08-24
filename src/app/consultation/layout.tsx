import { LandingHeader } from "@/components/layout/LandingHeader";
import { LandingFooter } from "@/components/layout/LandingFooter";

export default function ConsultationLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LandingHeader />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <LandingFooter />
    </>
  );
}
