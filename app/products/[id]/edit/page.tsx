import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Product } from "@/models/Product";
import { Category } from "@/models/Category";
import { TicketCard } from "@/components/ui/TicketCard";
import dbConnect from "@/lib/mongodb";
import { ProductForm } from "@/components/ProductsForm";

interface EditProductPageProps {
  params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await dbConnect();
  const {id}=await params

  const productDoc = await Product.findById(id).lean();
  if (!productDoc || (productDoc as any).isArchived) {
    notFound();
  }

  const categoriesRaw = await Category.find({ isArchived: false }).sort({ name: 1 }).lean();

  const product = productDoc as any;
  const categories = categoriesRaw.map((c: any) => ({
    _id: c._id.toString(),
    name: c.name,
  }));

  return (
    <div className="mx-auto flex max-w-2xl flex-col gap-6">
      <div>
        <p className="wh-label mb-2 text-hazard-500">Inventaire</p>
        <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
          Modifier {product.name}
        </h1>
      </div>

      <TicketCard ticketNo={product.sku}>
        <ProductForm
          categories={categories}
          product={{
            _id: product._id.toString(),
            name: product.name,
            sku: product.sku,
            description: product.description,
            category: product.category.toString(), 
            price: product.price,
            quantity: product.quantity,
          }}
        />
      </TicketCard>
    </div>
  );
}