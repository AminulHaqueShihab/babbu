import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { ProductModel } from "@/lib/db";
import { featuredProducts } from "@/lib/constants";

function isObjectId(value: string) {
  return /^[a-f\d]{24}$/i.test(value);
}

export async function GET(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const { id } = params;

  try {
    await connectToDatabase();
    const product = isObjectId(id)
      ? await ProductModel.findById(id).lean()
      : null;

    if (!product) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }

    const normalized = {
      id: product._id?.toString?.() ?? product.id,
      name: product.name,
      slug: product.slug,
      description: product.description,
      ageRange: product.ageRange,
      price: product.price,
      discountPrice: product.discountPrice,
      imageUrl: product.images?.[0] ?? "",
      images: product.images ?? [],
      tags: [],
      categorySlug: product.categorySlug ?? product.category ?? "",
      category: product.category,
      colors: product.colors ?? [],
      stock: product.stock ?? 0,
      ratings: product.ratings,
      reviewCount: product.reviewCount,
      isFeatured: product.isFeatured,
      createdAt: product.createdAt,
      badge: undefined,
    };

    return NextResponse.json(normalized);
  } catch (error) {
    const fallback = featuredProducts.find((item) => item.id === id);
    if (!fallback) {
      return NextResponse.json({ message: "Not found" }, { status: 404 });
    }
    return NextResponse.json(fallback);
  }
}
