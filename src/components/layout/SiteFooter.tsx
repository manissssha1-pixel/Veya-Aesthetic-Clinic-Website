import Link from "next/link";
import { Container } from "@/components/ui/Container";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-ivory-deep">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <p className="font-display text-2xl text-charcoal">Veya</p>
          <p className="mt-4 max-w-xs text-[0.95rem] leading-relaxed text-charcoal-soft">
            Consultation-first aesthetic care. Individualized guidance, conservative recommendations, and no
            pressure to decide before you&apos;re ready.
          </p>
        </div>

        <nav aria-label="Site" className="flex flex-col gap-3 text-[0.95rem] text-charcoal-soft">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-stone">Explore</span>
          <Link href="/#philosophy" className="w-fit hover:text-accent">Philosophy</Link>
          <Link href="/#treatments" className="w-fit hover:text-accent">Treatments</Link>
          <Link href="/#faq" className="w-fit hover:text-accent">FAQ</Link>
          <Link href="/consultation" className="w-fit hover:text-accent">Book a Consultation</Link>
        </nav>

        <div className="flex flex-col gap-3 text-[0.95rem] text-charcoal-soft">
          <span className="text-xs font-medium uppercase tracking-[0.14em] text-stone">Visit</span>
          <p>By appointment only.</p>
          <p>Consultations available in person and by video.</p>
        </div>
      </Container>

      <Container className="flex flex-col gap-3 border-t border-line py-6 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Veya Aesthetic Clinic. All rights reserved.</p>
        <p>Individual suitability for any treatment is determined during consultation.</p>
      </Container>
    </footer>
  );
}
