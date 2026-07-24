import { cn } from "@/lib/utils";

interface AlertBannerProps {
  tone?: "caution" | "go";
  children: React.ReactNode;
  className?: string;
}

export function AlertBanner({ tone = "caution", children, className }: AlertBannerProps) {
  const toneStyles =
    tone === "caution"
      ? "border-caution-500/50 bg-caution-500/10 text-caution-400"
      : "border-go-500/50 bg-go-500/10 text-go-400";

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2.5 border px-3.5 py-3 text-[13px] leading-relaxed",
        toneStyles,
        className,
      )}
    >
      <span aria-hidden="true" className="mt-px">
        {tone === "caution" ? "⚠" : "✓"}
      </span>
      <span>{children}</span>
    </div>
  );
}
