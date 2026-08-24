import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { homeFaq } from "@/lib/content/faq";

export function Faq() {
  return (
    <section id="faq" className="bg-ivory-deep py-24 sm:py-32">
      <Container className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
        <Reveal>
          <Eyebrow>Questions</Eyebrow>
          <h2 className="mt-6 text-[2.1rem] leading-[1.15] text-charcoal sm:text-[2.4rem]">
            Answers before you have to ask.
          </h2>
        </Reveal>
        <Reveal delay={80}>
          <Accordion items={homeFaq} />
        </Reveal>
      </Container>
    </section>
  );
}
