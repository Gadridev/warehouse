import Link from "next/link";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Product } from "@/models/Product";
import { Button } from "@/components/ui/Button";
import { TicketCard } from "@/components/ui/TicketCard";
import { StatusPill } from "@/components/ui/StatusPill";
import dbConnect from "@/lib/mongodb";

export default async function ProductsPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await dbConnect();

  const productsRaw = await Product.find({ isArchived: false })
    .populate("category", "name")
    .sort({ createdAt: -1 })
    .lean();

  const products = productsRaw.map((p: any) => ({
    _id: p._id.toString(),
    name: p.name,
    sku: p.sku,
    price: p.price,
    quantity: p.quantity,
    categoryName: p.category?.name ?? "—",
  }));

  return (
    <div className="flex flex-col gap-10">
      <section className="flex flex-col gap-4 border-b border-steel-700 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="wh-label mb-2 text-hazard-500">Inventaire</p>
          <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
            Produits
          </h1>
          <p className="mt-3 max-w-md text-sm text-concrete-300">
            Consultez et gérez les produits de l entrepôt.
          </p>
        </div>
        <Link href="/products/create">
          <Button>+ Ajouter un produit</Button>
        </Link>
      </section>

      {products.length === 0 ? (
        <TicketCard ticketNo="WH-PRD-EMPTY">
          <p className="text-center text-sm text-concrete-300">
            Aucun produit pour le moment. Commencez par en créer un.
          </p>
        </TicketCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link key={product._id} href={`/products/${product._id}`}>
              <TicketCard ticketNo={product.sku}>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-base uppercase leading-tight tracking-[0.02em] text-paper-50">
                      {product.name}
                    </h3>
                    <StatusPill
                      label={product.quantity > 0 ? "En stock" : "Rupture"}
                      tone={product.quantity > 0 ? "go" : "hazard"}
                    />
                  </div>

                  <p className="wh-label text-concrete-500">{product.categoryName}</p>

                  <div className="mt-2 flex items-center justify-between border-t border-steel-700 pt-3">
                    <span className="font-mono text-sm text-paper-50">
                      {product.price} MAD
                    </span>
                    <span className="font-mono text-xs text-concrete-300">
                      {product.quantity} unités
                    </span>
                  </div>
                </div>
              </TicketCard>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}