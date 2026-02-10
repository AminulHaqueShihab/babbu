import mongoose, { Schema, type Model } from "mongoose";

export type WishlistEntry = {
  productId: string;
  addedAt: Date;
};

export type UserDocument = mongoose.Document & {
  email?: string;
  wishlist: WishlistEntry[];
  createdAt: Date;
  updatedAt: Date;
};

const WishlistSchema = new Schema<WishlistEntry>(
  {
    productId: { type: String, required: true },
    addedAt: { type: Date, default: Date.now },
  },
  { _id: false },
);

const UserSchema = new Schema<UserDocument>(
  {
    email: { type: String },
    wishlist: { type: [WishlistSchema], default: [] },
  },
  { timestamps: true },
);

export const UserModel: Model<UserDocument> =
  mongoose.models.User || mongoose.model<UserDocument>("User", UserSchema);
