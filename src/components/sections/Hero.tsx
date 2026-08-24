import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-20 pt-14 sm:pb-28 sm:pt-20">
      <Container className="grid items-end gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        <div className="max-w-xl">
          <Eyebrow>Veya Aesthetic Clinic</Eyebrow>
          <h1 className="mt-6 text-[2.75rem] leading-[1.06] tracking-[-0.02em] text-charcoal sm:text-[3.4rem] lg:text-[3.9rem]">
            Feel more like yourself in your skin.
          </h1>
          <p className="mt-7 max-w-md text-[1.1rem] leading-relaxed text-charcoal-soft">
            Thoughtful aesthetic care starts with understanding what your skin actually needs — not selling you a
            treatment.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Button href="/consultation" variant="primary">
              Book a Consultation
            </Button>
            <Button href="#treatments" variant="secondary">
              Explore Treatments
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="relative ml-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2px] sm:aspect-[3/4]">
            <Image
              src="/images/hero-portrait.jpg"
              alt="Close portrait of a woman with natural, healthy-looking skin and a calm expression, looking slightly off camera"
              fill
              priority
              sizes="(min-width: 1024px) 32rem, 90vw"
              className="object-cover"
            />
          </div>
          <div
            aria-hidden
            className="absolute -bottom-6 -left-6 hidden h-28 w-28 rounded-full border border-accent/40 sm:block"
          />
        </div>
      </Container>
    </section>
  );
}
