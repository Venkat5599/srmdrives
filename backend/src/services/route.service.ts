import { db } from "../db";
import { routes, routeStops } from "../db/schema";
import { eq } from "drizzle-orm";

export const routeService = {
  async getAll() {
    return db.select().from(routes);
  },

  async getById(id: number) {
    const [route] = await db.select().from(routes).where(eq(routes.id, id));
    if (!route) throw new Error("Route not found");
    return route;
  },

  async getStops(routeId: number) {
    return db.select().from(routeStops).where(eq(routeStops.routeId, routeId));
  },

  async create(data: {
    routeName: string;
    startLocation: string;
    endLocation: string;
    distanceKm?: number;
    durationMin?: number;
  }) {
    const result = await db.insert(routes).values({
      routeName: data.routeName,
      startLocation: data.startLocation,
      endLocation: data.endLocation,
      distanceKm: data.distanceKm != null ? String(data.distanceKm) : null,
      durationMin: data.durationMin ?? null,
    });

    const [newRoute] = await db.select().from(routes).where(eq(routes.id, result[0].insertId));
    return newRoute;
  },

  async update(id: number, data: Record<string, unknown>) {
    await db.update(routes).set(data as Partial<typeof routes.$inferInsert>).where(eq(routes.id, id));
    const [updated] = await db.select().from(routes).where(eq(routes.id, id));
    return updated;
  },

  async remove(id: number) {
    await db.delete(routeStops).where(eq(routeStops.routeId, id));
    await db.delete(routes).where(eq(routes.id, id));
    return { success: true };
  },
};