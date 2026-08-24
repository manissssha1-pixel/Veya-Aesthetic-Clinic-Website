import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 text-[0.75rem] font-medium uppercase tracking-[0.18em] text-accent",
        className
      )}
    >
      <span aria-hidden className="h-px w-6 bg-accent" />
      {children}
    </span>
  );
}
