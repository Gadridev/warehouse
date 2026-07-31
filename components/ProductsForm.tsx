"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";

interface ProductFormProps {
  categories: { _id: string; name: string }[];
  product?: {
    _id: string;
    name: string;
    sku: string;
    description?: string;
    category: string;
    price: number;
    quantity: number;
  };
}

export function ProductForm({ categories, product }: ProductFormProps) {
  const router = useRouter();
  const isEditMode = Boolean(product);

  const [formValues, setFormValues] = useState({
    name: product?.name ?? "",
    sku: product?.sku ?? "",
    description: product?.description ?? "",
    category: product?.category ?? categories[0]?._id ?? "",
    price: product?.price?.toString() ?? "",
    quantity: product?.quantity?.toString() ?? "",
  });

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const url = isEditMode ? `/api/products/${product!._id}` : "/api/products";
      const method = isEditMode ? "PATCH" : "POST";

      const payload = isEditMode
        ? { ...formValues, quantity: undefined }
        : formValues;

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Une erreur est survenue.");
        return;
      }

      router.push(isEditMode ? `/products/${product!._id}` : "/products");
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

      {categories.length === 0 && (
        <AlertBanner tone="caution">
          Aucune catégorie disponible. Créez-en une avant d ajouter un produit.
        </AlertBanner>
      )}

      <Field
        label="Nom du produit"
        type="text"
        name="name"
        placeholder="Clavier Logitech"
        value={formValues.name}
        onChange={handleChange}
        required
        minLength={2}
      />

      <Field
        label="SKU (référence)"
        type="text"
        name="sku"
        placeholder="LOG-KB-001"
        value={formValues.sku}
        onChange={handleChange}
        required
        minLength={2}
        disabled={isEditMode} // نمنعو تبديل SKU بعد الإنشاء (identifiant stable)
      />

      <div className="flex flex-col gap-2">
        <label htmlFor="description" className="wh-label text-concrete-300">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={3}
          placeholder="Clavier mécanique sans fil..."
          value={formValues.description}
          onChange={handleChange}
          className="w-full border border-steel-700 bg-steel-900 px-3 py-2 font-mono text-sm text-paper-50 placeholder:text-concrete-500 focus:border-hazard-500 focus:outline-none"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="category" className="wh-label text-concrete-300">
          Catégorie
        </label>
        <select
          id="category"
          name="category"
          value={formValues.category}
          onChange={handleChange}
          required
          className="w-full border border-steel-700 bg-steel-900 px-3 py-2 font-mono text-sm text-paper-50 focus:border-hazard-500 focus:outline-none"
        >
          {categories.map((cat) => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <Field
          label="Prix (MAD)"
          type="number"
          name="price"
          placeholder="350"
          value={formValues.price}
          onChange={handleChange}
          required
          min={0}
          step="0.01"
        />
        <Field
          label="Quantité initiale"
          type="number"
          name="quantity"
          placeholder="35"
          value={formValues.quantity}
          onChange={handleChange}
          required={!isEditMode}
          disabled={isEditMode} // الستوك يتبدل غير عبر "Enregistrer un mouvement"
          min={0}
        />
      </div>

      {isEditMode && (
        <p className="-mt-2 text-xs text-concrete-500">
          Le SKU et la quantité ne sont pas modifiables ici. Utilisez « Enregistrer un mouvement »
          pour ajuster le stock.
        </p>
      )}

      <Button type="submit" fullWidth className="mt-2" disabled={isSubmitting || categories.length === 0}>
        {isSubmitting
          ? "Enregistrement..."
          : isEditMode
          ? "Enregistrer les modifications"
          : "Créer le produit"}
      </Button>
    </form>
  );
}