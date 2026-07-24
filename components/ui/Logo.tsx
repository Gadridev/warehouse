import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span className="flex h-7 w-7 items-center justify-center border border-hazard-500 text-[13px] font-bold text-hazard-500">
        W
      </span>
      <span className="font-display text-lg font-semibold uppercase tracking-[0.04em] text-paper-50">
        Warehouse<span className="text-hazard-500">OS</span>
      </span>
    </span>
  );
}
