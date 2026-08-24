import { Container } from "@/components/ui/Container";

export function LandingFooter() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col gap-2 text-xs text-stone sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Veya Aesthetic Clinic. All rights reserved.</p>
        <p>Individual suitability for any treatment is determined during consultation.</p>
      </Container>
    </footer>
  );
}
