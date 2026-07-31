import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import { Product } from "@/models/Product";
import { TicketCard } from "@/components/ui/TicketCard";
import dbConnect from "@/lib/mongodb";
import { MovementForm } from "@/components/MovementForm";

export default async function CreateMovementPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  await dbConnect();

  const productsRaw = await Product.find({ isArchived: false }).sort({ name: 1 }).lean();

  const products = productsRaw.map((p: any) => ({
    _id: p._id.toString(),
    name: p.name,
    sku: p.sku,
    quantity: p.quantity,
  }));

  return (
    <div className="mx-auto mt-5 flex max-w-2xl flex-col gap-6">
      <div>
        <p className="wh-label mb-2 text-hazard-500">Inventaire</p>
        <h1 className="font-display text-3xl uppercase leading-none tracking-[0.01em] text-paper-50 sm:text-4xl">
          Mouvement de stock
        </h1>
        <p className="mt-3 max-w-md text-sm text-concrete-300">
          Enregistrez une entrée ou une sortie de marchandises.
        </p>
      </div>

      <TicketCard ticketNo="WH-MOV-NEW">
        <MovementForm products={products} />
      </TicketCard>
    </div>
  );
}