import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  fullWidth?: boolean;
}

const variantStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  primary:
    "bg-hazard-500 text-graphite-950 hover:bg-hazard-400 border border-hazard-500",
  secondary:
    "bg-transparent text-paper-50 border border-steel-600 hover:border-concrete-300 hover:bg-steel-850",
  ghost:
    "bg-transparent text-concrete-300 border border-transparent hover:text-paper-50 hover:bg-steel-850",
  danger:
    "bg-transparent text-caution-400 border border-caution-500/50 hover:bg-caution-500/10",
};

export function Button({
  variant = "primary",
  fullWidth,
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 px-5 py-2.5",
        "font-display text-sm font-semibold uppercase tracking-[0.08em]",
        "transition-colors duration-150 cursor-pointer",
        "disabled:cursor-not-allowed disabled:opacity-40",
        fullWidth && "w-full",
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}
