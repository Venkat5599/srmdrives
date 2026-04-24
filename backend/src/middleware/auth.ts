import { Context, Next } from "hono";
import { verifyAccessToken } from "../utils/jwt";

export async function authMiddleware(c: Context, next: Next) {
  const authHeader = c.req.header("Authorization");

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return c.json({ success: false, message: "Unauthorized: No token provided" }, 401);
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = verifyAccessToken(token);
    c.set("userId", decoded.id as number);
    c.set("userEmail", decoded.email as string);
    c.set("userRole", decoded.role as string);
    await next();
  } catch (err: any) {
    if (err.name === "TokenExpiredError") {
      return c.json({ success: false, message: "Token expired" }, 401);
    }
    return c.json({ success: false, message: "Invalid token" }, 401);
  }
}

export function roleMiddleware(...allowedRoles: string[]) {
  return async (c: Context, next: Next) => {
    const userRole = c.get("userRole") as string;

    if (!allowedRoles.includes(userRole)) {
      return c.json({ success: false, message: "Forbidden: Insufficient permissions" }, 403);
    }

    await next();
  };
}