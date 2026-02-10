import { NextResponse } from "next/server";
import { connectToDatabase, ProductModel } from "@/lib/db";
import { featuredProducts } from "@/lib/constants";
import { requireUser } from "@/lib/auth/require-user";

export async function GET(request: Request) {
  const { error, user } = await requireUser(request);
  if (error || !user) return error;

  try {
    await connectToDatabase();
    const wishlistIds = user.wishlist.map((entry) => entry.productId);
    const objectIds = wishlistIds.filter((id) => /^[a-f\d]{24}$/i.test(id));
    const products = objectIds.length
      ? await ProductModel.find({ _id: { $in: objectIds } }).lean()
      : [];

    const productMap = new Map(
      products.map((product) => [product._id.toString(), product]),
    );

    const fallbackMap = new Map(
      featuredProducts.map((product) => [product.id, product]),
    );

    const items = user.wishlist.map((entry) => {
      const id = entry.productId;
      const product = productMap.get(id) ?? fallbackMap.get(id);
      return {
        productId: id,
        addedAt: entry.addedAt,
        product,
      };
    });

    return NextResponse.json({ items });
  } catch (error) {
    return NextResponse.json(
      { message: "Unable to load wishlist" },
      { status: 500 },
    );
  }
}
