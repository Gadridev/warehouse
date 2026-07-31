import mongoose, { Schema, type Document, type Model, type Types } from "mongoose";

export interface IProduct extends Document {
  name: string;
  sku: string;
  description?: string;
  category: Types.ObjectId; // reference لـ Category
  price: number;
  quantity: number;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, "Le nom du produit est obligatoire."],
      trim: true,
      minlength: [2, "Le nom doit contenir au moins 2 caractères."],
    },
    sku: {
      type: String,
      required: [true, "Le SKU est obligatoire."],
      unique: true, 
      uppercase: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: Schema.Types.ObjectId,
      ref: "Category", 
      required: [true, "La catégorie est obligatoire."],
    },
    price: {
      type: Number,
      required: [true, "Le prix est obligatoire."],
      min: [0, "Le prix ne peut pas être négatif."],
    },
    quantity: {
      type: Number,
      required: true,
      min: [0, "La quantité ne peut pas être négative."],
      default: 0,
    },
    isArchived: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Product: Model<IProduct> =
  mongoose.models.Product || mongoose.model<IProduct>("Product", ProductSchema);

export default Product;