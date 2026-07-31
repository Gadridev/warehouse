// app/api/movements/route.ts
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import mongoose from "mongoose";
import { Product } from "@/models/Product";

import dbConnect from "@/lib/mongodb";
import { movementSchema } from "@/lib/validations/movement";
import StockMovementModel from "@/models/Movement";

export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const body = await req.json();
  const parsed = movementSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
  }

  const { productId, type, quantity, note } = parsed.data;
  console.log(productId)

  await dbConnect();

  const dbSession = await mongoose.startSession();

  try {
    let result;

    await dbSession.withTransaction(async () => {
      const product = await Product.findById(productId).session(dbSession);
      if (!product) {
        throw new Error("PRODUCT_NOT_FOUND");
      }

      const previousStock = product.quantity;
      let newStock: number;

      if (type === "IN") {
        newStock = previousStock + quantity;
      } else {
        if (quantity > previousStock) {
          throw new Error("INSUFFICIENT_STOCK");
        }
        newStock = previousStock - quantity;
      }

      product.quantity = newStock;
      await product.save({ session: dbSession });

      const movement = await StockMovementModel.create(
        [
          {
            product: productId,
            type,
            quantity,
            note,
            previousStock,
            newStock,
            createdBy: session.user.id,
          },
        ],
        { session: dbSession }
      );

      result = { product, movement: movement[0] };
    });

    return NextResponse.json(result, { status: 201 });
  } catch (error: any) {
    if (error.message === "PRODUCT_NOT_FOUND") {
      return NextResponse.json({ error: "Produit introuvable." }, { status: 404 });
    }
    if (error.message === "INSUFFICIENT_STOCK") {
      return NextResponse.json(
        { error: "Stock insuffisant pour cette sortie." },
        { status: 400 }
      );
    }
    console.error("Movement error:", error);
    return NextResponse.json({ error: "Une erreur est survenue." }, { status: 500 });
  } finally {
    await dbSession.endSession();
  }
}