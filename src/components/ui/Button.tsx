import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.95rem] font-medium tracking-[0.01em] transition-all duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 min-h-[48px]";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-charcoal text-ivory hover:bg-accent shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-lift)] hover:-translate-y-0.5",
  secondary:
    "bg-transparent text-charcoal border border-charcoal/25 hover:border-charcoal hover:-translate-y-0.5",
  ghost: "bg-transparent text-charcoal underline underline-offset-4 decoration-charcoal/30 hover:decoration-accent hover:text-accent",
};

export function Button({
  href,
  variant = "primary",
  className,
  children,
  type,
  onClick,
  disabled,
}: {
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  onClick?: () => void;
  disabled?: boolean;
}) {
  const classes = cn(base, variants[variant], disabled && "opacity-50 pointer-events-none", className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type ?? "button"} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}
