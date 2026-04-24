import { db } from "../db";
import { drivers, buses, liveLocations, routes } from "../db/schema";
import { eq } from "drizzle-orm";

export const driverService = {
  async getDashboard(driverId: number) {
    const [driver] = await db.select().from(drivers).where(eq(drivers.id, driverId));
    if (!driver) throw new Error("Driver not found");

    const assignedBuses = await db.select().from(buses).where(eq(buses.driverId, driverId));
    const assignedBus = assignedBuses[0] || null;

    let currentRoute = null;
    if (assignedBus?.routeId) {
      const [route] = await db.select().from(routes).where(eq(routes.id, assignedBus.routeId));
      currentRoute = route || null;
    }

    const tripStatus = assignedBus?.status === "on_trip" ? "on_trip" : "idle";

    return {
      driver: {
        id: driver.id,
        name: driver.name,
        email: driver.email,
        phone: driver.phone,
        role: "driver",
      },
      assignedBus,
      currentRoute,
      tripStatus,
      passengers: 0,
    };
  },

  async startTrip(driverId: number, busId: number) {
    const [bus] = await db.select().from(buses).where(eq(buses.id, busId));
    if (!bus) throw new Error("Bus not found");

    await db.update(buses).set({ status: "on_trip" }).where(eq(buses.id, busId));

    return { success: true, message: "Trip started" };
  },

  async updateLocation(busId: number, data: { lat: number; lng: number; speed?: number; currentStop?: string; nextStop?: string }) {
    const existing = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));

    if (existing.length > 0) {
      await db.update(liveLocations).set({
        lat: String(data.lat),
        lng: String(data.lng),
        speed: String(data.speed ?? 0),
        currentStop: data.currentStop ?? null,
        nextStop: data.nextStop ?? null,
        updatedAt: new Date(),
      }).where(eq(liveLocations.busId, busId));
    } else {
      await db.insert(liveLocations).values({
        busId,
        lat: String(data.lat),
        lng: String(data.lng),
        speed: String(data.speed ?? 0),
        currentStop: data.currentStop ?? null,
        nextStop: data.nextStop ?? null,
        updatedAt: new Date(),
      });
    }

    return { success: true };
  },

  async markNextStop(busId: number) {
    const [location] = await db.select().from(liveLocations).where(eq(liveLocations.busId, busId));
    if (location?.nextStop) {
      await db.update(liveLocations).set({
        currentStop: location.nextStop,
        nextStop: null,
        updatedAt: new Date(),
      }).where(eq(liveLocations.busId, busId));
    }
    return { success: true };
  },

  async endTrip(busId: number) {
    await db.update(buses).set({ status: "active" }).where(eq(buses.id, busId));

    try {
      await db.delete(liveLocations).where(eq(liveLocations.busId, busId));
    } catch {
      // Location may not exist
    }

    return { success: true, message: "Trip ended" };
  },
};