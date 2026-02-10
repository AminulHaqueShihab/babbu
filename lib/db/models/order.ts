import mongoose, { Schema, type Model } from "mongoose";

export type OrderItem = {
  productId: string;
  name: string;
  image: string;
  color?: string;
  quantity: number;
  price: number;
};

export type ShippingAddress = {
  name: string;
  phone: string;
  email?: string;
  address: string;
  city: string;
  postalCode: string;
  notes?: string;
};

export type OrderDocument = mongoose.Document & {
  userId: string;
  items: OrderItem[];
  shippingAddress: ShippingAddress;
  paymentMethod: "COD" | "BKASH_MANUAL";
  transactionId?: string;
  status: "Pending";
  createdAt: Date;
  updatedAt: Date;
};

const OrderItemSchema = new Schema<OrderItem>(
  {
    productId: { type: String, required: true },
    name: { type: String, required: true },
    image: { type: String, required: true },
    color: { type: String },
    quantity: { type: Number, required: true },
    price: { type: Number, required: true },
  },
  { _id: false },
);

const ShippingSchema = new Schema<ShippingAddress>(
  {
    name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String },
    address: { type: String, required: true },
    city: { type: String, required: true },
    postalCode: { type: String, required: true },
    notes: { type: String },
  },
  { _id: false },
);

const OrderSchema = new Schema<OrderDocument>(
  {
    userId: { type: String, required: true },
    items: { type: [OrderItemSchema], required: true },
    shippingAddress: { type: ShippingSchema, required: true },
    paymentMethod: {
      type: String,
      enum: ["COD", "BKASH_MANUAL"],
      required: true,
    },
    transactionId: { type: String },
    status: { type: String, default: "Pending" },
  },
  { timestamps: true },
);

export const OrderModel: Model<OrderDocument> =
  mongoose.models.Order || mongoose.model<OrderDocument>("Order", OrderSchema);
