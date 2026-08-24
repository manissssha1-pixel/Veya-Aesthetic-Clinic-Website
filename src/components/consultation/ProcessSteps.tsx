import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const steps = [
  {
    title: "Tell us what you're hoping to improve.",
    body: "A short form — nothing clinical, just what's on your mind.",
  },
  {
    title: "Speak with our team about your concerns.",
    body: "A calm, focused conversation about your skin and what's realistic.",
  },
  {
    title: "Discuss possible next steps — only if appropriate for you.",
    body: "If there's nothing worth pursuing right now, we'll tell you that too.",
  },
];

export function ProcessSteps() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <Eyebrow>What Happens Next</Eyebrow>
        <h2 className="mt-6 max-w-lg text-[1.9rem] leading-[1.15] text-charcoal sm:text-[2.3rem]">
          Three simple steps. No commitment past the conversation.
        </h2>

        <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {steps.map((step, index) => (
            <li key={step.title} className="border-t border-line pt-6">
              <span className="font-display text-2xl text-accent">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-xl text-charcoal">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-charcoal-soft">{step.body}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
