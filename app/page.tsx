import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { Button } from "@/components/ui/Button";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-16 text-center">
      <Logo className="scale-110" />

      <div className="max-w-lg">
        <p className="wh-label mb-3 text-hazard-500">Sprint 01 — Fondations</p>
        <h1 className="font-display text-4xl uppercase leading-[1.05] tracking-[0.01em] text-paper-50 sm:text-5xl">
          Le terminal de votre entrepôt
        </h1>
        <p className="mt-4 text-[15px] leading-relaxed text-concrete-300">
          Comptes, sessions et accès sécurisés — la base de WarehouseOS avant
          l&apos;arrivée des produits et du stock.
        </p>
      </div>

      <div className="wh-barcode h-5 w-40" aria-hidden="true" />

      <div className="flex flex-col gap-3 sm:flex-row">
        <Link href="/login">
          <Button>Se connecter</Button>
        </Link>
        <Link href="/register">
          <Button variant="secondary">Créer un compte</Button>
        </Link>
      </div>
    </div>
  );
}
