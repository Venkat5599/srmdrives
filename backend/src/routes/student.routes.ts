import { Hono } from "hono";
import { studentService } from "../services/student.service";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";

const studentRoutes = new Hono();

studentRoutes.use("/*", authMiddleware);
studentRoutes.use("/*", roleMiddleware("student"));

studentRoutes.get("/profile", async (c) => {
  try {
    const userId = c.get("userId");
    const profile = await studentService.getProfile(userId);
    return success(c, profile);
  } catch (err: any) {
    return error(c, err.message, 404);
  }
});

studentRoutes.get("/bookings", async (c) => {
  try {
    const userId = c.get("userId");
    const bookings = await studentService.getBookings(userId);
    return success(c, bookings);
  } catch (err: any) {
    return error(c, err.message);
  }
});

studentRoutes.post("/select-bus", async (c) => {
  try {
    const userId = c.get("userId");
    const data = await c.req.json();
    const booking = await studentService.selectBus(userId, data);
    return success(c, booking, "Bus selected successfully", 201);
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

studentRoutes.patch("/bookings/:id/cancel", async (c) => {
  try {
    const userId = c.get("userId");
    const bookingId = parseInt(c.req.param("id"));
    await studentService.cancelBooking(userId, bookingId);
    return success(c, null, "Booking cancelled");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

studentRoutes.get("/favorites", async (c) => {
  return success(c, []);
});

export { studentRoutes };