import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

export function LandingFinalCta() {
  return (
    <section className="py-16 sm:py-24">
      <Container className="flex flex-col items-center gap-6 text-center">
        <h2 className="max-w-lg text-[2rem] leading-[1.15] text-charcoal sm:text-[2.5rem]">
          Ready to talk it through?
        </h2>
        <p className="max-w-md text-[1rem] leading-relaxed text-charcoal-soft">
          Book your free Skin Confidence Consultation — no pressure, no obligation.
        </p>
        <Button href="#consultation-form" variant="primary" className="mt-2">
          Book My Free Skin Confidence Consultation
        </Button>
      </Container>
    </section>
  );
}
