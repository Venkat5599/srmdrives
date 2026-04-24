import { Context, Next } from "hono";

const rateLimits = new Map<string, { count: number; resetTime: number }>();
const WINDOW_MS = 60 * 1000;
const MAX_REQUESTS = 100;

export async function rateLimiter(c: Context, next: Next) {
  const ip = c.req.header("x-forwarded-for") || c.req.header("x-real-ip") || "unknown";
  const now = Date.now();

  const entry = rateLimits.get(ip);

  if (!entry || now > entry.resetTime) {
    rateLimits.set(ip, { count: 1, resetTime: now + WINDOW_MS });
  } else if (entry.count >= MAX_REQUESTS) {
    return c.json({ success: false, message: "Too many requests" }, 429);
  } else {
    entry.count++;
  }

  await next();
}