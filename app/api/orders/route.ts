import { NextResponse } from "next/server";
import { connectToDatabase, OrderModel } from "@/lib/db";
import { requireUser } from "@/lib/auth/require-user";

type OrderPayload = {
  items: {
    productId: string;
    name: string;
    image: string;
    color?: string;
    quantity: number;
    price: number;
  }[];
  shippingAddress: {
    name: string;
    phone: string;
    email?: string;
    address: string;
    city: string;
    postalCode: string;
    notes?: string;
  };
  paymentMethod: "COD" | "BKASH_MANUAL";
  transactionId?: string;
};

export async function POST(request: Request) {
  const { error, user } = await requireUser(request);
  if (error || !user) return error;

  const body = (await request.json()) as OrderPayload;

  if (!body.items?.length) {
    return NextResponse.json({ message: "Missing items" }, { status: 400 });
  }

  if (!body.shippingAddress?.name || !body.shippingAddress?.phone) {
    return NextResponse.json({ message: "Missing shipping info" }, { status: 400 });
  }

  if (body.paymentMethod === "BKASH_MANUAL" && !body.transactionId) {
    return NextResponse.json(
      { message: "Missing transaction ID" },
      { status: 400 },
    );
  }

  try {
    await connectToDatabase();
    const order = await OrderModel.create({
      userId: user._id.toString(),
      items: body.items,
      shippingAddress: body.shippingAddress,
      paymentMethod: body.paymentMethod,
      transactionId: body.transactionId,
      status: "Pending",
    });

    return NextResponse.json({ orderId: order._id.toString() });
  } catch (err) {
    return NextResponse.json(
      { message: "Unable to place order" },
      { status: 500 },
    );
  }
}
