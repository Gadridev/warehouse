import mongoose, { Schema, type Document, type Model } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  createdAt: Date;
  updatedAt: Date;
  comparePassword(candidate: string): Promise<boolean>;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: [true, "Le nom complet est obligatoire."],
      minlength: [3, "Le nom doit contenir au moins 3 caractères."],
      trim: true,
    },
    email: {
      type: String,
      required: [true, "L'adresse email est obligatoire."],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Format d'email invalide."],
    },
    password: {
      type: String,
      required: [true, "Le mot de passe est obligatoire."],
      minlength: [8, "Le mot de passe doit contenir au moins 8 caractères."],
      select: false, // never return the hash by default on queries
    },
  },
  { timestamps: true },
);

// Hash the password before saving, only if it was set/changed.
// Mongoose 9's "save" middleware is promise-based (no `next` callback):
// just return once done, or throw/reject to abort the save.
UserSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UserSchema.methods.comparePassword = function (candidate: string) {
  console.log(candidate)
  return bcrypt.compare(candidate, this.password);
};

// Avoid "OverwriteModelError" during Next.js dev hot-reload.
export const User: Model<IUser> =
  mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
