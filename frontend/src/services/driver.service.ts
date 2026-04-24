import api from "../lib/api";

export const driverService = {
  getDashboard: async () => {
    const { data } = await api.get("/api/driver/dashboard");
    return data;
  },

  startTrip: async (busId: number) => {
    const { data } = await api.post("/api/driver/start-trip", { busId });
    return data;
  },

  updateLocation: async (busId: number, lat: number, lng: number, speed: number) => {
    const { data } = await api.post("/api/driver/update-location", {
      busId,
      lat,
      lng,
      speed,
    });
    return data;
  },

  markNextStop: async (busId: number) => {
    const { data } = await api.post("/api/driver/mark-next-stop", { busId });
    return data;
  },

  endTrip: async (busId: number) => {
    const { data } = await api.post("/api/driver/end-trip", { busId });
    return data;
  },
};