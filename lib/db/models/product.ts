import mongoose, { Schema, type Model } from "mongoose";

export type ProductDocument = mongoose.Document & {
  name: string;
  slug: string;
  description: string;
  images: string[];
  price: number;
  discountPrice?: number;
  category: string;
  categorySlug?: string;
  ageRange: string;
  colors: string[];
  stock: number;
  ratings?: number;
  reviewCount?: number;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
};

const ProductSchema = new Schema<ProductDocument>(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    description: { type: String, required: true },
    images: { type: [String], default: [] },
    price: { type: Number, required: true },
    discountPrice: { type: Number },
    category: { type: String, required: true },
    categorySlug: { type: String },
    ageRange: { type: String, required: true },
    colors: { type: [String], default: [] },
    stock: { type: Number, required: true },
    ratings: { type: Number },
    reviewCount: { type: Number },
    isFeatured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

export const ProductModel: Model<ProductDocument> =
  mongoose.models.Product || mongoose.model<ProductDocument>("Product", ProductSchema);
