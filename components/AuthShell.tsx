import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

interface AuthShellProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}

export function AuthShell({ eyebrow, title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12 sm:px-6">
      <Link href="/" className="mb-8" aria-label="WarehouseOS home">
        <Logo />
      </Link>

      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <p className="wh-label mb-2 text-hazard-500">{eyebrow}</p>
          <h1 className="font-display text-2xl uppercase tracking-[0.01em] text-paper-50 sm:text-3xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-concrete-300">{subtitle}</p>
        </div>

        {children}

        <p className="mt-6 text-center text-sm text-concrete-500">{footer}</p>
      </div>
    </div>
  );
}
