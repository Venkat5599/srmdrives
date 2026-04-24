import api from "../lib/api";
import type { Booking, StudentProfile } from "../types";

export const studentService = {
  getProfile: async (): Promise<StudentProfile> => {
    const { data } = await api.get("/api/student/profile");
    return data;
  },

  getBookings: async (): Promise<Booking[]> => {
    const { data } = await api.get("/api/student/bookings");
    return data;
  },

  selectBus: async (busId: number, fromStop: string, toStop: string, travelDate: string): Promise<Booking> => {
    const { data } = await api.post("/api/student/select-bus", {
      busId,
      fromStop,
      toStop,
      travelDate,
    });
    return data;
  },

  getFavorites: async () => {
    const { data } = await api.get("/api/student/favorites");
    return data;
  },
};