import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const reasons = [
  "So you understand what's actually happening with your skin before deciding anything.",
  "So any recommendation is based on your history, not a generic treatment menu.",
  "So you have room to ask questions, disagree, or simply take time to think.",
  "So if a treatment isn't the right fit, we can say so — before it costs you anything.",
];

export function ConsultationFirst() {
  return (
    <section className="bg-ivory-deep py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative order-2 lg:order-1">
          <div className="relative aspect-[5/6] w-full overflow-hidden rounded-[2px]">
            <Image
              src="/images/waiting-room.jpg"
              alt="A calm, softly lit clinic seating area where a client sits reading, with no queue or rush"
              fill
              sizes="(min-width: 1024px) 40rem, 90vw"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal className="order-1 lg:order-2" delay={80}>
          <Eyebrow>Start Here</Eyebrow>
          <h2 className="mt-6 text-[2.1rem] leading-[1.15] text-charcoal sm:text-[2.6rem]">
            Start with a conversation, not a treatment.
          </h2>
          <p className="mt-6 max-w-lg text-[1.05rem] leading-relaxed text-charcoal-soft">
            It&apos;s tempting to skip straight to booking a procedure. But skin concerns are rarely as simple as
            they first appear — and the right next step depends on details a form can&apos;t capture. That&apos;s
            why every path at Veya begins the same way.
          </p>

          <ul className="mt-9 flex flex-col gap-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex gap-4 border-t border-line pt-4 text-[0.98rem] leading-relaxed text-charcoal-soft">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                {reason}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <Button href="/consultation" variant="primary">
              Book a Consultation
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
