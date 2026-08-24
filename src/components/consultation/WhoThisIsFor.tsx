import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const audiencePoints = [
  "You're unsure what treatment — if any — you actually need.",
  "You feel overwhelmed by all the options out there.",
  "You want professional guidance before spending money on anything.",
  "You'd rather have a calm, private conversation than a sales appointment.",
];

export function WhoThisIsFor() {
  return (
    <section className="border-t border-line py-16 sm:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <Eyebrow>Is This For You?</Eyebrow>
          <h2 className="mt-6 max-w-md text-[1.9rem] leading-[1.15] text-charcoal sm:text-[2.3rem]">
            This consultation tends to help most when:
          </h2>
          <ul className="mt-9 flex flex-col gap-4">
            {audiencePoints.map((point) => (
              <li key={point} className="flex gap-4 border-t border-line pt-4 text-[0.98rem] leading-relaxed text-charcoal-soft">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
          <Image
            src="/images/vases-flower.jpg"
            alt="A quiet still life of two ceramic vessels and a single dried flower, evoking restraint and calm"
            fill
            sizes="(min-width: 1024px) 32rem, 90vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}
