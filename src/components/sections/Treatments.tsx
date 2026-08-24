import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { treatmentCategories } from "@/lib/content/treatments";

export function Treatments() {
  return (
    <section id="treatments" className="py-24 sm:py-32">
      <Container className="grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <div className="lg:sticky lg:top-28">
            <Eyebrow>Areas of Focus</Eyebrow>
            <h2 className="mt-6 text-[2.1rem] leading-[1.15] text-charcoal sm:text-[2.6rem]">
              A few areas we spend the most time discussing.
            </h2>
            <p className="mt-6 max-w-sm text-[1.02rem] leading-relaxed text-charcoal-soft">
              These are starting points for conversation, not a menu to choose from on your own. What&apos;s
              suitable for you depends on your skin and your consultation.
            </p>
            <div className="relative mt-10 hidden aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2px] lg:block">
              <Image
                src="/images/facial-treatment.jpg"
                alt="A calm skin treatment in progress at a spa-like clinic setting"
                fill
                sizes="24rem"
                className="object-cover"
              />
            </div>
          </div>
        </Reveal>

        <div>
          {treatmentCategories.map((treatment, index) => (
            <Reveal key={treatment.name} delay={index * 80}>
              <div className="group border-t border-line py-8 first:border-t last:border-b">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
                  <div className="flex items-baseline gap-5">
                    <span className="font-display text-lg text-accent">{String(index + 1).padStart(2, "0")}</span>
                    <h3 className="font-display text-2xl text-charcoal sm:text-[1.65rem]">{treatment.name}</h3>
                  </div>
                  <span className="text-sm text-stone sm:text-right">{treatment.summary}</span>
                </div>
                <p className="mt-4 max-w-2xl text-[0.98rem] leading-relaxed text-charcoal-soft sm:pl-[3.1rem]">
                  {treatment.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
