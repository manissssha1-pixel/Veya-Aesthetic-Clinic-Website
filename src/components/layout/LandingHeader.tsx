import { Container } from "@/components/ui/Container";

export function LandingHeader() {
  return (
    <header className="w-full border-b border-line">
      <Container className="flex h-18 items-center justify-between py-4">
        <span className="font-display text-2xl tracking-tight text-charcoal">Veya</span>
        <span className="hidden text-xs font-medium uppercase tracking-[0.14em] text-stone sm:block">
          Free Skin Confidence Consultation
        </span>
      </Container>
    </header>
  );
}
