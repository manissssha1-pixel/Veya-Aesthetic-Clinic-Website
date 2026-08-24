import { Container } from "@/components/ui/Container";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

export function LandingHero() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-start lg:gap-16">
        <div className="max-w-lg">
          <h1 className="text-[2.3rem] leading-[1.12] tracking-[-0.01em] text-charcoal sm:text-[2.9rem] lg:text-[3.2rem]">
            Not sure what your skin actually needs?
          </h1>
          <p className="mt-6 text-[1.08rem] leading-relaxed text-charcoal-soft">
            Start with a calm conversation. Get guidance on your concerns before deciding whether a treatment is
            right for you.
          </p>

          <ul className="mt-8 flex flex-col gap-3 text-[0.95rem] text-charcoal-soft">
            <li className="flex items-center gap-3">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              Free, 15-minute consultation
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              No treatment decision required in advance
            </li>
            <li className="flex items-center gap-3">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
              No pressure, no obligation
            </li>
          </ul>
        </div>

        <div id="consultation-form" className="scroll-mt-8">
          <ConsultationForm />
        </div>
      </Container>
    </section>
  );
}
