"use client";

import { useState, useEffect } from "react";
import { Modal } from "@/components/ui/Modal";
import { Field } from "@/components/ui/Field";
import { Button } from "@/components/ui/Button";
import { AlertBanner } from "@/components/ui/AlertBanner";

interface CategoryFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  category?: { _id: string; name: string; description?: string } | null;
}

export function CategoryFormModal({ isOpen, onClose, onSuccess, category }: CategoryFormModalProps) {
  const isEditMode = Boolean(category);

  const [formValues, setFormValues] = useState({ name: "", description: "" });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  
  useEffect(() => {
    if (isOpen) {
      setFormValues({
        name: category?.name ?? "",
        description: category?.description ?? "",
      });
      setErrorMessage(null);
    }
  }, [isOpen, category]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      const url = isEditMode ? `/api/categories/${category!._id}` : "/api/categories";
      const method = isEditMode ? "PATCH" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formValues),
      });

      const data = await res.json();

      if (!res.ok) {
        setErrorMessage(data.error || "Une erreur est survenue.");
        return;
      }

      onSuccess(); 
    } catch {
      setErrorMessage("Impossible de contacter le serveur.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? "Modifier la catégorie" : "Ajouter une catégorie"}
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
        {errorMessage && <AlertBanner tone="caution">{errorMessage}</AlertBanner>}

        <Field
          label="Nom"
          type="text"
          name="name"
          placeholder="Accessoires"
          hint="min. 2 caractères"
          value={formValues.name}
          onChange={handleChange}
          required
          minLength={2}
        />

        <div className="flex flex-col gap-2">
          <label htmlFor="description" className="wh-label text-concrete-300">
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={3}
            placeholder="Câbles, claviers, souris..."
            value={formValues.description}
            onChange={handleChange}
            className="w-full border border-steel-700 bg-steel-900 px-3 py-2 font-mono text-sm text-paper-50 placeholder:text-concrete-500 focus:border-hazard-500 focus:outline-none"
          />
        </div>

        <div className="mt-2 flex justify-end gap-3">
          <Button type="button" variant="ghost" onClick={onClose}>
            Annuler
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Enregistrement..." : isEditMode ? "Enregistrer" : "Créer"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}