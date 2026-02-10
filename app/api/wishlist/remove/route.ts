import { NextResponse } from "next/server";
import { connectToDatabase, UserModel } from "@/lib/db";
import { requireUser } from "@/lib/auth/require-user";

export async function DELETE(request: Request) {
  const { error, user } = await requireUser(request);
  if (error || !user) return error;

  const { productId } = await request.json();
  if (!productId || typeof productId !== "string") {
    return NextResponse.json({ message: "Invalid productId" }, { status: 400 });
  }

  try {
    await connectToDatabase();
    await UserModel.updateOne(
      { _id: user._id },
      { $pull: { wishlist: { productId } } },
    );

    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { message: "Unable to remove from wishlist" },
      { status: 500 },
    );
  }
}
