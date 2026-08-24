import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion } from "@/components/ui/Accordion";
import { landingFaq } from "@/lib/content/faq";

export function LandingFaq() {
  return (
    <section className="border-t border-line bg-ivory-deep py-16 sm:py-24">
      <Container className="max-w-2xl">
        <Eyebrow>A Few Questions</Eyebrow>
        <h2 className="mt-6 text-[1.9rem] leading-[1.15] text-charcoal sm:text-[2.3rem]">Before you book.</h2>
        <div className="mt-10">
          <Accordion items={landingFaq} />
        </div>
      </Container>
    </section>
  );
}
