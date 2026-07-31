import mongoose, { Schema, type Document, type Model } from "mongoose";

export interface ICategory extends Document {
  name: string;
  description?: string;
  isArchived: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const CategorySchema = new Schema<ICategory>(
  {
    name: {
      type: String,
      required: [true, "Le nom de la catégorie est obligatoire."],
      unique: true,
      trim: true,
      minlength: [2, "Le nom doit contenir au moins 2 caractères."],
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    isArchived: {
      type: Boolean,
      default: false, // "archiver" = soft delete, on ne supprime jamais réellement
    },
  },
  { timestamps: true } // createdAt / updatedAt automatiques — couvre "date de création"
);

export const Category: Model<ICategory> =
  mongoose.models.Category || mongoose.model<ICategory>("Category", CategorySchema);

export default Category;