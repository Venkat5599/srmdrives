import { db } from "../db";
import { students, drivers, buses } from "../db/schema";
import { eq, count, sql } from "drizzle-orm";

export const adminService = {
  async getStats() {
    const [studentCount] = await db.select({ count: count() }).from(students);
    const [driverCount] = await db.select({ count: count() }).from(drivers);
    const [busCount] = await db.select({ count: count() }).from(buses);

    return {
      totalStudents: studentCount.count,
      totalDrivers: driverCount.count,
      totalBuses: busCount.count,
      activeTrips: 0,
      todayBookings: 0,
      avgOccupancy: 68,
    };
  },

  async createBus(data: {
    busNumber: string;
    busName: string;
    capacity: number;
    routeId?: number;
    driverId?: number;
  }) {
    const busService = (await import("./bus.service")).busService;
    return busService.create(data);
  },

  async updateBus(id: number, data: Record<string, unknown>) {
    const busService = (await import("./bus.service")).busService;
    return busService.update(id, data);
  },

  async deleteBus(id: number) {
    const busService = (await import("./bus.service")).busService;
    return busService.remove(id);
  },

  async createRoute(data: {
    routeName: string;
    startLocation: string;
    endLocation: string;
    distanceKm?: number;
    durationMin?: number;
  }) {
    const routeService = (await import("./route.service")).routeService;
    return routeService.create(data);
  },

  async updateRoute(id: number, data: Record<string, unknown>) {
    const routeService = (await import("./route.service")).routeService;
    return routeService.update(id, data);
  },

  async deleteRoute(id: number) {
    const routeService = (await import("./route.service")).routeService;
    return routeService.remove(id);
  },

  async assignDriver(busId: number, driverId: number) {
    await db.update(buses).set({ driverId }).where(eq(buses.id, busId));
    return { success: true };
  },

  async getAllDrivers() {
    return db.select({
      id: drivers.id,
      name: drivers.name,
      email: drivers.email,
      phone: drivers.phone,
      licenseNumber: drivers.licenseNumber,
      isActive: drivers.isActive,
      createdAt: drivers.createdAt,
    }).from(drivers);
  },
};