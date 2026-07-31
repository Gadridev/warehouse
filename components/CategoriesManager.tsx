"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { TicketCard } from "@/components/ui/TicketCard";
import { Button } from "@/components/ui/Button";
import { StatusPill } from "@/components/ui/StatusPill";
import { CategoryFormModal } from "./ui/CategoryFormModal";

interface Category {
  _id: string;
  name: string;
  description?: string;
  isArchived: boolean;
  createdAt: string;
}

interface CategoriesManagerProps {
  initialCategories: Category[];
}

export function CategoriesManager({
  initialCategories,
}: CategoriesManagerProps) {
  const router = useRouter();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [archivingId, setArchivingId] = useState<string | null>(null);

  function openCreateModal() {
    setEditingCategory(null);
    setIsModalOpen(true);
  }

  function openEditModal(category: Category) {
    setEditingCategory(category);
    setIsModalOpen(true);
  }

  function handleSuccess() {
    setIsModalOpen(false);
    router.refresh(); // كيعاود يجيب البيانات الجديدة من السيرفر (Server Component)
  }

  async function handleArchive(id: string) {
    const confirmed = window.confirm("Archiver cette catégorie ?");
    if (!confirmed) return;

    setArchivingId(id);
    try {
      const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
      if (res.ok) {
        router.refresh();
      }
    } finally {
      setArchivingId(null);
    }
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <p className="wh-label text-concrete-500">
          {initialCategories.length} catégorie(s)
        </p>
        <Button onClick={openCreateModal}>+ Ajouter une catégorie</Button>
      </div>

      {initialCategories.length === 0 ? (
        <TicketCard ticketNo="WH-CAT-EMPTY">
          <p className="text-center text-sm text-concrete-300">
            Aucune catégorie pour le moment. Commencez par en créer une.
          </p>
        </TicketCard>
      ) : (
        <TicketCard
          ticketNo={`WH-CAT-${initialCategories.length.toString().padStart(3, "0")}`}
        >
          <div className="flex flex-col divide-y divide-steel-700">
            {initialCategories.map((category) => (
              <div
                key={category._id}
                className="flex flex-col gap-4 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="font-display text-base uppercase tracking-[0.02em] text-paper-50">
                    {category.name}
                  </p>
                  {category.description && (
                    <p className="mt-1 max-w-md text-sm text-concrete-300">
                      {category.description}
                    </p>
                  )}
                  <p className="mt-1 font-mono text-[11px] text-concrete-500">
                    Créée le{" "}
                    {new Date(category.createdAt).toLocaleDateString("fr-FR")}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <StatusPill
                    label={category.isArchived ? "Archivée" : "Active"}
                    tone={category.isArchived ? "hazard" : "go"}
                  />
                  <Button
                    variant="ghost"
                    onClick={() => openEditModal(category)}
                  >
                    Modifier
                  </Button>
                  <Button
                    variant="danger"
                    onClick={() => handleArchive(category._id)}
                    disabled={archivingId === category._id}
                  >
                    {archivingId === category._id ? "..." : "Archiver"}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TicketCard>
      )}

      <CategoryFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleSuccess}
        category={editingCategory}
      />
    </div>
  );
}
