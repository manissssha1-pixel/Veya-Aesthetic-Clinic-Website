import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";

export function EditorialBreak() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <Reveal className="relative">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2px] sm:aspect-[21/9]">
            <Image
              src="/images/editorial-profile.jpg"
              alt="Editorial profile portrait of a woman with closed eyes against a warm, neutral backdrop, conveying calm"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/0 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 sm:p-14">
              <p className="max-w-2xl font-display text-[1.6rem] leading-[1.3] text-ivory sm:text-[2.15rem]">
                Good aesthetic care is judged as much by what it doesn&apos;t rush you into as by what it
                achieves.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
