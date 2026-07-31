import { notFound, redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Product } from "@/models/Product";
import { TicketCard } from "@/components/ui/TicketCard";
import { StatusPill } from "@/components/ui/StatusPill";
import { Button } from "@/components/ui/Button";
import Link from "next/link";
import dbConnect from "@/lib/mongodb";

interface ProductDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await dbConnect();
  const {id}=await params

  const productDoc = await Product.findById(id).populate("category", "name").lean();

  if (!productDoc || (productDoc as any).isArchived) {
    notFound();
  }

  const product = productDoc as any;

  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="wh-label mb-2 text-hazard-500">Inventaire</p>
          <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
            {product.name}
          </h1>
        </div>
        <StatusPill
          label={product.quantity > 0 ? "En stock" : "Rupture"}
          tone={product.quantity > 0 ? "go" : "hazard"}
        />
      </div>

      <TicketCard ticketNo={product.sku}>
        <dl className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2">
          <div>
            <dt className="wh-label mb-1">SKU</dt>
            <dd className="font-mono text-sm text-paper-50">{product.sku}</dd>
          </div>
          <div>
            <dt className="wh-label mb-1">Catégorie</dt>
            <dd className="font-mono text-sm text-concrete-300">
              {product.category?.name ?? "—"}
            </dd>
          </div>
          <div>
            <dt className="wh-label mb-1">Prix</dt>
            <dd className="font-mono text-sm text-paper-50">{product.price} MAD</dd>
          </div>
          <div>
            <dt className="wh-label mb-1">Stock disponible</dt>
            <dd className="font-mono text-sm text-paper-50">{product.quantity} unités</dd>
          </div>
          {product.description && (
            <div className="sm:col-span-2">
              <dt className="wh-label mb-1">Description</dt>
              <dd className="text-sm text-concrete-300">{product.description}</dd>
            </div>
          )}
        </dl>

        <div className="mt-6 flex gap-3 border-t border-steel-700 pt-6">
          <Link href={`/products/${product._id}/edit`}>
            <Button variant="ghost">Modifier</Button>
          </Link>
          <Link href={`/movements/create`}>
            <Button>Enregistrer un mouvement</Button>
          </Link>
        </div>
      </TicketCard>
    </div>
  );
}