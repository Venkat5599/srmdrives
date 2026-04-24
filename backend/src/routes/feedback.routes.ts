import { Hono } from "hono";
import { feedbackService } from "../services/feedback.service";
import { authMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";

const feedbackRoutes = new Hono();

feedbackRoutes.use("/*", authMiddleware);

feedbackRoutes.post("/", async (c) => {
  try {
    const userId = c.get("userId");
    const data = await c.req.json();
    const result = await feedbackService.create({
      studentId: userId,
      busId: data.busId,
      rating: data.rating,
      comment: data.comment,
    });
    return success(c, result, "Feedback submitted", 201);
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

feedbackRoutes.get("/bus/:busId", async (c) => {
  try {
    const busId = parseInt(c.req.param("busId"));
    const feedbacks = await feedbackService.getByBus(busId);
    return success(c, feedbacks);
  } catch (err: any) {
    return error(c, err.message);
  }
});

export { feedbackRoutes };