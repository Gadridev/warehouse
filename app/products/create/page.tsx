import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Category } from "@/models/Category";
import { AuthShell } from "@/components/AuthShell";
import { TicketCard } from "@/components/ui/TicketCard";
import dbConnect from "@/lib/mongodb";
import { ProductForm } from "@/components/ProductsForm";

export default async function CreateProductPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await dbConnect();

  const categoriesRaw = await Category.find({ isArchived: false }).sort({ name: 1 }).lean();
  const categories = categoriesRaw.map((c: any) => ({
    _id: c._id.toString(),
    name: c.name,
  }));

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <p className="wh-label mb-2 text-hazard-500">Inventaire</p>
        <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
          Ajouter un produit
        </h1>
      </div>

      <TicketCard ticketNo="WH-PRD-NEW">
        <ProductForm categories={categories} />
      </TicketCard>
    </div>
  );
}