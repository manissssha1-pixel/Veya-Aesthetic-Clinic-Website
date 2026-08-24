import { Container } from "@/components/ui/Container";

const points = [
  { title: "No pressure", body: "This is a conversation, not a sales pitch." },
  { title: "Private, one-on-one", body: "Just you and our team — no waiting room audience." },
  { title: "Personalized guidance", body: "Based on your skin and concerns, not a generic script." },
  { title: "No treatment required", body: "You don't need to know what you want yet." },
];

export function Reassurance() {
  return (
    <section className="border-t border-line bg-ivory-deep py-16 sm:py-20">
      <Container className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {points.map((point) => (
          <div key={point.title}>
            <h2 className="font-display text-lg text-charcoal">{point.title}</h2>
            <p className="mt-2 text-[0.92rem] leading-relaxed text-charcoal-soft">{point.body}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
