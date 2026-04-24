import { Hono } from "hono";
import { routeService } from "../services/route.service";
import { success, error } from "../utils/response";

const routeRoutes = new Hono();

routeRoutes.get("/", async (c) => {
  try {
    const routes = await routeService.getAll();
    return success(c, routes);
  } catch (err: any) {
    return error(c, err.message);
  }
});

routeRoutes.get("/:id", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const route = await routeService.getById(id);
    return success(c, route);
  } catch (err: any) {
    return error(c, err.message, 404);
  }
});

routeRoutes.get("/:id/stops", async (c) => {
  try {
    const id = parseInt(c.req.param("id"));
    const stops = await routeService.getStops(id);
    return success(c, stops);
  } catch (err: any) {
    return error(c, err.message);
  }
});

export { routeRoutes };