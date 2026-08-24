import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";

const principles = [
  {
    title: "Consultation first",
    body: "Every relationship starts with a conversation, not a treatment plan already decided in advance.",
  },
  {
    title: "Individualized guidance",
    body: "Your skin, history, and goals shape the conversation — recommendations aren't generic.",
  },
  {
    title: "A conservative approach",
    body: "We'd rather suggest less than talk you into more than you need.",
  },
  {
    title: "A private experience",
    body: "Appointments are unhurried and confidential, without an audience or a queue.",
  },
];

export function Positioning() {
  return (
    <section id="philosophy" className="py-24 sm:py-32">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Our Philosophy</Eyebrow>
          <h2 className="mt-6 text-[2.1rem] leading-[1.15] text-charcoal sm:text-[2.6rem]">
            We&apos;d rather have an honest conversation than sell you a treatment.
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 90}>
              <div className="border-t border-line pt-6">
                <h3 className="font-display text-xl text-charcoal">{principle.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-charcoal-soft">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
