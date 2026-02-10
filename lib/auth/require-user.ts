import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { UserModel } from "@/lib/db";
import { verifyAuthToken } from "./jwt";

export async function requireUser(request: Request) {
  const authHeader = request.headers.get("authorization");
  const token =
    authHeader?.startsWith("Bearer ")
      ? authHeader.replace("Bearer ", "")
      : request.headers.get("x-babbu-token") ?? "";

  if (!token) {
    return { error: NextResponse.json({ message: "Unauthorized" }, { status: 401 }) };
  }

  try {
    const payload = verifyAuthToken(token);
    await connectToDatabase();
    const user = await UserModel.findById(payload.userId).lean();
    if (!user) {
      return { error: NextResponse.json({ message: "User not found" }, { status: 401 }) };
    }
    return { user };
  } catch (error) {
    return { error: NextResponse.json({ message: "Unauthorized" }, { status: 401 }) };
  }
}
