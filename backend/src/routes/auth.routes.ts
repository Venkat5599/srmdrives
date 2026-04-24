import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { registerSchema, loginSchema } from "../validators";
import { authService } from "../services/auth.service";
import { authMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";

const authRoutes = new Hono();

authRoutes.post("/register", zValidator("json", registerSchema), async (c) => {
  try {
    const data = c.req.valid("json");
    let result;

    if (data.role === "student") {
      result = await authService.registerStudent({
        name: data.name,
        email: data.email,
        password: data.password,
        registrationNumber: data.registrationNumber || "",
        phone: data.phone,
        department: data.department,
        year: data.year,
      });
    } else if (data.role === "driver") {
      result = await authService.registerDriver({
        name: data.name,
        email: data.email,
        password: data.password,
        phone: data.phone,
        licenseNumber: data.licenseNumber || "",
      });
    } else {
      return error(c, "Admin registration not allowed", 403);
    }

    return success(c, result, "Registration successful", 201);
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

authRoutes.post("/login", zValidator("json", loginSchema), async (c) => {
  try {
    const { email, password } = c.req.valid("json");
    const role = c.req.query("role") || "student";
    const result = await authService.login(email, password, role);
    return success(c, result, "Login successful");
  } catch (err: any) {
    return error(c, err.message, 401);
  }
});

authRoutes.post("/refresh", async (c) => {
  try {
    const { refreshToken } = await c.req.json();
    const { verifyRefreshToken, generateTokens } = await import("../utils/jwt");
    const decoded = verifyRefreshToken(refreshToken);
    const tokens = generateTokens({ id: decoded.id, email: decoded.email, role: decoded.role });
    return success(c, tokens, "Token refreshed");
  } catch {
    return error(c, "Invalid refresh token", 401);
  }
});

authRoutes.get("/me", authMiddleware, async (c) => {
  try {
    const userId = c.get("userId");
    const role = c.get("userRole");
    const user = await authService.getMe(userId, role);
    return success(c, { user });
  } catch (err: any) {
    return error(c, err.message, 404);
  }
});

authRoutes.post("/logout", authMiddleware, async (c) => {
  return success(c, null, "Logged out successfully");
});

export { authRoutes };