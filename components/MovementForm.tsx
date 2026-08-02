"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";

interface ProductOption {
  _id: string;
  name: string;
  sku: string;
  quantity: number;
}

interface MovementFormProps {
  products: ProductOption[];
}

export function MovementForm({ products }: MovementFormProps) {
  const router = useRouter();
  console.log(products)
  const [productId, setProductId] = useState(products[0]?._id ?? "");
  const [type, setType] = useState<"IN" | "OUT">("IN");
  const [quantity, setQuantity] = useState("");
  const [note, setNote] = useState("");

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const selectedProduct = useMemo(
    () => products.find((p) => p._id === productId),
    [productId, products]
  );
  const currentStock = selectedProduct?.quantity ?? 0;

  const parsedQuantity = Number(quantity) || 0;
  const projectedStock = type === "IN" ? currentStock + parsedQuantity : currentStock - parsedQuantity;
  const exceedsStock = type === "OUT" && parsedQuantity > currentStock;

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);

    if (!productId) {
      setErrorMessage("Veuillez sélectionner un produit.");
      return;
    }

    if (exceedsStock) {
      setErrorMessage("La quantité de sortie ne peut pas dépasser le stock disponible.");
      return;
    }

    setIsSubmitting(true);
    console.log(productId)

    try {
      const res = await fetch("/api/movements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, type, quantity, note }),
      });
      

      const data = await res.json();
      console.log(data);
      if (!res.ok) {
        setErrorMessage(data.error || "Une erreur est survenue.");
        return;
      }

      router.push(`/products/${productId}`);
      router.refresh();
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
      {errorMessage && <AlertBanner tone="caution">{errorMessage}</AlertBanner>}

      {products.length === 0 && (
        <AlertBanner tone="caution">
          Aucun produit disponible. Créez un produit avant denregistrer un mouvement.
        </AlertBanner>
      )}

      <div className="flex flex-col gap-2">
        <label htmlFor="productId" className="wh-label text-concrete-300">
          Produit concerné
        </label>
        <select
          id="productId"
          name="productId"
          value={productId}
          onChange={(e) => setProductId(e.target.value)}
          required
          className="w-full border border-steel-700 bg-steel-900 px-3 py-2 font-mono text-sm text-paper-50 focus:border-hazard-500 focus:outline-none"
        >
          {products.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name} ({p.sku}) — {p.quantity} unités
            </option>
          ))}
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label className="wh-label text-concrete-300">Type de mouvement</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setType("IN")}
            className={`border px-4 py-3 text-sm font-medium uppercase tracking-[0.02em] transition-colors ${
              type === "IN"
                ? "border-go-500 bg-go-500/10 text-go-500"
                : "border-steel-700 bg-steel-900 text-concrete-300 hover:border-steel-600"
            }`}
          >
            Entrée (+)
          </button>
          <button
            type="button"
            onClick={() => setType("OUT")}
            className={`border px-4 py-3 text-sm font-medium uppercase tracking-[0.02em] transition-colors ${
              type === "OUT"
                ? "border-hazard-500 bg-hazard-500/10 text-hazard-500"
                : "border-steel-700 bg-steel-900 text-concrete-300 hover:border-steel-600"
            }`}
          >
            Sortie (-)
          </button>
        </div>
      </div>

      <Field
        label="Quantité"
        type="number"
        name="quantity"
        placeholder="10"
        value={quantity}
        onChange={(e) => setQuantity(e.target.value)}
        required
        min={1}
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="note" className="wh-label text-concrete-300">
          Note (optionnel)
        </label>
        <textarea
          id="note"
          name="note"
          rows={2}
          placeholder="Livraison fournisseur, inventaire annuel..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          className="w-full border border-steel-700 bg-steel-900 px-3 py-2 font-mono text-sm text-paper-50 placeholder:text-concrete-500 focus:border-hazard-500 focus:outline-none"
        />
      </div>

      {selectedProduct && parsedQuantity > 0 && (
        <div
          className={`border px-4 py-3 font-mono text-sm ${
            exceedsStock
              ? "border-hazard-500 bg-hazard-500/10 text-hazard-500"
              : "border-steel-700 bg-steel-900 text-concrete-300"
          }`}
        >
          Stock précédent : {currentStock} · {type === "IN" ? "Entrée" : "Sortie"} :{" "}
          {type === "IN" ? "+" : "-"}
          {parsedQuantity} · Nouveau stock :{" "}
          <span className="font-medium text-paper-50">
            {exceedsStock ? "❌ opération refusée" : `${projectedStock} unités`}
          </span>
        </div>
      )}

      <Button
        type="submit"
        fullWidth
        className="mt-2"
        disabled={isSubmitting || exceedsStock || products.length === 0}
      >
        {isSubmitting ? "Enregistrement..." : "Enregistrer le mouvement"}
      </Button>
    </form>
  );
}