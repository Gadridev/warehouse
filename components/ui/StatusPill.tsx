import { cn } from "@/lib/utils";

export function StatusPill({
  label,
  tone = "go",
}: {
  label: string;
  tone?: "go" | "hazard" | "signal";
}) {
  const dot = {
    go: "bg-go-500",
    hazard: "bg-hazard-500",
    signal: "bg-signal-500",
  }[tone];

  return (
    <span className="inline-flex items-center gap-2 border border-steel-700 bg-steel-900 px-3 py-1">
      <span className={cn("h-1.5 w-1.5 rounded-full", dot)} aria-hidden="true" />
      <span className="wh-label">{label}</span>
    </span>
  );
}
