import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCta() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal className="flex flex-col items-start gap-8 border-t border-charcoal/15 pt-14 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="text-[2.2rem] leading-[1.12] text-charcoal sm:text-[2.9rem]">
              Your first step doesn&apos;t have to be a treatment.
            </h2>
            <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-charcoal-soft">
              It can just be a conversation. Come with your questions, not a decision already made.
            </p>
          </div>
          <Button href="/consultation" variant="primary" className="shrink-0">
            Book Your Consultation
          </Button>
        </Reveal>
      </Container>
    </section>
  );
}
