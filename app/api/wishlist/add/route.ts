import { NextResponse } from "next/server";
import { connectToDatabase, UserModel } from "@/lib/db";
import { requireUser } from "@/lib/auth/require-user";

export async function POST(request: Request) {
  const { error, user } = await requireUser(request);
  if (error || !user) return error;

  const { productId } = await request.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ message: "Invalid productId" }, { status: 400 });
  }

  try {
    await connectToDatabase();
    const exists = user.wishlist.some((entry) => entry.productId === productId);
    if (exists) {
      return NextResponse.json({ ok: true });
    }

    await UserModel.updateOne(
      { _id: user._id },
      {
        $push: {
          wishlist: {
            productId,
            addedAt: new Date(),
          },
        },
      },
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { message: "Unable to add to wishlist" },
      { status: 500 },
    );
  }
}
