import jwt, { type JwtPayload } from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;

export type AuthPayload = JwtPayload & {
  userId: string;
};

export function verifyAuthToken(token: string): AuthPayload {
  if (!JWT_SECRET) {
    throw new Error("Missing JWT_SECRET environment variable");
  }
  const decoded = jwt.verify(token, JWT_SECRET);
  if (typeof decoded === "string" || !("userId" in decoded)) {
    throw new Error("Invalid token payload");
  }
  return decoded as AuthPayload;
}
