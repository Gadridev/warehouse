import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

import { categorySchema } from "@/lib/validations/category";
import dbConnect from "@/lib/mongodb";
import Category from "@/models/Category";

export async function GET() {
  try {
    await dbConnect();

    const categories = await Category.find({ isArchived: false }).sort({ name: 1 });

    return NextResponse.json({ categories }, { status: 200 });
  } catch (error) {
    console.error("Fetch categories error:", error);
    return NextResponse.json({ error: "Erreur lors du chargement des catégories." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
    }

    const body = await req.json();
    const parsed = categorySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.issues[0]?.message }, { status: 400 });
    }

    await dbConnect();

    const existing = await Category.findOne({ name: parsed.data.name });
    if (existing) {
      return NextResponse.json({ error: "Cette catégorie existe déjà." }, { status: 409 });
    }

    const category = await Category.create(parsed.data);

    return NextResponse.json({ category }, { status: 201 });
  } catch (error) {
    console.error("Create category error:", error);
    return NextResponse.json({ error: "Une erreur est survenue." }, { status: 500 });
  }
}