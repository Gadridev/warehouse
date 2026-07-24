import { cn } from "@/lib/utils";

interface FieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  hint?: string;
  error?: string;
}

export function Field({ label, hint, error, id, className, ...props }: FieldProps) {
  const inputId = id ?? props.name;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label htmlFor={inputId} className="wh-label">
          {label}
        </label>
        {hint && <span className="text-[11px] text-concrete-500">{hint}</span>}
      </div>
      <input
        id={inputId}
        className={cn(
          "border bg-steel-850 px-3.5 py-2.5 text-[15px] text-paper-50 placeholder:text-concrete-500",
          "outline-none transition-colors duration-150",
          error
            ? "border-caution-500/70 focus:border-caution-500"
            : "border-steel-700 focus:border-hazard-500",
          className,
        )}
        aria-invalid={!!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error && (
        <p id={`${inputId}-error`} className="flex items-center gap-1.5 text-[12.5px] text-caution-400">
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </div>
  );
}
