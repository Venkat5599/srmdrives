import { Hono } from "hono";
import { driverService } from "../services/driver.service";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";
import { zValidator } from "@hono/zod-validator";
import { locationUpdateSchema } from "../validators";

const driverRoutes = new Hono();

driverRoutes.use("/*", authMiddleware);
driverRoutes.use("/*", roleMiddleware("driver"));

driverRoutes.get("/dashboard", async (c) => {
  try {
    const userId = c.get("userId");
    const dashboard = await driverService.getDashboard(userId);
    return success(c, dashboard);
  } catch (err: any) {
    return error(c, err.message, 404);
  }
});

driverRoutes.post("/start-trip", async (c) => {
  try {
    const userId = c.get("userId");
    const { busId } = await c.req.json();
    const result = await driverService.startTrip(userId, busId);
    return success(c, result, "Trip started");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/update-location", zValidator("json", locationUpdateSchema), async (c) => {
  try {
    const data = c.req.valid("json");
    const result = await driverService.updateLocation(data.busId, {
      lat: data.lat,
      lng: data.lng,
      speed: data.speed,
    });
    return success(c, result, "Location updated");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/mark-next-stop", async (c) => {
  try {
    const { busId } = await c.req.json();
    const result = await driverService.markNextStop(busId);
    return success(c, result, "Next stop marked");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

driverRoutes.post("/end-trip", async (c) => {
  try {
    const { busId } = await c.req.json();
    const result = await driverService.endTrip(busId);
    return success(c, result, "Trip ended");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

export { driverRoutes };