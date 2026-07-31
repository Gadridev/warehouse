import { Schema, model, Types, InferSchemaType } from "mongoose";

export enum StockMovementType {
  IN = "IN",
  OUT = "OUT",
}

const stockMovementSchema = new Schema(
  {
    productId: {
      type: Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    type: {
      type: String,
      enum: Object.values(StockMovementType),
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
    },
    note: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: {
      createdAt: true,
      updatedAt: false,
    },
  }
);

export type StockMovement = InferSchemaType<typeof stockMovementSchema> & {
  _id: Types.ObjectId;
  createdAt: Date;
};

const StockMovementModel = model<StockMovement>(
  "StockMovement",
  stockMovementSchema
);

export default StockMovementModel;