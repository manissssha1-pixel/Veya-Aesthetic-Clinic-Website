import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const differentiators = [
  {
    title: "Thoughtful consultations",
    body: "Unhurried appointments built around listening before advising.",
  },
  {
    title: "Individual treatment planning",
    body: "Recommendations shaped by your skin and goals, not a standard package.",
  },
  {
    title: "Clear expectations",
    body: "Honest conversations about what a treatment can and can't do for you.",
  },
  {
    title: "A calm, private experience",
    body: "Appointments designed to feel unrushed from arrival to departure.",
  },
  {
    title: "A no-pressure approach",
    body: "You decide on your own timeline — we're not tracking a sales target.",
  },
];

export function WhyVeya() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal>
          <Eyebrow>Why Veya</Eyebrow>
          <h2 className="mt-6 text-[2.1rem] leading-[1.15] text-charcoal sm:text-[2.6rem]">
            What we try to get right, every time.
          </h2>

          <dl className="mt-10 flex flex-col gap-6">
            {differentiators.map((item) => (
              <div key={item.title} className="border-t border-line pt-5">
                <dt className="font-display text-xl text-charcoal">{item.title}</dt>
                <dd className="mt-2 text-[0.98rem] leading-relaxed text-charcoal-soft">{item.body}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal delay={100} className="relative order-first lg:order-last">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px]">
            <Image
              src="/images/portrait-bw.jpg"
              alt="Calm black and white portrait of a woman looking directly at the camera"
              fill
              sizes="(min-width: 1024px) 36rem, 90vw"
              className="object-cover grayscale"
            />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
