import { Hono } from "hono";
import { adminService } from "../services/admin.service";
import { busService } from "../services/bus.service";
import { routeService } from "../services/route.service";
import { authMiddleware, roleMiddleware } from "../middleware/auth";
import { success, error } from "../utils/response";
import { zValidator } from "@hono/zod-validator";
import { busSchema, routeSchema } from "../validators";

const adminRoutes = new Hono();

adminRoutes.use("/*", authMiddleware);
adminRoutes.use("/*", roleMiddleware("admin"));

adminRoutes.get("/stats", async (c) => {
  try {
    const stats = await adminService.getStats();
    return success(c, stats);
  } catch (err: any) {
    return error(c, err.message);
  }
});

adminRoutes.get("/drivers", async (c) => {
  try {
    const drivers = await adminService.getAllDrivers();
    return success(c, drivers);
  } catch (err: any) {
    return error(c, err.message);
  }
});

adminRoutes.post("/buses", async (c) => {
  try {
    const data = await c.req.json();
    const bus = await adminService.createBus(data);
    return success(c, bus, "Bus created", 201);
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

adminRoutes.put("/buses/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const data = await c.req.json();
    const bus = await adminService.updateBus(id, data);
    return success(c, bus, "Bus updated");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

adminRoutes.delete("/buses/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    await adminService.deleteBus(id);
    return success(c, null, "Bus deleted");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

adminRoutes.post("/routes", async (c) => {
  try {
    const data = await c.req.json();
    const route = await adminService.createRoute(data);
    return success(c, route, "Route created", 201);
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

adminRoutes.put("/routes/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const data = await c.req.json();
    const route = await adminService.updateRoute(id, data);
    return success(c, route, "Route updated");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

adminRoutes.delete("/routes/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    await adminService.deleteRoute(id);
    return success(c, null, "Route deleted");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

adminRoutes.post("/assign-driver", async (c) => {
  try {
    const { busId, driverId } = await c.req.json();
    const result = await adminService.assignDriver(busId, driverId);
    return success(c, result, "Driver assigned");
  } catch (err: any) {
    return error(c, err.message, 400);
  }
});

export { adminRoutes };