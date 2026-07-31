import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Product } from "@/models/Product";
import { productSchema } from "@/lib/validations/product";
import dbConnect from "@/lib/mongodb";

export async function GET() {
  try {
    await dbConnect();

    const products = await Product.find({ isArchived: false })
      .populate("category", "name")
      .sort({ createdAt: -1 })
      .lean();

    return NextResponse.json({ products }, { status: 200 });
  } catch (error) {
    console.error("Fetch products error:", error);
    return NextResponse.json({ error: "Erreur lors du chargement des produits." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
    }

    const body = await req.json();
    const parsed = productSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    }

    await dbConnect();

    const existingSku = await Product.findOne({ sku: parsed.data.sku.toUpperCase() });
    if (existingSku) {
      return NextResponse.json({ error: "Ce SKU est déjà utilisé." }, { status: 409 });
    }

    const product = await Product.create(parsed.data);

    return NextResponse.json({ product }, { status: 201 });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json({ error: "Une erreur est survenue." }, { status: 500 });
  }
}