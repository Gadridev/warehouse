import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Category } from "@/models/Category";
import { CategoriesManager } from "@/components/CategoriesManager";
import dbConnect from "@/lib/mongodb";

export default async function CategoriesPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await dbConnect();

  const categoriesRaw = await Category.find({ isArchived: false })
    .sort({ name: 1 })
    .lean();

  const categories = categoriesRaw.map((cat) => ({
    _id: cat._id.toString(),
    name: cat.name,
    description: cat.description,
    isArchived: cat.isArchived,
    createdAt: cat.createdAt.toISOString(),
  }));

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4 border-b border-steel-700 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="wh-label mb-2 text-hazard-500">Organisation</p>
          <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
            Catégories
          </h1>
          <p className="mt-3 max-w-md text-sm text-concrete-300">
            Organisez les produits de l entrepôt par catégorie.
          </p>
        </div>
      </section>

      <CategoriesManager initialCategories={categories} />
    </div>
  );
}